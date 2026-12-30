import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseSync } from 'vite';

function resolveRepoRoot() {
  const rootArgIdx = process.argv.indexOf('--root');
  if (rootArgIdx !== -1 && process.argv[rootArgIdx + 1]) {
    return path.resolve(process.argv[rootArgIdx + 1]);
  }
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [
    path.resolve(scriptDir, '..'),
    path.resolve(scriptDir),
    path.resolve(process.cwd())
  ];
  for (const cand of candidates) {
    if (
      fs.existsSync(path.join(cand, 'scripts', 'audit-integrity.mjs')) &&
      fs.existsSync(path.join(cand, 'src', 'audioManifest.json'))
    ) {
      return cand;
    }
  }
  throw new Error(
    'Unable to locate MontiSprout repository root. Pass --root <path-to-repo> when running this test suite.'
  );
}

const REPO = resolveRepoRoot();
const SCRIPT = path.join(REPO, 'scripts', 'audit-integrity.mjs');
const TMP_BASE = path.resolve(os.tmpdir());
const REAL_TMP_BASE = fs.realpathSync(TMP_BASE);

function safeRemoveFixture(dir) {
  if (!dir) return;
  const resolved = path.resolve(dir);
  if (!resolved.startsWith(TMP_BASE + path.sep)) {
    throw new Error(`Refusing to delete fixture outside temp directory: ${resolved}`);
  }
  if (fs.existsSync(resolved)) {
    const real = fs.realpathSync(resolved);
    if (!real.startsWith(REAL_TMP_BASE + path.sep)) {
      throw new Error(`Refusing to delete fixture whose realpath escapes temp directory: ${real}`);
    }
  }
  fs.rmSync(resolved, { recursive: true, force: true });
}

function makeFixtureCopy({ copyAudioDir = true } = {}) {
  // Always perform independent file copies (never symlinks or hardlinks) so no fixture
  // mutation can ever affect the repository source assets, regardless of copyAudioDir.
  void copyAudioDir;
  const dir = fs.mkdtempSync(path.join(TMP_BASE, 'montisprout-audit-test-'));
  try {
    fs.cpSync(path.join(REPO, 'src'), path.join(dir, 'src'), { recursive: true, verbatimSymlinks: true });
    fs.mkdirSync(path.join(dir, 'public'), { recursive: true });
    for (const name of fs.readdirSync(path.join(REPO, 'public'))) {
      const srcPath = path.join(REPO, 'public', name);
      const dstPath = path.join(dir, 'public', name);
      fs.cpSync(srcPath, dstPath, { recursive: true, verbatimSymlinks: true });
    }
    fs.cpSync(path.join(REPO, 'index.html'), path.join(dir, 'index.html'));
    return dir;
  } catch (err) {
    safeRemoveFixture(dir);
    throw err;
  }
}

function assertCopiedAudioDir(dir) {
  const audioPath = path.join(dir, 'public', 'audio');
  const repoAudioPath = path.join(REPO, 'public', 'audio');
  const st = fs.lstatSync(audioPath);
  assert.ok(st.isDirectory() && !st.isSymbolicLink(), 'Fixture public/audio MUST be an independent directory, not a symlink');
  const realAudio = fs.realpathSync(audioPath);
  assert.ok(realAudio.startsWith(REAL_TMP_BASE + path.sep), `Fixture public/audio escapes temp dir: ${realAudio}`);

  let checkedFiles = 0;
  const verifyTree = (dstDir, srcDir) => {
    for (const entry of fs.readdirSync(dstDir, { withFileTypes: true })) {
      const dstFull = path.join(dstDir, entry.name);
      const srcFull = path.join(srcDir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (fs.existsSync(srcFull)) verifyTree(dstFull, srcFull);
      } else if (entry.isFile() && fs.existsSync(srcFull)) {
        const dstStat = fs.lstatSync(dstFull);
        const srcStat = fs.lstatSync(srcFull);
        if (srcStat.isFile()) {
          if (srcStat.ino !== 0 && dstStat.ino !== 0) {
            assert.notEqual(
              dstStat.ino,
              srcStat.ino,
              `Fixture file shares inode with repo source: ${dstFull}`
            );
          }
          assert.equal(
            dstStat.nlink,
            1,
            `Fixture file must not be hardlinked (nlink=${dstStat.nlink}): ${dstFull}`
          );
          checkedFiles++;
        }
      }
    }
  };
  verifyTree(audioPath, repoAudioPath);
  assert.ok(checkedFiles > 0, 'Expected at least one independent audio file verified in fixture');
}

function withFixture(optsOrFn, maybeFn) {
  const opts = typeof optsOrFn === 'function' ? {} : optsOrFn;
  const fn = typeof optsOrFn === 'function' ? optsOrFn : maybeFn;
  const dir = makeFixtureCopy(opts);
  try {
    return fn(dir);
  } finally {
    safeRemoveFixture(dir);
  }
}

function runAuditCli(rootDir) {
  const out = spawnSync(process.execPath, [SCRIPT, '--root', rootDir], {
    encoding: 'utf8'
  });
  return {
    status: out.status ?? 1,
    stdout: String(out.stdout || ''),
    stderr: String(out.stderr || '')
  };
}

function parseOrphanFileCount(stderr) {
  const m = stderr.match(/Found (\d+) unreferenced file\(s\) in public\/audio\/ not listed in audioManifest\.json: (\{[^\n]+\})/);
  return m ? { count: Number(m[1]), byDir: JSON.parse(m[2]) } : { count: 0, byDir: {} };
}

function findUnreferencedArFile(dir) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'src', 'audioManifest.json'), 'utf8'));
  const refSet = new Set(Object.values(manifest).map((v) => String(v).replace(/^(?:\.\/|\/)+/, '')));
  const arDir = path.join(dir, 'public', 'audio', 'ar');
  for (const name of fs.readdirSync(arDir)) {
    const rel = `audio/ar/${name}`;
    if (!refSet.has(rel) && fs.statSync(path.join(arDir, name)).isFile()) {
      return { name, rel, full: path.join(arDir, name) };
    }
  }
  return null;
}

// ===========================================================================
// AST-aware mutation helpers (using Vite 8 parseSync)
// ===========================================================================
function parseAstStrict(filename, src) {
  const res = parseSync(filename, src, { sourceType: 'module' });
  assert.equal(res.errors.length, 0, `AST parse error in ${filename}: ${res.errors[0]?.message}`);
  return res.program;
}

function replaceSpan(src, start, end, replacement, label) {
  assert.ok(Number.isInteger(start) && Number.isInteger(end) && end > start, `Invalid span for ${label}`);
  const out = src.slice(0, start) + replacement + src.slice(end);
  assert.notEqual(out, src, `AST mutation '${label}' did not change source`);
  return out;
}

function getPropKey(prop) {
  if (!prop || prop.computed) return null;
  if (prop.key?.type === 'Identifier') return prop.key.name;
  if (prop.key?.type === 'Literal') return String(prop.key.value);
  return null;
}

function findVarInit(program, varName) {
  for (const stmt of program.body || []) {
    const decl = stmt.type === 'ExportNamedDeclaration' ? stmt.declaration : stmt;
    if (decl?.type !== 'VariableDeclaration') continue;
    for (const d of decl.declarations || []) {
      if (d.id?.type === 'Identifier' && d.id.name === varName) return d.init;
    }
  }
  return null;
}

function findTopLevelFn(program, fnName) {
  for (const stmt of program.body || []) {
    const decl = stmt.type === 'ExportNamedDeclaration' ? stmt.declaration : stmt;
    if (decl?.type === 'FunctionDeclaration' && decl.id?.name === fnName) return decl;
  }
  return null;
}

function findEngineCheckIf(fnNode, identName, engineId) {
  let found = null;
  const walk = (node) => {
    if (!node || typeof node !== 'object' || found) return;
    if (
      node.type === 'IfStatement' &&
      node.test?.type === 'BinaryExpression' &&
      node.test.operator === '===' &&
      node.test.left?.type === 'Identifier' &&
      node.test.left.name === identName &&
      node.test.right?.type === 'Literal' &&
      node.test.right.value === engineId
    ) {
      found = node;
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc' || k === 'raw') continue;
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object' && v.type) walk(v);
    }
  };
  walk(fnNode?.body);
  return found;
}

function findCallExprByName(fnNode, calleeName) {
  let found = null;
  const walk = (node) => {
    if (!node || typeof node !== 'object' || found) return;
    if (
      node.type === 'CallExpression' &&
      node.callee?.type === 'Identifier' &&
      node.callee.name === calleeName
    ) {
      found = node;
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc' || k === 'raw') continue;
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === 'object' && v.type) walk(v);
    }
  };
  walk(fnNode?.body);
  return found;
}

function removeObjectPropertyFromSource(src, objExpr, propKey, label) {
  const prop = objExpr.properties.find((p) => p.type === 'Property' && getPropKey(p) === propKey);
  assert.ok(prop, `Could not find property '${propKey}' for mutation '${label}'`);
  let end = prop.end;
  while (end < src.length && (src[end] === ' ' || src[end] === '\t')) end++;
  if (src[end] === ',') end++;
  return replaceSpan(src, prop.start, end, '', label);
}

function mutateEnginesHandlerTest(dir, { file = 'src/engines.js', fnName = 'mountGame', nestedFn = 'renderRound', ident = 'eng', engineId = 'bubble-letters', replaceIfTestWith, prependStmt = '', appendToFile = '' }) {
  const p = path.join(dir, file);
  const src = fs.readFileSync(p, 'utf8');
  const ast = parseAstStrict(file, src);
  const topFn = findTopLevelFn(ast, fnName);
  assert.ok(topFn, `Missing ${fnName} in ${file}`);
  const targetFn = nestedFn
    ? topFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === nestedFn)
    : topFn;
  assert.ok(targetFn, `Missing ${nestedFn || fnName} in ${file}`);
  const ifNode = findEngineCheckIf(targetFn, ident, engineId);
  assert.ok(ifNode, `Missing if (${ident} === '${engineId}') in ${file}`);

  let updated = src;
  // Apply from higher offset to lower offset so earlier spans stay valid.
  if (replaceIfTestWith) {
    updated = replaceSpan(updated, ifNode.test.start, ifNode.test.end, replaceIfTestWith, `replace ${engineId} test`);
  }
  if (prependStmt) {
    updated = updated.slice(0, ifNode.start) + prependStmt + '\n    ' + updated.slice(ifNode.start);
  }
  if (appendToFile) {
    updated = updated + '\n' + appendToFile + '\n';
  }
  assert.notEqual(updated, src);
  fs.writeFileSync(p, updated);
}

function mutateNestedDictProp(dir, relFile, objName, langCode, propKey, mode, extraText = '') {
  const p = path.join(dir, relFile);
  const src = fs.readFileSync(p, 'utf8');
  const ast = parseAstStrict(relFile, src);
  const rootObj = findVarInit(ast, objName);
  assert.ok(rootObj?.type === 'ObjectExpression', `Missing ${objName} object in ${relFile}`);
  const langProp = rootObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === langCode);
  assert.ok(langProp?.value?.type === 'ObjectExpression', `Missing ${objName}[${langCode}] in ${relFile}`);
  const dictObj = langProp.value;
  let updated;
  if (mode === 'delete') {
    updated = removeObjectPropertyFromSource(src, dictObj, propKey, `delete ${objName}.${langCode}.${propKey}`);
  } else if (mode === 'replace-value') {
    const prop = dictObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === propKey);
    assert.ok(prop, `Missing ${objName}.${langCode}.${propKey}`);
    updated = replaceSpan(src, prop.value.start, prop.value.end, extraText, `replace ${objName}.${langCode}.${propKey}`);
  } else if (mode === 'insert-after') {
    const prop = dictObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === propKey);
    assert.ok(prop, `Missing ${objName}.${langCode}.${propKey}`);
    let pos = prop.end;
    while (pos < src.length && src[pos] !== ',') pos++;
    assert.equal(src[pos], ',', `Expected comma after ${objName}.${langCode}.${propKey}`);
    updated = src.slice(0, pos + 1) + `\n    ${extraText},` + src.slice(pos + 1);
  }
  assert.notEqual(updated, src);
  fs.writeFileSync(p, updated);
}

// Capture baseline metadata once (read-only) so tests avoid volatile hardcoded counts where possible.
const BASELINE_MANIFEST = JSON.parse(fs.readFileSync(path.join(REPO, 'src', 'audioManifest.json'), 'utf8'));
const BASELINE_MANIFEST_COUNT = Object.keys(BASELINE_MANIFEST).length;
const BASELINE_RES = runAuditCli(REPO);
const BASELINE_ORPHANS = parseOrphanFileCount(BASELINE_RES.stderr);

// ===========================================================================
// Test registry
// ===========================================================================
const tests = [];
function testCase(name, fn) {
  tests.push({ name, fn });
}

