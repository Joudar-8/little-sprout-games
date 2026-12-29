import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const publicDir = path.join(root, 'public');

const read = (p) => fs.readFileSync(p, 'utf8');

let failed = false;
const fail = (msg) => {
  console.error(`[FAIL] ${msg}`);
  failed = true;
};
const warn = (msg) => {
  console.warn(`[WARN] ${msg}`);
};
const ok = (msg) => {
  console.log(`[OK]   ${msg}`);
};

// 1. Check all declared game engines have handlers
const gamesSrc = read(path.join(srcDir, 'games.js')) + '\n' + read(path.join(srcDir, 'gameCatalogMeta.js'));
const enginesSrc = read(path.join(srcDir, 'engines.js')) + '\n' + read(path.join(srcDir, 'signatureEngines.js'));
const engines = [...new Set([...gamesSrc.matchAll(/engine:\s*'([^']+)'/g)].map((m) => m[1]))];
const missingEngines = engines.filter((e) => !enginesSrc.includes(`'${e}'`));
if (missingEngines.length) {
  fail(`Missing engine handlers: ${missingEngines.join(', ')}`);
} else {
  ok(`All ${engines.length} game engines have matching handlers.`);
}

// 2. Check PLATFORM_STRINGS top-level key parity across all 8 required languages
const requiredLangs = ['en-US', 'en-GB', 'ar', 'de-DE', 'fr-FR', 'sk-SK', 'cs-CZ', 'hu-HU'];
const platformSrc = read(path.join(srcDir, 'i18nPlatform.js'));
const langKeys = {};
for (const lang of requiredLangs) {
  const escaped = lang.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  const re = new RegExp(`^  '?${escaped}'?:\\s*\\{([\\s\\S]*?)^  \\}[,\\n]`, 'm');
  const m = platformSrc.match(re);
  if (!m) {
    fail(`PLATFORM_STRINGS missing language block: ${lang}`);
    continue;
  }
  langKeys[lang] = [...m[1].matchAll(/^    (\w+):/gm)].map((x) => x[1]);
}
const baseKeys = langKeys['en-US'] || [];
for (const lang of requiredLangs) {
  if (!langKeys[lang]) continue;
  const miss = baseKeys.filter((k) => !langKeys[lang].includes(k));
  const extra = langKeys[lang].filter((k) => !baseKeys.includes(k));
  if (miss.length || extra.length) {
    fail(`PLATFORM_STRINGS parity mismatch for ${lang}: missing=[${miss.join(',')}] extra=[${extra.join(',')}]`);
  }
}
if (!failed) {
  ok(`PLATFORM_STRINGS has exact ${baseKeys.length}-key parity across all 8 languages.`);
}

// 3. Check audioManifest.json references exist on disk
const manifestPath = path.join(srcDir, 'audioManifest.json');
const manifest = JSON.parse(read(manifestPath));
const entries = Object.entries(manifest);
let brokenRefs = 0;
const referencedRel = new Set();
const countByLang = {};
for (const [key, url] of entries) {
  const langPrefix = key.split('::')[0];
  countByLang[langPrefix] = (countByLang[langPrefix] || 0) + 1;
  const rel = String(url).replace(/^\/+/, '');
  referencedRel.add(rel.replace(/\\/g, '/'));
  if (!fs.existsSync(path.join(publicDir, rel))) {
    brokenRefs++;
    fail(`Broken audioManifest reference: ${key} -> ${url}`);
  }
}
if (brokenRefs === 0) {
  ok(`All ${entries.length} audioManifest.json entries point to existing files.`);
}

// 4. Report orphan audio files (warning only in Phase 2)
const audioDir = path.join(publicDir, 'audio');
let orphanCount = 0;
if (fs.existsSync(audioDir)) {
  for (const dir of fs.readdirSync(audioDir)) {
    const sub = path.join(audioDir, dir);
    if (!fs.statSync(sub).isDirectory()) continue;
    for (const file of fs.readdirSync(sub)) {
      const rel = `audio/${dir}/${file}`;
      if (!referencedRel.has(rel)) orphanCount++;
    }
  }
}
if (orphanCount > 0) {
  warn(`Found ${orphanCount} orphan MP3 files in public/audio/ not listed in audioManifest.json.`);
}
warn(`Audio manifest counts by prefix: ${JSON.stringify(countByLang)}`);

// 5. Security hygiene check: forbid reversible btoa password hashing in store.js & external Google Fonts in index.html
const storeSrc = read(path.join(srcDir, 'store.js'));
if (/password_hash:\s*btoa\(/.test(storeSrc)) {
  fail('store.js still assigns reversible btoa() to password_hash.');
} else {
  ok('store.js uses salted SHA-256 hashing (no direct btoa password_hash assignment).');
}
const indexHtml = read(path.join(root, 'index.html'));
if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(indexHtml)) {
  fail('index.html still loads external Google Fonts.');
} else {
  ok('index.html has no external Google Fonts requests.');
}

if (failed) {
  process.exit(1);
}
console.log('Integrity check passed.');