// 1-9: Preserved baseline & core integrity tests
testCase('1. Baseline repository passes with retired local-auth warnings and App Check deferred', () => {
  const res = BASELINE_RES;
  assert.equal(res.status, 0, `Expected exit 0, got ${res.status}\n${res.stderr}`);
  // Approved catalog invariant: 36 games (30 standard + 6 signature) across 8 languages.
  assert.ok(res.stdout.includes('Game engine integrity passed: 36 games (30 standard, 6 signature)'));
  assert.ok(res.stdout.includes(`All ${BASELINE_MANIFEST_COUNT} audioManifest.json entries are valid and resolve inside public/audio/.`));
  assert.ok(res.stdout.includes('Intentionally TTS-only languages (legacyAudio: null'));
  // Approved baseline known warning: hu-HU extra key washDone in SIG_TEXT.
  assert.ok(res.stderr.includes('[WARN] SIG_TEXT (hu-HU) has 1 extra key(s) not in en-US: [washDone]'));
  assert.ok(!res.stderr.includes('Hardcoded demo verification code'),
    'The hardcoded demo verification code must be removed');
  assert.ok(!res.stderr.includes('Reversible Base64 password encoding'),
    'Reversible local password encodings must be removed');
  assert.ok(!res.stderr.includes('[WARN][DEFERRED] Firebase Authentication is not yet integrated'),
    'Firebase Authentication service is now implemented; the old deferred warning must not return');
  const firestoreRules = fs.readFileSync(path.join(REPO, 'firestore.rules'), 'utf8');
  assert.match(firestoreRules, /allow\s+read\s*,\s*write\s*:\s*if\s+false\s*;/,
    'Firestore must keep unlisted paths denied by default');
  assert.match(firestoreRules, /function\s+ownsParent/,
    'Firestore rules must enforce parent UID ownership');
  assert.ok(!res.stderr.includes('[WARN][DEFERRED] Cloud Firestore Security Rules'),
    'Presence of default-deny rules should replace the old missing-rules warning');
  assert.ok(res.stderr.includes('[WARN][DEFERRED] Firebase App Check is not yet integrated'));
});

testCase('2. Missing translation key causes non-zero exit code (exit 1)', () => {
  withFixture((dir) => {
    mutateNestedDictProp(dir, 'src/i18nPlatform.js', 'PLATFORM_STRINGS', 'ar', 'deleteChildBtn', 'delete');
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Missing translation key must fail with exit 1');
    assert.ok(res.stderr.includes('PLATFORM_STRINGS (ar) missing 1 key(s) vs en-US: [deleteChildBtn]'));
  });
});

testCase('3. Missing referenced audio file causes non-zero exit code (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::missing_fixture_word'] = '/audio/en/does_not_exist_fixture.mp3';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Missing audio file referenced by audioManifest.json: 'en::missing_fixture_word'"));
  });
});

testCase('4. Malformed audioManifest path traversal fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::escape_attempt'] = '../../package.json';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('forbidden path traversal'));
  });
});

testCase('5. Standard game missing handler (even when commented) fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "// eng === 'bubble-letters'"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('6. Signature game handler removed from signatureEngines.js fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-moved'"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('7. Reintroducing Google Fonts in index.html fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'index.html');
    const src = fs.readFileSync(p, 'utf8');
    const updated = src.replace(
      '</head>',
      '    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka" />\n  </head>'
    );
    assert.notEqual(updated, src, 'Fixture mutation must modify index.html');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('index.html references removed external Google Fonts'));
  });
});

testCase('8. Missing public asset (hero-meadow.jpg) fails (exit 1)', () => {
  withFixture((dir) => {
    fs.rmSync(path.join(dir, 'public', 'hero-meadow.jpg'));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Missing public asset referenced via BASE_URL in src/main.js: 'hero-meadow.jpg'"));
  });
});

testCase('9. Extra translation key alone emits WARN without failing (exit 0)', () => {
  withFixture((dir) => {
    mutateNestedDictProp(dir, 'src/i18nPlatform.js', 'PLATFORM_STRINGS', 'ar', 'deleteChildBtn', 'insert-after', "extraArOnlyNote: 'ملاحظة'");
    const res = runAuditCli(dir);
    assert.equal(res.status, 0);
    assert.ok(res.stderr.includes('[WARN] PLATFORM_STRINGS (ar) has 1 extra key(s) not in en-US: [extraArOnlyNote]'));
  });
});

// 10-12: String/template literal spoofing tests
testCase('10. String literal containing eng === handler cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "const fake = \"if (eng === 'bubble-letters') {\"; void fake;"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('11. Template literal containing handler & array includes cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "const tpl = `eng === 'bubble-letters' && ['bubble-letters'].includes(eng) && case 'bubble-letters':`; void tpl;"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('12. String/template literal containing runSignatureEngine() cannot satisfy dispatch check (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const renderFn = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    const call = findCallExprByName(renderFn, 'runSignatureEngine');
    assert.ok(call, 'Could not locate runSignatureEngine() call in renderRound()');
    const updated = replaceSpan(
      src,
      call.callee.start,
      call.callee.end,
      '((/* runSignatureEngine({}) */ `runSignatureEngine({})`, () => false))',
      'replace runSignatureEngine call with inert template literal + false stub'
    );
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

// 13-15: Audio path containment & external symlink tests
testCase('13. audioManifest entry audio/../manifest.webmanifest is rejected (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::outside_audio_dir'] = 'audio/../manifest.webmanifest';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(
      res.stderr.includes('forbidden path traversal') || res.stderr.includes('resolves outside public/audio/'),
      `Unexpected stderr: ${res.stderr}`
    );
  });
});

testCase('14. audioManifest entry /manifest.webmanifest is rejected as outside public/audio/ (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::public_root_file'] = '/manifest.webmanifest';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('resolves outside public/audio/'));
  });
});

testCase('15. audioManifest symlink inside public/audio/ pointing outside public/audio/ is rejected (exit 1)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const escapeTarget = path.join(dir, 'public', 'manifest.webmanifest');
    const evilLink = path.join(dir, 'public', 'audio', 'en', 'escape_link.mp3');
    fs.symlinkSync(escapeTarget, evilLink);

    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::symlink_escape'] = '/audio/en/escape_link.mp3';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('escapes public/audio/ via symlink'), `Unexpected stderr: ${res.stderr}`);
  });
});

// 16-18: Localization array schema & non-empty string tests
testCase('16. Missing required field in GAME_CONTENT.alphabet array element fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'i18nGameData.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/i18nGameData.js', src);
    const gcObj = findVarInit(ast, 'GAME_CONTENT');
    const arProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'ar');
    const alphaProp = arProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
    assert.ok(alphaProp?.value?.type === 'ArrayExpression' && alphaProp.value.elements.length > 0);
    const firstEl = alphaProp.value.elements[0];
    const updated = removeObjectPropertyFromSource(src, firstEl, 'word', 'remove GAME_CONTENT.ar.alphabet[0].word');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("GAME_CONTENT (ar) 'alphabet[0].word' is missing or empty."));
  });
});

testCase('17. Whitespace-only required translation string fails (exit 1)', () => {
  withFixture((dir) => {
    mutateNestedDictProp(dir, 'src/i18nPlatform.js', 'PLATFORM_STRINGS', 'ar', 'deleteChildBtn', 'replace-value', "'   '");
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("PLATFORM_STRINGS (ar) key 'deleteChildBtn' is empty or whitespace-only."));
  });
});

testCase('18. Empty required string in SIG_TEXT fails (exit 1)', () => {
  withFixture((dir) => {
    mutateNestedDictProp(dir, 'src/signatureEngines.js', 'SIG_TEXT', 'ar', 'pond', 'replace-value', "'  '");
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("SIG_TEXT (ar) key 'pond' is empty or whitespace-only."));
  });
});

// 19-25: Previous hardening tests
testCase('19. Handler comparison inside unrelated unused function cannot satisfy dispatch check (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      appendToFile: "function unusedFakeDispatcher(eng) { if (eng === 'bubble-letters') { return true; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('20. Fake runSignatureEngine() call inside unrelated unused function fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const renderFn = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    const call = findCallExprByName(renderFn, 'runSignatureEngine');
    assert.ok(call);
    const updated =
      replaceSpan(src, call.callee.start, call.callee.end, '(() => false)', 'stub out runSignatureEngine call') +
      '\nfunction unusedSignatureCaller() { return runSignatureEngine({}); }\n';
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('21. Internal directory symlink inside public/audio/ is rejected (exit 1)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const internalTargetDir = path.join(dir, 'public', 'audio', 'de');
    const dirLink = path.join(dir, 'public', 'audio', 'en', 'internal_dir_link.mp3');
    fs.symlinkSync(internalTargetDir, dirLink, 'dir');

    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::internal_dir_symlink'] = '/audio/en/internal_dir_link.mp3';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('does not point to a regular file'), `Unexpected stderr: ${res.stderr}`);
  });
});

testCase('22. Broken (dangling) symlink inside public/audio/ is rejected (exit 1)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const danglingLink = path.join(dir, 'public', 'audio', 'en', 'broken_link.mp3');
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'en', 'nonexistent_target.mp3'), danglingLink);

    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::broken_symlink'] = '/audio/en/broken_link.mp3';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('points to a broken symlink or unreadable file'), `Unexpected stderr: ${res.stderr}`);
  });
});

testCase('23. Valid ./audio/... reference normalizes consistently without changing orphan count (exit 0)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    const firstKey = Object.keys(manifest).find((k) => manifest[k].startsWith('/audio/'));
    assert.ok(firstKey, 'Expected at least one /audio/ entry in audioManifest.json');
    manifest[firstKey] = '.' + manifest[firstKey];
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `./audio/... entry must remain valid\n${res.stderr}`);
    assert.deepEqual(
      parseOrphanFileCount(res.stderr),
      BASELINE_ORPHANS,
      'Orphan count must stay identical to baseline after ./audio/... normalization'
    );
  });
});

testCase('24. Duplicate game IDs in GAMES catalog fail (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'games.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/games.js', src);
    const baseGames = findVarInit(ast, 'BASE_GAMES');
    assert.ok(baseGames?.type === 'ArrayExpression' && baseGames.elements.length >= 2);
    const idProp = baseGames.elements[1].properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'id');
    assert.ok(idProp?.value);
    const updated = replaceSpan(src, idProp.value.start, idProp.value.end, '1', 'duplicate game id 1 on BASE_GAMES[1]');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('Duplicate game id detected: 1'));
  });
});

testCase('25. Missing GAME_META entry for a standard game fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'gameCatalogMeta.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/gameCatalogMeta.js', src);
    const metaObj = findVarInit(ast, 'GAME_META');
    assert.ok(metaObj?.type === 'ObjectExpression');
    const updated = removeObjectPropertyFromSource(src, metaObj, '2', 'remove GAME_META[2]');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #2 ('jellyfish-colors') is missing GAME_META[2] metadata."));
  });
});

// ===========================================================================
// 26-43: New AST, cross-file, symlink, normalization, URL-scheme & asset tests
// ===========================================================================
testCase('26. Unrelated switch (unrelatedVar) case in renderRound() fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "switch (unrelatedVar) { case 'bubble-letters': break; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Unrelated switch/case must NOT satisfy handler requirement');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('27. Unrelated switch (unrelatedVar) case in runSignatureEngine() fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "switch (unrelatedVar) { case 'sound-detective': break; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Unrelated switch/case in signatureEngines.js must fail');
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('28. Valid switch (eng) case in renderRound() passes (exit 0)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "switch (eng) { case 'bubble-letters': renderPromptBar('A', '🫧'); return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Valid switch (eng) must pass\n${res.stderr}`);
  });
});

testCase('29. Valid switch (engine) case in runSignatureEngine() passes (exit 0)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "switch (engine) { case 'sound-detective': renderChoiceGrid('Test', '', [], () => {}); return true; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Valid switch (engine) must pass\n${res.stderr}`);
  });
});

testCase('30. Unused arrow function inside renderRound() cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "const unusedArrow = (eng) => { if (eng === 'bubble-letters') { return true; } }; void unusedArrow;"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('31. Unused function expression inside renderRound() cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "const unusedExpr = function(eng) { if (eng === 'bubble-letters') { return true; } }; void unusedExpr;"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('32. Object property method inside renderRound() cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "const objHelper = { run(eng) { if (eng === 'bubble-letters') { return true; } } }; void objHelper;"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('33. Dead branches (if (false) and after unconditional return) cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "if (false) { if (eng === 'bubble-letters') { return; } } if (false && eng === 'bubble-letters') { return; } if (true) { return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('34. Member access comparison (obj.eng === id) cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "obj.eng === 'bubble-letters'",
      prependStmt: 'const obj = {};'
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('35. Nested unrelated function named renderRound() cannot shadow dispatch check (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const realRender = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    assert.ok(realRender);
    // Rename the real renderRound so only a nested helper named renderRound inside an outer wrapper remains.
    const fakeHelper = "function decoyWrapper() { function renderRound() { const eng = game.engine; if (eng === 'bubble-letters') return; runSignatureEngine({}); } }\n  ";
    let updated = replaceSpan(src, realRender.id.start, realRender.id.end, 'renderRoundMoved', 'rename real renderRound');
    updated = updated.slice(0, mountFn.body.start + 1) + '\n  ' + fakeHelper + updated.slice(mountFn.body.start + 1);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('Could not locate direct dispatch function mountGame() -> renderRound()'));
  });
});

testCase('36. Cross-file conflict: standard game duplicated in signatureEngines.js fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      prependStmt: "if (engine === 'bubble-letters') { renderChoiceGrid('Dup', '', [], () => {}); return true; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') conflicts with a handler in src/signatureEngines.js."));
  });
});

testCase('37. Cross-file move: signature game moved to engines.js fails AND warns about duplicate dispatch', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-moved'"
    });
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      prependStmt: "if (eng === 'sound-detective') { renderPromptBar('Moved', '🎧'); return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') also appears in src/engines.js dispatch."));
  });
});

testCase('38. Valid internal file symlink credits canonical real target and detects duplicate target refs (exit 0)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr, 'Expected at least one unreferenced ar audio file for canonical symlink test');

    const linkPath = path.join(dir, 'public', 'audio', 'en', 'valid_internal_link.mp3');
    fs.symlinkSync(orphanAr.full, linkPath);

    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['en::internal_file_symlink'] = '/audio/en/valid_internal_link.mp3';
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res1 = runAuditCli(dir);
    assert.equal(res1.status, 0, `Valid internal file symlink must pass\n${res1.stderr}`);
    assert.equal(
      parseOrphanFileCount(res1.stderr).count,
      BASELINE_ORPHANS.count - 1,
      'Real target referenced via valid internal symlink must no longer be counted as orphaned'
    );
    assert.ok(!res1.stderr.includes('unreferenced symlink(s)'), 'Referenced internal symlink must not be flagged as unreferenced');

    // Add direct reference to the same canonical target -> duplicate detection must fire.
    manifest['ar::direct_same_target'] = '/' + orphanAr.rel;
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res2 = runAuditCli(dir);
    assert.equal(res2.status, 0);
    assert.ok(
      res2.stderr.includes(`Found 1 audio file(s) referenced by multiple manifest keys: ${orphanAr.rel} (2)`),
      `Expected duplicate target warning for ${orphanAr.rel}, got:\n${res2.stderr}`
    );
  });
});

testCase('39. Unreferenced symlink inside public/audio/ emits warning without failing (exit 0)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    fs.symlinkSync(orphanAr.full, path.join(dir, 'public', 'audio', 'en', 'unused_link.mp3'));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0);
    assert.ok(res.stderr.includes('unreferenced symlink(s) in public/audio/: [audio/en/unused_link.mp3]'));
  });
});

testCase('40. Audio path normalization handles audio/./, repeated slashes, backslashes, and mixed duplicates (exit 0)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    const keys = Object.keys(manifest).filter((k) => manifest[k].startsWith('/audio/'));
    assert.ok(keys.length >= 4);
    const orig0 = manifest[keys[0]]; // /audio/en/xxx.mp3
    manifest[keys[1]] = 'audio/./' + manifest[keys[1]].slice('/audio/'.length);
    manifest[keys[2]] = '//audio///' + manifest[keys[2]].slice('/audio/'.length);
    manifest[keys[3]] = manifest[keys[3]].replace(/\//g, '\\');
    // Duplicate of keys[0] using ./audio/... notation
    manifest['en::mixed_dup_dot_slash'] = '.' + orig0;
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));

    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Normalized audio paths must pass\n${res.stderr}`);
    assert.deepEqual(parseOrphanFileCount(res.stderr), BASELINE_ORPHANS);
    assert.ok(
      res.stderr.includes(`Found 1 audio file(s) referenced by multiple manifest keys: ${orig0.slice(1)} (2)`),
      `Expected duplicate detection across /audio/ and ./audio/, got:\n${res.stderr}`
    );
  });
});

testCase('41. audioManifest rejects unsupported URI schemes, drive paths, and percent-encoded traversal (exit 1)', () => {
  const badEntries = [
    ['en::scheme_https', 'https://example.com/a.mp3', 'unsupported URL scheme'],
    ['en::scheme_file', 'file:///etc/passwd', 'unsupported URL scheme'],
    ['en::scheme_data', 'data:audio/mp3;base64,AAAA', 'unsupported URL scheme'],
    ['en::scheme_js', 'javascript:alert(1)', 'unsupported URL scheme'],
    ['en::win_drive', 'C:\\audio\\en\\a.mp3', 'unsupported URL scheme'],
    ['en::pct_traversal', 'audio/%2e%2e/manifest.webmanifest', 'forbidden path traversal']
  ];
  for (const [key, val, expectedMsg] of badEntries) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'audioManifest.json');
      const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
      manifest[key] = val;
      fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected exit 1 for ${key}=${val}`);
      assert.ok(res.stderr.includes(expectedMsg), `Expected '${expectedMsg}' for ${key}, got:\n${res.stderr}`);
    });
  }
});

testCase('42. Unsupported URL schemes in index.html and src/style.css are rejected (exit 1)', () => {
  withFixture((dir) => {
    const htmlPath = path.join(dir, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const updated = html.replace('</head>', '    <link rel="icon" href="file:///etc/passwd" />\n  </head>');
    assert.notEqual(updated, html);
    fs.writeFileSync(htmlPath, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("unsupported URL scheme 'file:'"));
  });
  withFixture((dir) => {
    const cssPath = path.join(dir, 'src', 'style.css');
    const css = fs.readFileSync(cssPath, 'utf8');
    fs.writeFileSync(cssPath, css + "\nbody { background-image: url('javascript:alert(1)'); }\n");
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("unsupported URL scheme 'javascript:'"));
  });
});

testCase('43. Local asset realpath symlink escape is rejected for index.html, manifest.webmanifest, style.css, and src/main.js (exit 1)', () => {
  // index.html
  withFixture((dir) => {
    fs.symlinkSync(path.join(dir, 'index.html'), path.join(dir, 'public', 'escape-fav.svg'));
    const htmlPath = path.join(dir, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const updated = html.replace('./favicon.svg', './escape-fav.svg');
    assert.notEqual(updated, html);
    fs.writeFileSync(htmlPath, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('escapes public/ via symlink'), `index.html escape stderr:\n${res.stderr}`);
  });
  // public/manifest.webmanifest
  withFixture((dir) => {
    fs.symlinkSync(path.join(dir, 'index.html'), path.join(dir, 'public', 'escape-icon.svg'));
    const mp = path.join(dir, 'public', 'manifest.webmanifest');
    const mf = JSON.parse(fs.readFileSync(mp, 'utf8'));
    mf.icons = [{ src: './escape-icon.svg', sizes: 'any', type: 'image/svg+xml' }];
    fs.writeFileSync(mp, JSON.stringify(mf, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('escapes public/ via symlink'), `manifest escape stderr:\n${res.stderr}`);
  });
  // src/style.css
  withFixture((dir) => {
    fs.symlinkSync(path.join(dir, 'index.html'), path.join(dir, 'src', 'escape-bg.png'));
    const cssPath = path.join(dir, 'src', 'style.css');
    fs.writeFileSync(cssPath, fs.readFileSync(cssPath, 'utf8') + "\n.x { background: url('./escape-bg.png'); }\n");
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('escapes src/ via symlink'), `style.css escape stderr:\n${res.stderr}`);
  });
  // src/main.js BASE_URL
  withFixture((dir) => {
    fs.symlinkSync(path.join(dir, 'index.html'), path.join(dir, 'public', 'escape-hero.jpg'));
    const mainPath = path.join(dir, 'src', 'main.js');
    const mainSrc = fs.readFileSync(mainPath, 'utf8');
    const updated = mainSrc.replace('hero-meadow.jpg', 'escape-hero.jpg');
    assert.notEqual(updated, mainSrc);
    fs.writeFileSync(mainPath, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes('escapes public/ via symlink'), `main.js escape stderr:\n${res.stderr}`);
  });
});

// ===========================================================================
// 44-51: Test-gap review scenarios (shadowing, executability, root-relative, arrays)
// ===========================================================================
testCase('44. Block-scope and catch-clause shadowing of eng cannot satisfy handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "{ const eng = 'other'; if (eng === 'bubble-letters') { renderPromptBar('A', '🫧'); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Block-shadowed eng must NOT satisfy handler detection');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "try { throw new Error('x'); } catch (eng) { if (eng === 'bubble-letters') { renderPromptBar('A', '🫧'); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Catch-shadowed eng must NOT satisfy handler detection');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('45. Root-scope var redeclaration or reassignment of eng invalidates handler detection (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const renderFn = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    const engDecl = renderFn.body.body.find(
      (s) => s.type === 'VariableDeclaration' && s.declarations?.some((d) => d.id?.name === 'eng')
    );
    assert.ok(engDecl, 'Expected eng VariableDeclaration in renderRound()');
    const updated = replaceSpan(src, engDecl.start, engDecl.end, "var eng = game.engine;\n    var eng = 'other';", 'redeclare var eng');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Root-scope var redeclaration must fail');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const renderFn = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    const engDecl = renderFn.body.body.find(
      (s) => s.type === 'VariableDeclaration' && s.declarations?.some((d) => d.id?.name === 'eng')
    );
    assert.ok(engDecl);
    const updated = replaceSpan(src, engDecl.start, engDecl.end, "let eng = game.engine;\n    eng = 'other';", 'reassign eng');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Reassigning eng to non-game.engine must fail');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('46. Root-scope shadowing of imported runSignatureEngine inside renderRound() fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'engines.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/engines.js', src);
    const mountFn = findTopLevelFn(ast, 'mountGame');
    const renderFn = mountFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === 'renderRound');
    assert.ok(renderFn);
    const updated =
      src.slice(0, renderFn.body.start + 1) +
      '\n    const runSignatureEngine = () => false;\n' +
      src.slice(renderFn.body.start + 1);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Shadowed runSignatureEngine must fail');
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('47. Non-executable handler (console.log only) in engines.js fails (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "if (eng === 'bubble-letters') { console.log('noop'); return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'console.log()-only handler must NOT satisfy engine integrity');
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('48. Non-executable switch case (console.log only) and dead render call in signatureEngines.js fail (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "switch (engine) { case 'sound-detective': console.log('noop'); break; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'console.log()-only switch case must fail');
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "if (engine === 'sound-detective') { if (false) { renderChoiceGrid('Dead', '', [], () => {}); } return true; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Render call hidden inside if (false) must fail');
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('49. Root-relative asset refs cannot resolve to repo-root files or escape src/ via symlink (exit 1)', () => {
  withFixture((dir) => {
    fs.writeFileSync(path.join(dir, 'package.json'), '{"name":"fixture"}');
    const htmlPath = path.join(dir, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const updated = html.replace('</head>', '    <link rel="icon" href="/package.json" />\n  </head>');
    assert.notEqual(updated, html);
    fs.writeFileSync(htmlPath, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Root-relative /package.json must be rejected');
    assert.ok(
      res.stderr.includes('resolves outside permitted asset directories (public/, src/)'),
      `Unexpected stderr:\n${res.stderr}`
    );
  });
  withFixture((dir) => {
    fs.writeFileSync(path.join(dir, 'package.json'), '{"name":"fixture"}');
    fs.symlinkSync(path.join(dir, 'package.json'), path.join(dir, 'src', 'escape.js'));
    const htmlPath = path.join(dir, 'index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    const updated = html.replace('/src/main.js', '/src/escape.js');
    assert.notEqual(updated, html);
    fs.writeFileSync(htmlPath, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Symlink in src/ escaping to repo root must be rejected');
    assert.ok(res.stderr.includes('escapes src/ via symlink'), `Unexpected stderr:\n${res.stderr}`);
  });
});

testCase('50. Missing required field in later array element (alphabet[1].word) fails when element 0 is valid (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'i18nGameData.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/i18nGameData.js', src);
    const gcObj = findVarInit(ast, 'GAME_CONTENT');
    const arProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'ar');
    const alphaProp = arProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
    assert.ok(alphaProp?.value?.type === 'ArrayExpression' && alphaProp.value.elements.length >= 2);
    const secondEl = alphaProp.value.elements[1];
    const updated = removeObjectPropertyFromSource(src, secondEl, 'word', 'remove GAME_CONTENT.ar.alphabet[1].word');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1);
    assert.ok(res.stderr.includes("GAME_CONTENT (ar) 'alphabet[1].word' is missing or empty."));
  });
});

testCase('51. Heterogeneous base array schema requires extra field on matching later element (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'i18nGameData.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/i18nGameData.js', src);
    const gcObj = findVarInit(ast, 'GAME_CONTENT');
    const enProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'en-US');
    const alphaProp = enProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
    assert.ok(alphaProp?.value?.type === 'ArrayExpression' && alphaProp.value.elements.length >= 2);
    const secondEl = alphaProp.value.elements[1];
    const wordProp = secondEl.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'word');
    assert.ok(wordProp);
    const updated = src.slice(0, wordProp.end) + ", hint: 'Second letter hint'" + src.slice(wordProp.end);
    assert.notEqual(updated, src);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Heterogeneous base array field on index 1 must be required on other languages index 1');
    assert.ok(
      res.stderr.includes("GAME_CONTENT (ar) 'alphabet[1].hint' is missing or empty."),
      `Expected missing alphabet[1].hint error, got:\n${res.stderr}`
    );
  });
});

// ===========================================================================
// 52-75: Hardening regressions (Findings A-E)
// ===========================================================================
function mutateDispatchFn(dir, { file = 'src/engines.js', fnName = 'mountGame', nestedFn = 'renderRound', transform }) {
  const p = path.join(dir, file);
  const src = fs.readFileSync(p, 'utf8');
  const ast = parseAstStrict(file, src);
  const topFn = findTopLevelFn(ast, fnName);
  assert.ok(topFn, `Missing ${fnName} in ${file}`);
  const targetFn = nestedFn
    ? topFn.body.body.find((s) => s.type === 'FunctionDeclaration' && s.id?.name === nestedFn)
    : topFn;
  assert.ok(targetFn, `Missing ${nestedFn || fnName} in ${file}`);
  const updated = transform(src, targetFn);
  assert.notEqual(updated, src, `Expected mutation in ${file}`);
  fs.writeFileSync(p, updated);
}

testCase('52. Absorbing tautology if (eng === id || true) cannot register a handler (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' || true"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Tautological || true must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('53. Absorbing contradiction if (eng === id && false) cannot register a handler (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' && false"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Contradictory && false must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('54. Nested absorbing logical expressions cannot register handlers (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "level > 0 || (eng === 'bubble-letters' && false)"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Nested && false must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "level > 0 && (eng === 'bubble-letters' || true)"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Nested || true must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('55. Non-absorbing static operands (&& true, || false) preserve valid handler detection (exit 0)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' && true"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `eng === 'bubble-letters' && true must stay valid\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' || false"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `eng === 'bubble-letters' || false must stay valid\n${res.stderr}`);
  });
});

testCase('56. Reassignment inside if block invalidates subsequent engine checks (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "if (level > 1) { eng = 'other'; }\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Reassignment inside if block must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('57. Reassignment inside braceless if invalidates subsequent engine checks (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "if (level > 1) eng = 'other';\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Braceless if reassignment must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('58. Reassignment inside conditional expression invalidates subsequent engine checks (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "level > 1 ? (eng = 'other') : 0;\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Ternary reassignment must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('59. Reassignment inside for/while loops invalidates subsequent engine checks (exit 1)', () => {
  for (const loopStmt of [
    "for (let i = 0; i < 1; i++) { eng = 'other'; }",
    "while (level > 9) { eng = 'other'; }"
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
          const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
          assert.ok(engDecl && ifNode);
          let out = src.slice(0, ifNode.start) + loopStmt + '\n    ' + src.slice(ifNode.start);
          out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Loop reassignment (${loopStmt}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('60. Single-branch mutation (if mutates, else assigns game.engine) invalidates subsequent checks (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out =
          src.slice(0, ifNode.start) +
          "if (level > 1) { eng = 'other'; } else { eng = game.engine; }\n    " +
          src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Single-branch mutation must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('61. Unconditional reassignment back to game.engine restores engine validity (exit 0)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out =
          src.slice(0, ifNode.start) +
          "if (level > 1) eng = 'other';\n    eng = game.engine;\n    " +
          src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unconditional eng = game.engine restoration must pass\n${res.stderr}`);
  });
});

testCase('62. Reassignment of signature engine parameter invalidates subsequent handlers (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      prependStmt: "if (level > 1) { engine = 'other'; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Signature engine reassignment must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('63. Unreachable for loops hide handlers, runSignatureEngine(), and stage renders (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (let i = 0; false; i++) { if (eng === 'bubble-letters') { renderChoiceGrid('X', '', [], () => {}); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Handler inside for(...; false; ...) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (let i = 0; level > 0 && false; i++) { if (eng === 'bubble-letters') { renderChoiceGrid('X', '', [], () => {}); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Handler inside for(...; cond && false; ...) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf, 'Expected if (runSignatureEngine(...)) in renderRound');
        return replaceSpan(src, callIf.start, callIf.end, `for (let i = 0; false; i++) { ${src.slice(callIf.start, callIf.end)} }`, 'wrap sig call in dead for loop');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `runSignatureEngine() inside dead for loop must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "if (engine === 'sound-detective') { for (let i = 0; false; i++) { renderChoiceGrid('Dead', '', [], () => {}); } return true; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Stage render inside dead for loop must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('64. Reachable for (;;) and unknown-condition for loops preserve valid handler detection (exit 0)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (;;) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } break; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Handler inside for (;;) must pass\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (let i = 0; level < 1; i++) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Handler inside unknown-test for loop must pass\n${res.stderr}`);
  });
});

testCase('65. do ... while (false) executes body at least once and preserves handler/dispatch/render (exit 0)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "do { if (eng === 'bubble-letters') { renderChoiceGrid('Once', '', [], () => {}); return; } } while (false);"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Handler inside do...while(false) must pass\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        return replaceSpan(src, callIf.start, callIf.end, `do { ${src.slice(callIf.start, callIf.end)} } while (false);`, 'wrap sig call in do...while(false)');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `runSignatureEngine() inside do...while(false) must pass\n${res.stderr}`);
  });
});

testCase('66. Nested function inside reachable for loop stays excluded from handler detection (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (;;) { const dead = () => { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }; break; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Nested arrow inside for (;;) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('67. Symlinked public/audio/ pointing outside public/ fails without scanning external files (exit 1)', () => {
  const outsideDir = fs.mkdtempSync(path.join(TMP_BASE, 'montisprout-outside-audio-'));
  try {
    fs.writeFileSync(path.join(outsideDir, 'secret_outside.mp3'), 'dummy');
    withFixture({ copyAudioDir: true }, (dir) => {
      assertCopiedAudioDir(dir);
      const audioPath = path.join(dir, 'public', 'audio');
      fs.rmSync(audioPath, { recursive: true, force: true });
      fs.symlinkSync(outsideDir, audioPath, 'dir');
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Escaping public/audio symlink must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('public/audio/ resolves outside public/ (symlink escape)'), `Unexpected stderr:\n${res.stderr}`);
      assert.ok(!res.stderr.includes('secret_outside.mp3'), 'External files must never be leaked');
      assert.ok(!res.stderr.includes('unreferenced file(s)'), 'Orphan scan must be skipped for escaping public/audio/');
    });
  } finally {
    safeRemoveFixture(outsideDir);
  }
});

testCase('68. Broken symlink at public/audio/ fails cleanly (exit 1)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const audioPath = path.join(dir, 'public', 'audio');
    fs.rmSync(audioPath, { recursive: true, force: true });
    fs.symlinkSync(path.join(dir, 'public', 'nonexistent_audio_target'), audioPath, 'dir');
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Broken public/audio symlink must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('public/audio/ is a broken symlink or unreadable'), `Unexpected stderr:\n${res.stderr}`);
    assert.ok(!res.stderr.includes('unreferenced file(s)'), 'Orphan scan must be skipped for broken public/audio/');
  });
});

testCase('69. Symlinked subdirectory inside public/audio/ emits unreferenced-symlink warning without failing (exit 0)', () => {
  withFixture({ copyAudioDir: true }, (dir) => {
    assertCopiedAudioDir(dir);
    const subLink = path.join(dir, 'public', 'audio', 'ar_alias');
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'ar'), subLink, 'dir');
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unreferenced internal subdir symlink should warn only\n${res.stderr}`);
    assert.ok(res.stderr.includes('unreferenced symlink(s) in public/audio/: [audio/ar_alias]'), `Unexpected stderr:\n${res.stderr}`);
  });
});

testCase('70. Hoisted var shadowing (inside if or for) invalidates engine handlers (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "if (level > 1) { var eng = 'other'; }\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'var') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Hoisted var eng inside if must invalidate handlers\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "for (var eng = 0; eng < 1; eng++) {}\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'var') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Hoisted var eng in for(var eng=...) must invalidate handlers\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('71. Hoisted var and parameter shadowing of eng or runSignatureEngine fail (exit 1)', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      prependStmt: "if (level > 99) { var runSignatureEngine = () => false; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Hoisted var runSignatureEngine must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        assert.ok(engDecl);
        const paramsStart = src.indexOf('(', fn.start);
        let out = src.slice(0, engDecl.start) + outExprReplaceVar(src.slice(engDecl.start, engDecl.end)) + src.slice(engDecl.end);
        out = out.slice(0, paramsStart + 1) + 'eng' + out.slice(paramsStart + 1);
        return out;
      }
    });
    function outExprReplaceVar(s) {
      return s.replace(/^const\b/, 'var');
    }
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Parameter shadowing renderRound(eng) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const paramsStart = src.indexOf('(', fn.start);
        return src.slice(0, paramsStart + 1) + 'runSignatureEngine' + src.slice(paramsStart + 1);
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Parameter shadowing renderRound(runSignatureEngine) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('72. runSignatureEngine() gated behind engine branch/switch or called with 0 args fails (exit 1)', () => {
  for (const wrapper of [
    (callSrc) => `if (eng === 'bubble-letters') { ${callSrc} }`,
    (callSrc) => `switch (eng) { case 'bubble-letters': ${callSrc} break; }`
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          return replaceSpan(src, callIf.start, callIf.end, wrapper(src.slice(callIf.start, callIf.end)), 'gate sig call');
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Gated runSignatureEngine() must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
    });
  }
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const call = findCallExprByName(fn, 'runSignatureEngine');
        assert.ok(call);
        return replaceSpan(src, call.start, call.end, 'runSignatureEngine()', 'zero-arg sig call');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Zero-arg runSignatureEngine() must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('73. Short-circuit semantics on runSignatureEngine() in logical test expressions (left runs, right skipped)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        const callSrc = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(src, callIf.test.start, callIf.test.end, `(${callSrc}) && false`, 'sig call left of && false');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `runSignatureEngine({...}) && false executes left side and must pass\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        const callSrc = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(src, callIf.test.start, callIf.test.end, `false && (${callSrc})`, 'sig call right of false &&');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `false && runSignatureEngine({...}) never executes and must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('74. Recursive localization schema catches deep nested object, array-of-objects, and array-of-arrays errors (exit 1)', () => {
  const REQUIRED = ['en-US', 'en-GB', 'fr-FR', 'sk-SK', 'cs-CZ', 'de-DE', 'hu-HU', 'ar'];
  for (const [label, arSnippet, expectedErr] of [
    ['missing deep object field', ", meta: {}, opts: [{ label: 'a' }], matrix: [['x']]", "GAME_CONTENT (ar) 'alphabet[0].meta.tip' is missing or empty."],
    ['empty nested array-of-objects field', ", meta: { tip: 'ok' }, opts: [{ label: '   ' }], matrix: [['x']]", "GAME_CONTENT (ar) 'alphabet[0].opts[0].label' is missing or empty."],
    ['empty nested array-of-arrays string', ", meta: { tip: 'ok' }, opts: [{ label: 'a' }], matrix: [['']]", "GAME_CONTENT (ar) array 'alphabet[0].matrix[0][0]' must be a non-empty string."]
  ]) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'i18nGameData.js');
      const src = fs.readFileSync(p, 'utf8');
      const ast = parseAstStrict('src/i18nGameData.js', src);
      const gcObj = findVarInit(ast, 'GAME_CONTENT');
      const edits = [];
      for (const lang of REQUIRED) {
        const langProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === lang);
        assert.ok(langProp, `Missing language ${lang}`);
        const alphaProp = langProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
        const firstEl = alphaProp.value.elements[0];
        const wordProp = firstEl.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'word');
        const snippet = lang === 'ar' ? arSnippet : ", meta: { tip: 'ok' }, opts: [{ label: 'a' }], matrix: [['x']]";
        edits.push({ pos: wordProp.end, text: snippet });
      }
      edits.sort((a, b) => b.pos - a.pos);
      let updated = src;
      for (const e of edits) updated = updated.slice(0, e.pos) + e.text + updated.slice(e.pos);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes(expectedErr), `Expected "${expectedErr}" for ${label}, got:\n${res.stderr}`);
    });
  }
});

testCase('75. Missing, non-array, or empty story.pages in src/stories.js fail (exit 1)', () => {
  for (const [label, mutate] of [
    [
      'missing pages',
      (src, storyObj) => removeObjectPropertyFromSource(src, storyObj, 'pages', 'remove story pages')
    ],
    [
      'non-array pages',
      (src, storyObj) => {
        const pagesProp = storyObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'pages');
        assert.ok(pagesProp);
        return replaceSpan(src, pagesProp.value.start, pagesProp.value.end, '{}', 'pages non-array');
      }
    ],
    [
      'empty pages array',
      (src, storyObj) => {
        const pagesProp = storyObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'pages');
        assert.ok(pagesProp);
        return replaceSpan(src, pagesProp.value.start, pagesProp.value.end, '[]', 'pages empty');
      }
    ]
  ]) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'stories.js');
      const src = fs.readFileSync(p, 'utf8');
      const ast = parseAstStrict('src/stories.js', src);
      const storiesArr = findVarInit(ast, 'STORIES');
      assert.ok(storiesArr?.type === 'ArrayExpression' && storiesArr.elements.length >= 1);
      const firstStory = storiesArr.elements[0];
      fs.writeFileSync(p, mutate(src, firstStory));
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('must define a non-empty pages array.'), `Unexpected stderr for ${label}:\n${res.stderr}`);
    });
  }
});

// ===========================================================================
// 76-104: Remediation regressions (Findings F1-F11)
// ===========================================================================
testCase('76. Parenthesized false/true and nested parentheses reject dead handlers and tautologies (exit 1)', () => {
  for (const expr of [
    "(false) && eng === 'bubble-letters'",
    "(((false))) && eng === 'bubble-letters'",
    "eng === 'bubble-letters' || (true)",
    "eng === 'bubble-letters' || (((true)))"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: expr
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expression "${expr}" must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('77. Parenthesized engine identifiers, comparisons, switch, and (game.engine) stay valid (exit 0)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "(((eng)) === ('bubble-letters'))", 'paren comparison');
        out = replaceSpan(out, engDecl.start, engDecl.end, 'const eng = (game.engine);', 'paren game.engine');
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Parenthesized valid handler and (game.engine) must pass\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "switch (((eng))) { case 'bubble-letters': renderPromptBar('Paren', '🫧'); return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Parenthesized switch ((eng)) must pass\n${res.stderr}`);
  });
});

testCase('78. Parenthesized runSignatureEngine dispatch passes while (false) && / (true) || short-circuits fail', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const call = findCallExprByName(fn, 'runSignatureEngine');
        assert.ok(call);
        return replaceSpan(src, call.callee.start, call.callee.end, '((runSignatureEngine))', 'paren sig callee');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Parenthesized (runSignatureEngine)(...) must pass\n${res.stderr}`);
  });
  for (const wrap of [
    (callSrc) => `(false) && (${callSrc})`,
    (callSrc) => `(((true))) || (${callSrc})`
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const callSrc = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.test.start, callIf.test.end, wrap(callSrc), 'dead paren sig call');
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Dead parenthesized signature call must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
    });
  }
});

testCase('79. Parenthesized unreachable for and while loop conditions fail (exit 1)', () => {
  for (const loopCode of [
    "for (let i = 0; (false); i++) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }",
    "while (((false))) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: loopCode
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Dead paren loop (${loopCode}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('80. ForInStatement / ForOfStatement reassignment patterns invalidate engine target inside loop body (exit 1)', () => {
  for (const loopCode of [
    "for (eng of ['fake']) { if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } }",
    "for (eng in { a: 1 }) { if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } }",
    "for ([eng] of [['fake']]) { if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } }",
    "for ({ value: eng } of [{ value: 'fake' }]) { if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
          const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
          assert.ok(engDecl && ifNode);
          let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
          out = out.slice(0, ifNode.start) + loopCode + '\n    ' + out.slice(ifNode.start);
          out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Loop LHS reassignment (${loopCode}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('81. Mutation in for..of right-hand iterable invalidates engine target inside loop body (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
        out =
          out.slice(0, ifNode.start) +
          "for (const _item of (eng = 'other', [1])) { if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } }\n    " +
          out.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `for..of RHS mutation must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('82. ForOf declaration preserves outer eng when unrelated and confines lexical shadowing to loop body', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (const _item of [1]) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unrelated for (const _item of [1]) must pass\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "for (const eng of ['fake']) { if (eng === 'bubble-letters') { renderChoiceGrid('Shadowed', '', [], () => {}); return; } }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Shadowed for (const eng of ...) inside loop must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      prependStmt: "for (const eng of ['fake']) { void eng; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Lexical const eng in for..of must not poison outer eng\n${res.stderr}`);
  });
});

testCase('83. Switch fallthrough mutations invalidate subsequent cases including through empty and default cases (exit 1)', () => {
  for (const switchCode of [
    "switch (level) { case 1: eng = 'other'; case 2: if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } break; }",
    "switch (level) { case 1: eng = 'other'; case 2: case 3: if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } break; }",
    "switch (level) { default: eng = 'other'; case 2: if (eng === 'bubble-letters') { renderChoiceGrid('Bad', '', [], () => {}); return; } break; }"
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
          const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
          assert.ok(engDecl && ifNode);
          let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
          out = out.slice(0, ifNode.start) + switchCode + '\n    ' + out.slice(ifNode.start);
          out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Switch fallthrough mutation (${switchCode}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('84. Terminated switch cases (break/return/throw) and multi-label empty cases stay valid (exit 0)', () => {
  // With `break;`, case 2 stays isolated from case 1 (#1 passes), while post-switch #2 fails unless eng is restored.
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
        out =
          out.slice(0, ifNode.start) +
          "switch (level) { case 1: eng = 'other'; break; case 2: if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } break; }\n    " +
          out.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `break; exits switch with mutated eng so post-switch #2 must fail\n${res.stderr}`);
    assert.ok(!res.stderr.includes("Standard game #1 ('bubble-letters') has no handler"), `break; must isolate case 2 (#1):\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #2 ('jellyfish-colors') has no handler"), `Expected post-switch #2 failure:\n${res.stderr}`);
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
        out =
          out.slice(0, ifNode.start) +
          "switch (level) { case 1: eng = 'other'; break; case 2: if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } break; }\n    eng = game.engine;\n    " +
          out.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `break; switch with post-switch eng = game.engine restore must pass\n${res.stderr}`);
  });
  for (const term of ['return;', "throw new Error('x');"]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
          const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
          assert.ok(engDecl && ifNode);
          let out = replaceSpan(src, ifNode.test.start, ifNode.test.end, "eng === 'bubble-letters-removed'", 'disable real handler');
          out =
            out.slice(0, ifNode.start) +
            `switch (level) { case 1: eng = 'other'; ${term} case 2: if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } break; }\n    ` +
            out.slice(ifNode.start);
          out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Terminated switch case (${term}) must preserve next case and post-switch checks\n${res.stderr}`);
    });
  }
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters-removed'",
      prependStmt: "switch (eng) { case 'unused-label': case 'bubble-letters': renderPromptBar('Multi', '🫧'); return; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Multi-label empty switch case must pass\n${res.stderr}`);
  });
});

testCase('85. eng === id || unknownCond fails while eng === id || eng === other passes', () => {
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' || (level > 1)"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `eng === id || unknownCond must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' || eng === 'nonexistent-alias'"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `eng === id || eng === other must pass\n${res.stderr}`);
  });
});

testCase('86. Negated engine guard if (eng !== id) around runSignatureEngine() fails (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        return replaceSpan(
          src,
          callIf.start,
          callIf.end,
          `if (eng !== 'sound-detective') { ${src.slice(callIf.start, callIf.end)} }`,
          'negated engine guard'
        );
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `if (eng !== 'sound-detective') around runSignatureEngine must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
});

testCase('87. Unrelated, inverted, else-branch, or compound runtime guards around runSignatureEngine() fail (exit 1)', () => {
  for (const [label, wrap] of [
    ['unrelated runtime guard', (s) => `if (level > 999) { ${s} }`],
    ['negated game.signature', (s) => `if (!game.signature) { ${s} }`],
    ['else branch of game.signature', (s) => `if (game.signature) {} else { ${s} }`],
    ['compound game.signature && level', (s) => `if (game.signature && level > 999) { ${s} }`]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          return replaceSpan(src, callIf.start, callIf.end, wrap(src.slice(callIf.start, callIf.end)), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `${label} must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
    });
  }
});

testCase('88. Legitimate game.signature runtime guards around runSignatureEngine() pass (exit 0)', () => {
  for (const guard of ['game.signature', 'Boolean(game.signature)', 'game.signature === true']) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          return replaceSpan(
            src,
            callIf.start,
            callIf.end,
            `if (${guard}) { ${src.slice(callIf.start, callIf.end)} }`,
            `legit guard ${guard}`
          );
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Legitimate guard (${guard}) must pass\n${res.stderr}`);
    });
  }
});

testCase('89. Statically unreachable branches cannot establish runSignatureEngine() dispatch (exit 1)', () => {
  for (const wrap of [
    (s) => `if (eng === 'a' && false) { ${s} }`,
    (s) => `if (true) {} else { ${s} }`
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          return replaceSpan(src, callIf.start, callIf.end, wrap(src.slice(callIf.start, callIf.end)), 'unreachable sig dispatch');
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Unreachable signature dispatch must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
    });
  }
});

testCase('90. SequenceExpression static evaluation rejects dead/tautological branches while preserving side effects (exit 1)', () => {
  for (const expr of [
    "(0, false) && eng === 'bubble-letters'",
    "eng === 'bubble-letters' || (0, true)"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: expr
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `SequenceExpression "${expr}" must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        const callSrc = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(src, callIf.test.start, callIf.test.end, `(0, false) && (${callSrc})`, 'seq false sig call');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `(0, false) && runSignatureEngine(...) must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = src.slice(0, ifNode.start) + "if ((eng = 'other', false)) {}\n    " + src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Side effect in (eng = 'other', false) must invalidate later eng\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
});

testCase('91. ConditionalExpression static evaluation rejects dead/tautological branches and preserves unknown ones', () => {
  for (const expr of [
    "(true ? false : true) && eng === 'bubble-letters'",
    "eng === 'bubble-letters' || (false ? false : true)"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: expr
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `ConditionalExpression "${expr}" must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      engineId: 'bubble-letters',
      replaceIfTestWith: "eng === 'bubble-letters' && (level > 0 ? true : false)"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unknown ConditionalExpression with && must stay valid\n${res.stderr}`);
  });
});

testCase('92. Empty iterable loops (for..of [], for..in {}, for..of "") cannot satisfy handler, dispatch, or render (exit 1)', () => {
  for (const loopCode of [
    "for (const _ of []) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }",
    "for (const _ in {}) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }",
    "for (const _ of '') { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: loopCode
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Empty loop (${loopCode}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        return replaceSpan(src, callIf.start, callIf.end, `for (const _ of []) { ${src.slice(callIf.start, callIf.end)} }`, 'empty for..of sig call');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `runSignatureEngine inside for..of [] must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'));
  });
  withFixture((dir) => {
    mutateEnginesHandlerTest(dir, {
      file: 'src/signatureEngines.js',
      fnName: 'runSignatureEngine',
      nestedFn: null,
      ident: 'engine',
      engineId: 'sound-detective',
      replaceIfTestWith: "engine === 'sound-detective-removed'",
      prependStmt: "if (engine === 'sound-detective') { for (const _ in {}) { renderChoiceGrid('Dead', '', [], () => {}); } return true; }"
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Stage render inside for..in {} must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("Signature game #33 ('sound-detective') has no handler in src/signatureEngines.js."));
  });
});

testCase('93. Non-empty literal iterables and unknown iterables preserve handler detection (exit 0)', () => {
  for (const loopCode of [
    "for (const _ of [1]) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } }",
    "for (const _ in { a: 1 }) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } }",
    "const dyn = [1]; for (const _ of dyn) { if (eng === 'bubble-letters') { renderChoiceGrid('OK', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: loopCode
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Non-empty/unknown iterable (${loopCode}) must pass\n${res.stderr}`);
    });
  }
});

testCase('94. Sparse array holes in localization and nested arrays fail (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'i18nGameData.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/i18nGameData.js', src);
    const gcObj = findVarInit(ast, 'GAME_CONTENT');
    const arProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'ar');
    const alphaProp = arProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
    const secondEl = alphaProp.value.elements[1];
    const updated = replaceSpan(src, secondEl.start, secondEl.end, '', 'create sparse hole at ar.alphabet[1]');
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Sparse array hole in ar.alphabet must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("GAME_CONTENT (ar) array 'alphabet[1]' is an empty sparse array slot."), res.stderr);
  });
  withFixture((dir) => {
    const REQUIRED = ['en-US', 'en-GB', 'fr-FR', 'sk-SK', 'cs-CZ', 'de-DE', 'hu-HU', 'ar'];
    const p = path.join(dir, 'src', 'i18nGameData.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/i18nGameData.js', src);
    const gcObj = findVarInit(ast, 'GAME_CONTENT');
    const edits = [];
    for (const lang of REQUIRED) {
      const langProp = gcObj.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === lang);
      const alphaProp = langProp.value.properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'alphabet');
      const wordProp = alphaProp.value.elements[0].properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'word');
      edits.push({
        pos: wordProp.end,
        text: lang === 'ar' ? ", matrix: [['x', , 'z']]" : ", matrix: [['x', 'y', 'z']]"
      });
    }
    edits.sort((a, b) => b.pos - a.pos);
    let updated = src;
    for (const e of edits) updated = updated.slice(0, e.pos) + e.text + updated.slice(e.pos);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Nested sparse array hole must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes("GAME_CONTENT (ar) array 'alphabet[0].matrix[0][1]' is an empty sparse array slot."), res.stderr);
  });
});

testCase('95. Sparse array hole in STORIES[0].pages fails (exit 1)', () => {
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'stories.js');
    const src = fs.readFileSync(p, 'utf8');
    const ast = parseAstStrict('src/stories.js', src);
    const storiesArr = findVarInit(ast, 'STORIES');
    const pagesProp = storiesArr.elements[0].properties.find((pr) => pr.type === 'Property' && getPropKey(pr) === 'pages');
    assert.ok(pagesProp?.value?.elements?.length >= 2);
    const page2 = pagesProp.value.elements[1];
    fs.writeFileSync(p, replaceSpan(src, page2.start, page2.end, '', 'sparse hole at STORIES[0].pages[1]'));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Sparse hole in story.pages must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('page 2 is an empty sparse array slot.'), res.stderr);
  });
});

testCase('96. Missing, non-array, or empty STORIES collection fails (exit 1)', () => {
  for (const [label, replacement] of [
    ['missing STORIES export', 'export const OTHER_STORIES = [];'],
    ['non-array STORIES', 'export const STORIES = null;'],
    ['empty STORIES', 'export const STORIES = [];']
  ]) {
    withFixture((dir) => {
      fs.writeFileSync(path.join(dir, 'src', 'stories.js'), replacement + '\n');
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `${label} must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('STORIES collection in src/stories.js is missing, invalid, or empty.'), res.stderr);
    });
  }
});

testCase('97. Missing, non-array, or empty BEYOND_SCREEN_ACTIVITIES collection fails (exit 1)', () => {
  for (const [label, replacement] of [
    ['missing BEYOND_SCREEN_ACTIVITIES export', 'export const OTHER_ACTIVITIES = [];'],
    ['non-array BEYOND_SCREEN_ACTIVITIES', 'export const BEYOND_SCREEN_ACTIVITIES = null;'],
    ['empty BEYOND_SCREEN_ACTIVITIES', 'export const BEYOND_SCREEN_ACTIVITIES = [];']
  ]) {
    withFixture((dir) => {
      fs.writeFileSync(path.join(dir, 'src', 'beyondScreen.js'), replacement + '\n');
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `${label} must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('BEYOND_SCREEN_ACTIVITIES collection in src/beyondScreen.js is missing, invalid, or empty.'), res.stderr);
    });
  }
});

testCase('98. Shadowed container/render helpers in catch, for..in, and for..of cannot satisfy stage-render check (exit 1)', () => {
  for (const fakeBody of [
    "try { throw {}; } catch (container) { container.innerHTML = 'fake'; }",
    "try { throw {}; } catch ({ container }) { container.innerHTML = 'fake'; }",
    "for (const container of [{}]) { container.innerHTML = 'fake'; }",
    "for (const { renderChoiceGrid } of [{ renderChoiceGrid: () => {} }]) { renderChoiceGrid(); }",
    "for (const [renderPromptBar] of [[() => {}]]) { renderPromptBar(); }",
    "for (const renderChoiceGrid in { a: 1 }) { void renderChoiceGrid; container; }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: `if (eng === 'bubble-letters') { ${fakeBody} return; }`
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Shadowed render (${fakeBody}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
});

testCase('99. Unshadowed stage render inside for..of and try/catch stays valid (exit 0)', () => {
  for (const validBody of [
    "for (const _item of [1]) { renderChoiceGrid('OK', '', [], () => {}); }",
    "try { renderPromptBar('OK', '🫧'); } catch (_err) {}"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: `if (eng === 'bubble-letters') { ${validBody} return; }`
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Valid render (${validBody}) must pass\n${res.stderr}`);
    });
  }
});

testCase('100. Fixture created without copyAudioDir: true is fully isolated from repository audio files', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(REPO, 'src', 'audioManifest.json'), 'utf8'));
  const sampleRel = Object.values(manifest).find((v) => String(v).startsWith('/audio/en/'));
  assert.ok(sampleRel, 'Expected a sample /audio/en/ file');
  const cleanRel = sampleRel.replace(/^\//, '');
  const repoFile = path.join(REPO, 'public', cleanRel);
  const beforeHash = crypto.createHash('sha256').update(fs.readFileSync(repoFile)).digest('hex');

  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const fixtureFile = path.join(dir, 'public', cleanRel);
    fs.writeFileSync(fixtureFile, 'MUTATED_FIXTURE_ONLY_BYTES');
    const fixtureHash = crypto.createHash('sha256').update(fs.readFileSync(fixtureFile)).digest('hex');
    assert.notEqual(fixtureHash, beforeHash, 'Fixture copy mutation should succeed locally');
    const afterRepoHash = crypto.createHash('sha256').update(fs.readFileSync(repoFile)).digest('hex');
    assert.equal(afterRepoHash, beforeHash, 'Repository audio file MUST remain byte-for-byte unchanged');
  });
});

testCase('101. Unreferenced external symlink inside public/audio/ fails without traversing external files (exit 1)', () => {
  const outsideDir = fs.mkdtempSync(path.join(TMP_BASE, 'montisprout-ext-unref-'));
  try {
    fs.writeFileSync(path.join(outsideDir, 'external_secret.mp3'), 'dummy');
    withFixture((dir) => {
      assertCopiedAudioDir(dir);
      fs.symlinkSync(outsideDir, path.join(dir, 'public', 'audio', 'external_unref_link'), 'dir');
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Unreferenced external symlink must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('Unreferenced symlink in public/audio/ escapes public/audio/'), res.stderr);
      assert.ok(!res.stderr.includes('external_secret.mp3'), 'External symlink must not be traversed');
    });
  } finally {
    safeRemoveFixture(outsideDir);
  }
});

testCase('102. Referenced intermediate symlinked subdirectory passes and is not flagged as unreferenced (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'ar'), path.join(dir, 'public', 'audio', 'ar_alias'), 'dir');
    const p = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(p, 'utf8'));
    manifest['ar::via_subdir_symlink'] = `/audio/ar_alias/${orphanAr.name}`;
    fs.writeFileSync(p, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Referenced intermediate subdir symlink must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(!res.stderr.includes('unreferenced symlink(s)'), `Referenced ar_alias must not warn:\n${res.stderr}`);
  });
});

testCase('103. Unreferenced broken symlink and circular symlink loop inside public/audio/ fail cleanly (exit 1)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'en', 'missing_target_unref.mp3'), path.join(dir, 'public', 'audio', 'en', 'broken_unref.mp3'));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Unreferenced broken symlink must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('Unreferenced symlink in public/audio/ is broken or circular'), res.stderr);
  });
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const a = path.join(dir, 'public', 'audio', 'en', 'loop_a.mp3');
    const b = path.join(dir, 'public', 'audio', 'en', 'loop_b.mp3');
    fs.symlinkSync(b, a);
    fs.symlinkSync(a, b);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Circular symlink loop must fail cleanly\n${res.stderr}`);
    assert.ok(res.stderr.includes('Unreferenced symlink in public/audio/ is broken or circular'), res.stderr);
  });
});

testCase('104. Valid internal public/audio/ symlink passes with warning; regular file at public/audio/ fails', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const audioPath = path.join(dir, 'public', 'audio');
    const audioReal = path.join(dir, 'public', 'audio_real');
    fs.renameSync(audioPath, audioReal);
    fs.symlinkSync(audioReal, audioPath, 'dir');
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Valid internal public/audio/ symlink must pass\n${res.stderr}`);
    assert.ok(res.stderr.includes('public/audio/ is a symbolic link resolving inside public/.'), res.stderr);
  });
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const audioPath = path.join(dir, 'public', 'audio');
    fs.rmSync(audioPath, { recursive: true, force: true });
    fs.writeFileSync(audioPath, 'not a directory');
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Regular file at public/audio/ must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('public/audio/ does not resolve to a directory.'), res.stderr);
  });
});

// ===========================================================================
// 105-114: Second-review remediation regressions (Findings S1-S5)
// ===========================================================================
testCase('105. LogicalExpression-gated runSignatureEngine() rejects excluded, unrelated, and falsy-path guards (exit 1)', () => {
  for (const [label, wrap] of [
    ['eng === id || (level > 1 && sig)', (s) => `eng === 'bubble-letters' || (level > 1 && (${s}))`],
    ['(level > 999) && sig', (s) => `(level > 999) && (${s})`],
    ['eng !== id && sig', (s) => `eng !== 'sound-detective' && (${s})`],
    ['game.signature || sig', (s) => `game.signature || (${s})`],
    ['game.signature ?? sig', (s) => `game.signature ?? (${s})`]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.test.start, callIf.test.end, wrap(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('106. Valid LogicalExpression/ConditionalExpression signature dispatches pass while nested ambiguous ones fail', () => {
  for (const [label, wrap] of [
    ['game.signature && sig', (s) => `game.signature && (${s})`],
    ['Boolean(game.signature) && sig', (s) => `Boolean(game.signature) && (${s})`],
    ['(false || game.signature) && sig', (s) => `(false || game.signature) && (${s})`],
    ['(true && game.signature) && sig', (s) => `(true && game.signature) && (${s})`],
    ['game.signature && ((true ? false : true) || sig)', (s) => `game.signature && ((true ? false : true) || (${s}))`],
    ['game.signature && (true ? sig : null)', (s) => `game.signature && (true ? (${s}) : null)`]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.test.start, callIf.test.end, wrap(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Expected pass for ${label}\n${res.stderr}`);
    });
  }
  for (const [label, wrap] of [
    ['(game.signature && level > 1) && sig', (s) => `(game.signature && level > 1) && (${s})`],
    ['game.signature && (level > 1 && sig)', (s) => `game.signature && (level > 1 && (${s}))`],
    ['game.signature && (level > 1 ? sig : null)', (s) => `game.signature && (level > 1 ? (${s}) : null)`],
    ['(true ? level > 1 : game.signature) && sig', (s) => `(true ? level > 1 : game.signature) && (${s})`]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.test.start, callIf.test.end, wrap(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for nested ambiguous ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('107. Shadowed Boolean (root, param, block, catch, outer mountGame) rejects Boolean(game.signature) (exit 1)', () => {
  for (const [label, mutate] of [
    [
      'root const Boolean',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `const Boolean = () => false;\n    if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
      }
    ],
    [
      'renderRound(Boolean) param',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        const paramsStart = src.indexOf('(', fn.start);
        let out = replaceSpan(src, callIf.start, callIf.end, `if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
        out = out.slice(0, paramsStart + 1) + 'Boolean' + out.slice(paramsStart + 1);
        return out;
      }
    ],
    [
      'block-scoped const Boolean',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `{ const Boolean = () => false; if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} } }`, lbl);
      }
    ],
    [
      'catch (Boolean)',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `try { throw () => false; } catch (Boolean) { if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} } }`, lbl);
      }
    ],
    [
      'outer mountGame const Boolean',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        const ast = parseAstStrict('src/engines.js', src);
        const mountFn = findTopLevelFn(ast, 'mountGame');
        let out = replaceSpan(src, callIf.start, callIf.end, `if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
        out = out.slice(0, mountFn.body.start + 1) + '\n  const Boolean = () => false;\n' + out.slice(mountFn.body.start + 1);
        return out;
      }
    ]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, { transform: (src, fn) => mutate(src, fn, label) });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Shadowed Boolean (${label}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
  // Positive control: unshadowed global Boolean(game.signature) remains valid.
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`, 'global Boolean');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unshadowed global Boolean(game.signature) must pass\n${res.stderr}`);
  });
});

testCase('108. Shadowed or reassigned game rejects game.signature guard while unshadowed game.signature passes', () => {
  for (const [label, mutate] of [
    [
      'root const game',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `const game = { signature: false };\n    if (game.signature) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
      }
    ],
    [
      'renderRound(game) param',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        const paramsStart = src.indexOf('(', fn.start);
        let out = replaceSpan(src, callIf.start, callIf.end, `if (game.signature) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
        out = out.slice(0, paramsStart + 1) + 'game' + out.slice(paramsStart + 1);
        return out;
      }
    ],
    [
      'block-scoped const game',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `{ const game = { signature: false }; if (game.signature) { ${src.slice(callIf.start, callIf.end)} } }`, lbl);
      }
    ],
    [
      'catch (game)',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `try { throw { signature: false }; } catch (game) { if (game.signature) { ${src.slice(callIf.start, callIf.end)} } }`, lbl);
      }
    ],
    [
      'reassigned game before if',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `game = { signature: false };\n    if (game.signature) { ${src.slice(callIf.start, callIf.end)} }`, lbl);
      }
    ],
    [
      'inline (game = fake) && game.signature',
      (src, fn, lbl) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        const cs = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(src, callIf.test.start, callIf.test.end, `(game = { signature: false }) && game.signature && (${cs})`, lbl);
      }
    ]
  ]) {
    withFixture((dir) => {
      mutateDispatchFn(dir, { transform: (src, fn) => mutate(src, fn, label) });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Shadowed/reassigned game (${label}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find((s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine'));
        return replaceSpan(src, callIf.start, callIf.end, `if (game.signature) { ${src.slice(callIf.start, callIf.end)} }`, 'unshadowed game.signature');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Unshadowed game.signature must pass\n${res.stderr}`);
  });
});

testCase('109. Parenthesized helpers destructuring passes in runSignatureEngine() while wrong source or rename fails', () => {
  for (const initExpr of ['(helpers)', '((helpers))']) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      const updated = src.replace('} = helpers;', `} = ${initExpr};`);
      assert.notEqual(updated, src);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `= ${initExpr}; must pass\n${res.stderr}`);
    });
  }
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'signatureEngines.js');
    const src = fs.readFileSync(p, 'utf8');
    const updated = src.replace('} = helpers;', '} = (fakeHelpers);');
    assert.notEqual(updated, src);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `= (fakeHelpers); must fail\n${res.stderr}`);
  });
  withFixture((dir) => {
    const p = path.join(dir, 'src', 'signatureEngines.js');
    const src = fs.readFileSync(p, 'utf8');
    const updated = src.replace('renderChoiceGrid,', 'other: renderChoiceGrid,');
    assert.notEqual(updated, src);
    fs.writeFileSync(p, updated);
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, 'Renamed renderChoiceGrid destructuring must fail');
  });
});

testCase('110. Empty conditional and sparse for..in iterables fail while for..of [,], for..in [undefined], and unknown ternaries pass', () => {
  for (const deadLoop of [
    "for (const x of (true ? [] : [1])) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }",
    "for (const x in [,]) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }",
    "for (const x in [, ,]) { if (eng === 'bubble-letters') { renderChoiceGrid('Dead', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: deadLoop
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Empty iterable loop (${deadLoop}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
    });
  }
  for (const liveLoop of [
    "for (const x of [,]) { if (eng === 'bubble-letters') { renderChoiceGrid('Live', '', [], () => {}); return; } }",
    "for (const x in [undefined]) { if (eng === 'bubble-letters') { renderChoiceGrid('Live', '', [], () => {}); return; } }",
    "for (const x of (level > 0 ? [] : [1])) { if (eng === 'bubble-letters') { renderChoiceGrid('Live', '', [], () => {}); return; } }"
  ]) {
    withFixture((dir) => {
      mutateEnginesHandlerTest(dir, {
        engineId: 'bubble-letters',
        replaceIfTestWith: "eng === 'bubble-letters-removed'",
        prependStmt: liveLoop
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Reachable iterable loop (${liveLoop}) must pass\n${res.stderr}`);
    });
  }
});

testCase('111. Side effects inside conditional/sequence empty iterables are preserved', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out =
          src.slice(0, ifNode.start) +
          "for (const _x of (true ? (eng = 'other', []) : [1])) {}\n    " +
          src.slice(ifNode.start);
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Side effect in empty iterable RHS must invalidate subsequent eng\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."));
  });
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        const cs = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(
          src,
          callIf.start,
          callIf.end,
          `for (const _x of (true ? ((${cs}), []) : [])) {}`,
          'sig call inside empty iterable RHS'
        );
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `runSignatureEngine executed inside empty iterable RHS must pass\n${res.stderr}`);
  });
});

testCase('112. Multi-hop directory symlink chain (alias2 -> alias1 -> ar) credits canonical file with no false unreferenced warning (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    const arDir = path.join(dir, 'public', 'audio', 'ar');
    fs.symlinkSync(arDir, path.join(dir, 'public', 'audio', 'alias1'), 'dir');
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'alias1'), path.join(dir, 'public', 'audio', 'alias2'), 'dir');
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['ar::multi_hop_dir'] = `/audio/alias2/${orphanAr.name}`;
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Multi-hop dir symlink chain must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(!res.stderr.includes('unreferenced symlink(s)'), `Intermediate alias1 must not warn:\n${res.stderr}`);
  });
});

testCase('113. Multi-hop file symlink chain (link2 -> link1 -> orphan.mp3) credits canonical file with no false unreferenced warning (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    const l1 = path.join(dir, 'public', 'audio', 'en', 'link1.mp3');
    const l2 = path.join(dir, 'public', 'audio', 'en', 'link2.mp3');
    fs.symlinkSync(orphanAr.full, l1);
    fs.symlinkSync(l1, l2);
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::multi_hop_file'] = '/audio/en/link2.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Multi-hop file symlink chain must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(!res.stderr.includes('unreferenced symlink(s)'), `Intermediate link1.mp3 must not warn:\n${res.stderr}`);
  });
});

testCase('114. Unreferenced sibling symlink still warns while multi-hop chain ending outside public/audio/ fails', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    const l1 = path.join(dir, 'public', 'audio', 'en', 'chain_ok1.mp3');
    const l2 = path.join(dir, 'public', 'audio', 'en', 'chain_ok2.mp3');
    const unused = path.join(dir, 'public', 'audio', 'en', 'truly_unused.mp3');
    fs.symlinkSync(orphanAr.full, l1);
    fs.symlinkSync(l1, l2);
    fs.symlinkSync(orphanAr.full, unused);
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::chain_ok'] = '/audio/en/chain_ok2.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, res.stderr);
    assert.ok(res.stderr.includes('unreferenced symlink(s) in public/audio/: [audio/en/truly_unused.mp3]'), res.stderr);
  });
  const outsideDir = fs.mkdtempSync(path.join(TMP_BASE, 'montisprout-chain-ext-'));
  try {
    const extFile = path.join(outsideDir, 'outside.mp3');
    fs.writeFileSync(extFile, 'dummy');
    withFixture((dir) => {
      assertCopiedAudioDir(dir);
      const l1 = path.join(dir, 'public', 'audio', 'en', 'ext_hop1.mp3');
      const l2 = path.join(dir, 'public', 'audio', 'en', 'ext_hop2.mp3');
      fs.symlinkSync(extFile, l1);
      fs.symlinkSync(l1, l2);
      const mp = path.join(dir, 'src', 'audioManifest.json');
      const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
      manifest['en::ext_chain'] = '/audio/en/ext_hop2.mp3';
      fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Multi-hop external chain must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('escapes public/audio/ via symlink'), res.stderr);
    });
  } finally {
    safeRemoveFixture(outsideDir);
  }
});

// ===========================================================================
// 115-126: Final independent review remediation regressions (Findings F1-F4)
// ===========================================================================
testCase('115. F1: Left-to-right sibling mutations reject signature dispatch (sequence, void, call args, declarators) (exit 1)', () => {
  const cases = [
    ['sequence game', (cs) => `(game = { signature: false }), (game.signature && (${cs}));`],
    ['sequence Boolean', (cs) => `(Boolean = () => false), (Boolean(game.signature) && (${cs}));`],
    ['void sequence game', (cs) => `void ((game = { signature: false }), (game.signature && (${cs})));`],
    ['void sequence Boolean', (cs) => `void ((Boolean = () => false), (Boolean(game.signature) && (${cs})));`],
    ['earlier CallExpression arg', (cs) => `Array((game = { signature: false }), game.signature && (${cs}));`],
    ['multi-declarator VariableDeclaration', (cs) => `const _a = (game = { signature: false }), _b = (game.signature && (${cs}));`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf, `Missing runSignatureEngine if for ${label}`);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('116. F1: SequenceExpression eng mutation before render condition does not credit bubble-letters (exit 1)', () => {
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(
          src,
          ifNode.start,
          ifNode.end,
          "(eng = 'other'), (eng === 'bubble-letters' ? renderChoiceGrid('Bad', '', [], () => {}) : null);",
          'sequence eng mutation'
        );
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Expected failure for sequence eng mutation\n${res.stderr}`);
    assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."), res.stderr);
  });
});

testCase('117. F1: Evaluation-order positive semantics preserve valid signature dispatches and branch isolation (exit 0)', () => {
  const cases = [
    ['game.signature before later mutation', (cs) => `if ((game.signature && (game = { signature: false }, true)) && (${cs})) { return; }`],
    ['later CallExpression arg mutation', (cs) => `Array(game.signature && (${cs}), (game = { signature: false }));`],
    ['dead if(false) mutation before else-if signature guard', (cs) => `if (false) { game = { signature: false }; } else if (game.signature) { if (${cs}) return; }`],
    ['unrelated variable mutation in sequence', (cs) => `let _u = 0; (_u = 1), (game.signature && (${cs}));`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf, `Missing runSignatureEngine if for ${label}`);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Expected pass for ${label}\n${res.stderr}`);
    });
  }
  // Verify a live runtime mutation of `eng` inside `if` does NOT leak into its sibling `else` branch.
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
        const ifNode = findEngineCheckIf(fn, 'eng', 'bedtime-owl');
        assert.ok(engDecl && ifNode);
        let out = replaceSpan(
          src,
          ifNode.start,
          ifNode.end,
          "if (level > 1) { eng = 'other'; } else { if (eng === 'bedtime-owl') { renderChoiceGrid('OK', '', [], () => {}); return; } }",
          'live if branch mutation does not leak into else'
        );
        out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
        return out;
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Live if-branch eng mutation must not leak into else\n${res.stderr}`);
  });
});

testCase('118. F2: Imported Boolean aliases (named, default, namespace) reject Boolean(game.signature) (exit 1)', () => {
  const imports = [
    ['named alias', "import { GAMES as Boolean } from './games.js';\n"],
    ['default import', "import Boolean from './boolean-helper.js';\n"],
    ['namespace import', "import * as Boolean from './boolean-helper.js';\n"]
  ];
  for (const [label, importLine] of imports) {
    withFixture((dir) => {
      fs.writeFileSync(path.join(dir, 'src', 'boolean-helper.js'), 'export default () => false;\nexport const flag = false;\n');
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const wrapped = replaceSpan(
            src,
            callIf.start,
            callIf.end,
            `if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`,
            label
          );
          return importLine + wrapped;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Imported Boolean (${label}) must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('119. F2: mountGame() body reassignments of game or Boolean invalidate signature guard (exit 1)', () => {
  const cases = [
    ['mountGame game reassignment', '\n  game = { signature: false };\n', 'game.signature'],
    ['mountGame Boolean reassignment', '\n  Boolean = () => false;\n', 'Boolean(game.signature)'],
    ['mountGame conditional game reassignment', '\n  if (level > 1) { game = { signature: false }; }\n', 'game.signature']
  ];
  for (const [label, injection, guardExpr] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          const ast = parseAstStrict('src/engines.js', src);
          const mountFn = findTopLevelFn(ast, 'mountGame');
          assert.ok(callIf && mountFn);
          let out = replaceSpan(
            src,
            callIf.start,
            callIf.end,
            `if (${guardExpr}) { ${src.slice(callIf.start, callIf.end)} }`,
            label
          );
          out = out.slice(0, mountFn.body.start + 1) + injection + out.slice(mountFn.body.start + 1);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `${label} must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('120. F2: Nested function, dead branch, and block-scoped shadows in mountGame() do not leak (exit 0)', () => {
  const injections = [
    ['nested function mutation', '\n  function _unrelated() { game = { signature: false }; Boolean = () => false; }\n  void _unrelated;\n'],
    ['dead if(false) mutation', '\n  if (false) { game = { signature: false }; Boolean = () => false; }\n'],
    ['block-scoped let shadows', '\n  { let game = {}; game = { signature: false }; let Boolean = () => true; Boolean = () => false; void game; void Boolean; }\n']
  ];
  for (const [label, injection] of injections) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          const ast = parseAstStrict('src/engines.js', src);
          const mountFn = findTopLevelFn(ast, 'mountGame');
          assert.ok(callIf && mountFn);
          let out = replaceSpan(
            src,
            callIf.start,
            callIf.end,
            `if (Boolean(game.signature)) { ${src.slice(callIf.start, callIf.end)} }`,
            label
          );
          out = out.slice(0, mountFn.body.start + 1) + injection + out.slice(mountFn.body.start + 1);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `${label} must pass\n${res.stderr}`);
    });
  }
});

testCase('121. F3: Missing, fake, or shadowed helpers binding in runSignatureEngine() fails (exit 1)', () => {
  const mutations = [
    ['missing renderChoiceGrid', (s) => s.replace('renderChoiceGrid,', ''), "missing a valid binding for required helper 'renderChoiceGrid'"],
    ['missing renderPromptBar', (s) => s.replace('renderPromptBar,', ''), "missing a valid binding for required helper 'renderPromptBar'"],
    ['fake renderChoiceGrid declaration', (s) => s.replace('renderChoiceGrid,', '').replace('} = helpers;', '} = helpers;\n  const renderChoiceGrid = () => {};'), "missing a valid binding for required helper 'renderChoiceGrid'"],
    ['reassigned helpers param', (s) => s.replace('} = helpers;', '} = (helpers = {}, helpers);'), "missing a valid binding for required helper 'renderChoiceGrid'"],
    ['renamed helpers param', (s) => s.replace(', helpers }) {', ', helpers: _h }) {'), "missing a valid binding for required helper 'renderChoiceGrid'"]
  ];
  for (const [label, transform, expectedMsg] of mutations) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      const updated = transform(src);
      assert.notEqual(updated, src, `Mutation '${label}' did not modify signatureEngines.js`);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `${label} must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes(expectedMsg), `Expected '${expectedMsg}' for ${label}:\n${res.stderr}`);
    });
  }
});

testCase('122. F3: Valid direct and multiply-parenthesized helpers destructuring pass (exit 0)', () => {
  for (const initExpr of ['helpers', '(helpers)', '((helpers))', '(((helpers)))']) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      if (initExpr !== 'helpers') {
        const updated = src.replace('} = helpers;', `} = ${initExpr};`);
        assert.notEqual(updated, src);
        fs.writeFileSync(p, updated);
      }
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `= ${initExpr}; must pass\n${res.stderr}`);
    });
  }
});

testCase('123. F4: 18-hop internal file symlink chain credits canonical file with zero false warnings (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    let prev = orphanAr.full;
    for (let i = 1; i <= 18; i++) {
      const next = path.join(dir, 'public', 'audio', 'en', `fhop_${i}.mp3`);
      fs.symlinkSync(prev, next);
      prev = next;
    }
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::hop18_file'] = '/audio/en/fhop_18.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `18-hop file symlink chain must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(!res.stderr.includes('unreferenced symlink(s)'), `No hop in 18-hop file chain should warn:\n${res.stderr}`);
  });
});

testCase('124. F4: 18-hop internal directory symlink chain credits canonical file with zero false warnings (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    let prev = path.join(dir, 'public', 'audio', 'ar');
    for (let i = 1; i <= 18; i++) {
      const next = path.join(dir, 'public', 'audio', `dhop_${i}`);
      fs.symlinkSync(prev, next, 'dir');
      prev = next;
    }
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['ar::hop18_dir'] = `/audio/dhop_18/${orphanAr.name}`;
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `18-hop dir symlink chain must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(!res.stderr.includes('unreferenced symlink(s)'), `No hop in 18-hop dir chain should warn:\n${res.stderr}`);
  });
});

testCase('125. F4: Target via intermediate symlinked directory is credited while truly unreferenced symlink still warns (exit 0)', () => {
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    const orphanAr = findUnreferencedArFile(dir);
    assert.ok(orphanAr);
    fs.symlinkSync(path.join(dir, 'public', 'audio', 'ar'), path.join(dir, 'public', 'audio', 'alias_ar'), 'dir');
    fs.symlinkSync(`../alias_ar/${orphanAr.name}`, path.join(dir, 'public', 'audio', 'en', 'via_alias.mp3'));
    fs.symlinkSync(orphanAr.full, path.join(dir, 'public', 'audio', 'en', 'still_unused.mp3'));
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::via_alias'] = '/audio/en/via_alias.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Intermediate symlink dir target must pass\n${res.stderr}`);
    assert.equal(parseOrphanFileCount(res.stderr).count, BASELINE_ORPHANS.count - 1);
    assert.ok(
      res.stderr.includes('unreferenced symlink(s) in public/audio/: [audio/en/still_unused.mp3]'),
      `Only still_unused.mp3 should warn (not alias_ar):\n${res.stderr}`
    );
  });
});

testCase('126. F4: Long external, broken mid-chain, and circular symlink chains fail cleanly without escaping (exit 1)', () => {
  const outsideDir = fs.mkdtempSync(path.join(TMP_BASE, 'montisprout-f4-ext-'));
  try {
    const extFile = path.join(outsideDir, 'outside.mp3');
    fs.writeFileSync(extFile, 'dummy');
    withFixture((dir) => {
      assertCopiedAudioDir(dir);
      let prev = extFile;
      for (let i = 1; i <= 18; i++) {
        const next = path.join(dir, 'public', 'audio', 'en', `ext18_${i}.mp3`);
        fs.symlinkSync(prev, next);
        prev = next;
      }
      const mp = path.join(dir, 'src', 'audioManifest.json');
      const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
      manifest['en::ext18'] = '/audio/en/ext18_18.mp3';
      fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `18-hop external chain must fail\n${res.stderr}`);
      assert.ok(res.stderr.includes('escapes public/audio/ via symlink'), res.stderr);
    });
  } finally {
    safeRemoveFixture(outsideDir);
  }
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    fs.symlinkSync('/nonexistent/target.mp3', path.join(dir, 'public', 'audio', 'en', 'brk1.mp3'));
    fs.symlinkSync('./brk1.mp3', path.join(dir, 'public', 'audio', 'en', 'brk2.mp3'));
    fs.symlinkSync('./brk2.mp3', path.join(dir, 'public', 'audio', 'en', 'brk3.mp3'));
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::brk_chain'] = '/audio/en/brk3.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Broken mid-chain symlink must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('broken symlink or unreadable file'), res.stderr);
  });
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    fs.symlinkSync('./cyc_b.mp3', path.join(dir, 'public', 'audio', 'en', 'cyc_a.mp3'));
    fs.symlinkSync('./cyc_a.mp3', path.join(dir, 'public', 'audio', 'en', 'cyc_b.mp3'));
    const mp = path.join(dir, 'src', 'audioManifest.json');
    const manifest = JSON.parse(fs.readFileSync(mp, 'utf8'));
    manifest['en::cyc_chain'] = '/audio/en/cyc_a.mp3';
    fs.writeFileSync(mp, JSON.stringify(manifest, null, 2));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Circular referenced symlink chain must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('broken symlink or unreadable file'), res.stderr);
  });
  withFixture((dir) => {
    assertCopiedAudioDir(dir);
    fs.symlinkSync('./ucyc_b.mp3', path.join(dir, 'public', 'audio', 'en', 'ucyc_a.mp3'));
    fs.symlinkSync('./ucyc_a.mp3', path.join(dir, 'public', 'audio', 'en', 'ucyc_b.mp3'));
    const res = runAuditCli(dir);
    assert.equal(res.status, 1, `Circular unreferenced symlink chain must fail\n${res.stderr}`);
    assert.ok(res.stderr.includes('broken or circular'), res.stderr);
  });
});

// ===========================================================================
// 127-135: Final review remediation regressions (Findings R1 and R2)
// ===========================================================================
testCase('127. R1: Valid game.signature &&= runSignatureEngine(...) dispatch passes (exit 0)', () => {
  // JS semantics: `&&=` evaluates its RHS only when `game.signature` is truthy,
  // matching the approved `game.signature && runSignatureEngine(...)` guard.
  withFixture((dir) => {
    mutateDispatchFn(dir, {
      transform: (src, fn) => {
        const callIf = fn.body.body.find(
          (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
        );
        assert.ok(callIf);
        const cs = src.slice(callIf.test.start, callIf.test.end);
        return replaceSpan(src, callIf.start, callIf.end, `game.signature &&= (${cs});`, 'valid game.signature &&=');
      }
    });
    const res = runAuditCli(dir);
    assert.equal(res.status, 0, `Expected pass for game.signature &&=\n${res.stderr}`);
  });
});

testCase('128. R1: Arbitrary, object, falsy-path, and nullish logical assignments reject signature dispatch (exit 1)', () => {
  // JS semantics: arbitrary `&&=` depends on an unproven runtime value; `||=` runs only when LHS
  // is falsy; `??=` runs only when LHS is nullish; bare `game` is not `game.signature`.
  const cases = [
    ['unknown runtime &&=', (cs) => `let _x = level; _x &&= (${cs});`],
    ['unknown runtime ||=', (cs) => `let _x = level; _x ||= (${cs});`],
    ['unknown runtime ??=', (cs) => `let _x = level; _x ??= (${cs});`],
    ['bare game &&=', (cs) => `game &&= (${cs});`],
    ['game.signature ||=', (cs) => `game.signature ||= (${cs});`],
    ['game.signature ??=', (cs) => `game.signature ??= (${cs});`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf, `Missing runSignatureEngine if for ${label}`);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('129. R1: Statically false &&= RHS is not credited as an executable signature dispatch (exit 1)', () => {
  // JS semantics: when `_x` is `false` or `0`, `_x &&= rhs` short-circuits and never evaluates `rhs`.
  // The audit must not credit the call inside the unreachable RHS as a valid dispatch.
  const cases = [
    ['false &&=', (cs) => `let _x = false; _x &&= (${cs});`],
    ['0 &&=', (cs) => `let _x = 0; _x &&= (${cs});`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure (no executable dispatch) for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('130. R1: Conditional engine dispatch inside &&=, ||=, ??= RHS respects LHS-to-RHS mutation propagation (exit 1)', () => {
  // JS semantics: in `_o[expr] OP= rhs`, computed property `expr` evaluates before `rhs`.
  // Mutating `eng` in the computed LHS invalidates the `eng === 'bubble-letters'` handler in the RHS.
  for (const op of ['&&=', '||=', '??=']) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const engDecl = fn.body.body.find((s) => s.type === 'VariableDeclaration' && s.declarations?.[0]?.id?.name === 'eng');
          const ifNode = findEngineCheckIf(fn, 'eng', 'bubble-letters');
          assert.ok(engDecl && ifNode);
          let out = replaceSpan(
            src,
            ifNode.start,
            ifNode.end,
            `const _o = {}; _o[(eng = 'other')] ${op} (eng === 'bubble-letters' ? renderChoiceGrid('Bad', '', [], () => {}) : null);`,
            `conditional eng inside ${op}`
          );
          out = out.slice(0, engDecl.start) + out.slice(engDecl.start, engDecl.end).replace(/^const\b/, 'let') + out.slice(engDecl.end);
          return out;
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for conditional eng inside ${op}\n${res.stderr}`);
      assert.ok(res.stderr.includes("Standard game #1 ('bubble-letters') has no handler in src/engines.js."), res.stderr);
    });
  }
});

testCase('131. R1: Mutation of game before logical assignment invalidates game.signature &&= guard (exit 1)', () => {
  // JS semantics: reassigning `game` before `game.signature &&= ...` changes which object is checked.
  const cases = [
    ['sequence before &&=', (cs) => `(game = { signature: false }), (game.signature &&= (${cs}));`],
    ['statement before &&=', (cs) => `game = { signature: false };\n    game.signature &&= (${cs});`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes('src/engines.js does not dispatch to runSignatureEngine().'), res.stderr);
    });
  }
});

testCase('132. R1: Mutation of game after logical assignment does not retroactively invalidate game.signature &&= (exit 0)', () => {
  // JS semantics: `game.signature` is read and its RHS runs before the subsequent `game = ...` executes.
  const cases = [
    ['sequence after &&=', (cs) => `(game.signature &&= (${cs})), (game = { signature: false });`],
    ['statement after &&=', (cs) => `game.signature &&= (${cs});\n    game = { signature: false };`]
  ];
  for (const [label, buildStmt] of cases) {
    withFixture((dir) => {
      mutateDispatchFn(dir, {
        transform: (src, fn) => {
          const callIf = fn.body.body.find(
            (s) => s.type === 'IfStatement' && findCallExprByName({ body: s.test }, 'runSignatureEngine')
          );
          assert.ok(callIf);
          const cs = src.slice(callIf.test.start, callIf.test.end);
          return replaceSpan(src, callIf.start, callIf.end, buildStmt(cs), label);
        }
      });
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Expected pass for ${label}\n${res.stderr}`);
    });
  }
});

testCase('133. R2: Root helper reassignments in runSignatureEngine() fail (const, let, renderPromptBar, expr, conditional) (exit 1)', () => {
  const cases = [
    [
      'const destructuring + renderChoiceGrid reassignment',
      (s) => s.replace('} = helpers;', '} = helpers;\n  renderChoiceGrid = () => {};'),
      "missing a valid binding for required helper 'renderChoiceGrid'"
    ],
    [
      'let destructuring + renderChoiceGrid reassignment',
      (s) => s.replace('const { renderChoiceGrid,', 'let { renderChoiceGrid,').replace('} = helpers;', '} = helpers;\n  renderChoiceGrid = () => {};'),
      "missing a valid binding for required helper 'renderChoiceGrid'"
    ],
    [
      'let destructuring + renderPromptBar reassignment',
      (s) => s.replace('const { renderChoiceGrid,', 'let { renderChoiceGrid,').replace('} = helpers;', '} = helpers;\n  renderPromptBar = () => {};'),
      "missing a valid binding for required helper 'renderPromptBar'"
    ],
    [
      'later root expression reassignment of renderChoiceGrid',
      (s) => s.replace('} = helpers;', '} = helpers;\n  const _bad = (renderChoiceGrid = 1);'),
      "missing a valid binding for required helper 'renderChoiceGrid'"
    ],
    [
      'conditional root reassignment of renderChoiceGrid',
      (s) => s.replace('} = helpers;', '} = helpers;\n  if (level > 1) { renderChoiceGrid = () => {}; }'),
      "missing a valid binding for required helper 'renderChoiceGrid'"
    ]
  ];
  for (const [label, transform, expectedMsg] of cases) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      const updated = transform(src);
      assert.notEqual(updated, src, `Mutation '${label}' did not modify signatureEngines.js`);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 1, `Expected failure for ${label}\n${res.stderr}`);
      assert.ok(res.stderr.includes(expectedMsg), `Expected '${expectedMsg}' for ${label}:\n${res.stderr}`);
    });
  }
});

testCase('134. R2: Shadowed helper reassignments in nested function, block, or catch do not falsely fail (exit 0)', () => {
  const injections = [
    ['nested function local shadow', '\n  function _local() { let renderChoiceGrid = () => {}; renderChoiceGrid = () => {}; void renderChoiceGrid; }\n  void _local;'],
    ['nested block lexical shadow', '\n  { let renderChoiceGrid = () => {}; renderChoiceGrid = () => {}; void renderChoiceGrid; }'],
    ['catch parameter shadow', '\n  try { throw 1; } catch (renderPromptBar) { renderPromptBar = () => {}; void renderPromptBar; }']
  ];
  for (const [label, snippet] of injections) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      const updated = src.replace('} = helpers;', `} = helpers;${snippet}`);
      assert.notEqual(updated, src, `Mutation '${label}' did not modify signatureEngines.js`);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Expected pass for ${label}\n${res.stderr}`);
    });
  }
});

testCase('135. R2: Valid unchanged const and let helpers destructuring setups continue to pass (exit 0)', () => {
  for (const [label, transform] of [
    ['unchanged baseline', (s) => s],
    ['let destructuring with (helpers)', (s) => s.replace('const { renderChoiceGrid,', 'let { renderChoiceGrid,').replace('} = helpers;', '} = (helpers);')]
  ]) {
    withFixture((dir) => {
      const p = path.join(dir, 'src', 'signatureEngines.js');
      const src = fs.readFileSync(p, 'utf8');
      const updated = transform(src);
      if (label !== 'unchanged baseline') assert.notEqual(updated, src);
      fs.writeFileSync(p, updated);
      const res = runAuditCli(dir);
      assert.equal(res.status, 0, `Expected pass for ${label}\n${res.stderr}`);
    });
  }
});

// ===========================================================================
// Independent runner (one failure never hides remaining results)
// ===========================================================================
let passed = 0;
let failed = 0;
let skipped = 0;
const failureDetails = [];

for (const t of tests) {
  if (t.skip) {
    skipped++;
    console.log(`SKIP: ${t.name}`);
    continue;
  }
  try {
    t.fn();
    passed++;
    console.log(`PASS: ${t.name}`);
  } catch (err) {
    failed++;
    failureDetails.push({ name: t.name, message: err?.message || String(err) });
    console.error(`FAIL: ${t.name}\n  -> ${err?.message || String(err)}`);
  }
}

console.log('\n========================================');
console.log(`Integrity Test Summary: Total=${tests.length} Passed=${passed} Failed=${failed} Skipped=${skipped}`);
console.log('========================================');
if (failureDetails.length > 0) {
  console.error('\nFailed tests:');
  for (const f of failureDetails) {
    console.error(`- ${f.name}: ${f.message}`);
  }
  process.exit(1);
}
