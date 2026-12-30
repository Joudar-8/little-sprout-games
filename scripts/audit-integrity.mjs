import fs from 'node:fs';
import path from 'node:path';
import { register } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseSync } from 'vite';

// Allow direct Node.js loading of Vite-style JSON imports without import attributes.
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      import fs from 'node:fs';
      import { fileURLToPath } from 'node:url';
      export async function load(url, context, nextLoad) {
        if (url.endsWith('.json')) {
          const text = fs.readFileSync(fileURLToPath(url), 'utf8');
          return { format: 'module', source: 'export default ' + text + ';', shortCircuit: true };
        }
        return nextLoad(url, context);
      }
    `),
  import.meta.url
);

const REQUIRED_LANGS = ['en-US', 'en-GB', 'ar', 'de-DE', 'fr-FR', 'sk-SK', 'cs-CZ', 'hu-HU'];
const SOURCE_LANG = 'en-US';
const GOOGLE_FONTS_RE = /fonts\.googleapis\.com|fonts\.gstatic\.com/i;
const URI_SCHEME_RE = /^([A-Za-z][A-Za-z0-9+.-]*):/;
const WINDOWS_DRIVE_RE = /^[A-Za-z]:(?:[\\/]|$)/;
const ALLOWED_NON_LOCAL_ASSET_SCHEMES = new Set(['http:', 'https:', 'data:', 'mailto:', 'tel:']);

function parseModuleAst(filename, sourceText) {
  const result = parseSync(filename, sourceText, { sourceType: 'module' });
  if (result.errors && result.errors.length > 0) {
    throw new Error(`${filename} parse error: ${result.errors[0].message}`);
  }
  return result.program;
}

function getPropertyKeyName(prop) {
  if (!prop || prop.computed) return null;
  if (prop.key?.type === 'Identifier') return prop.key.name;
  if (prop.key?.type === 'Literal' && typeof prop.key.value === 'string') return prop.key.value;
  return null;
}

/**
 * Safely unwraps ESTree/OXC ParenthesizedExpression wrappers only.
 * Never unwraps arbitrary AST nodes.
 */
function unwrapParens(node) {
  let cur = node;
  while (cur && typeof cur === 'object' && cur.type === 'ParenthesizedExpression') {
    cur = cur.expression;
  }
  return cur;
}

function getStaticStringValue(node) {
  const n = unwrapParens(node);
  if (!n) return null;
  if (n.type === 'Literal' && typeof n.value === 'string') return n.value;
  if (n.type === 'TemplateLiteral' && n.expressions.length === 0 && n.quasis.length === 1) {
    return n.quasis[0].value.cooked ?? n.quasis[0].value.raw ?? '';
  }
  return null;
}

function isStringLiteral(node) {
  const n = unwrapParens(node);
  return n?.type === 'Literal' && typeof n.value === 'string';
}

function findTopLevelFunctionDeclarations(program, fnName) {
  const matches = [];
  for (const stmt of program.body || []) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id?.name === fnName) {
      matches.push(stmt);
    } else if (
      stmt.type === 'ExportNamedDeclaration' &&
      stmt.declaration?.type === 'FunctionDeclaration' &&
      stmt.declaration.id?.name === fnName
    ) {
      matches.push(stmt.declaration);
    }
  }
  return matches;
}

function findDirectNestedFunctionDeclarations(fnNode, fnName) {
  const matches = [];
  for (const stmt of fnNode?.body?.body || []) {
    if (stmt.type === 'FunctionDeclaration' && stmt.id?.name === fnName) {
      matches.push(stmt);
    }
  }
  return matches;
}

function hasImportFromModule(program, importedName, sourceSpecifier) {
  for (const stmt of program.body || []) {
    if (stmt.type !== 'ImportDeclaration' || stmt.source?.value !== sourceSpecifier) continue;
    for (const spec of stmt.specifiers || []) {
      if (spec.type === 'ImportSpecifier' && spec.imported?.name === importedName) {
        return spec.local?.name || importedName;
      }
    }
  }
  return null;
}

function getPatternBoundNames(pattern, out = new Set()) {
  const p = unwrapParens(pattern);
  if (!p) return out;
  if (p.type === 'Identifier') {
    out.add(p.name);
  } else if (p.type === 'AssignmentPattern') {
    getPatternBoundNames(p.left, out);
  } else if (p.type === 'RestElement') {
    getPatternBoundNames(p.argument, out);
  } else if (p.type === 'ArrayPattern') {
    for (const el of p.elements || []) getPatternBoundNames(el, out);
  } else if (p.type === 'ObjectPattern') {
    for (const prop of p.properties || []) {
      if (prop.type === 'RestElement') getPatternBoundNames(prop.argument, out);
      else getPatternBoundNames(prop.value, out);
    }
  }
  return out;
}

function findDirectEngineAliasInRenderRound(renderRoundFn) {
  const names = new Set();
  for (const stmt of renderRoundFn?.body?.body || []) {
    if (stmt.type !== 'VariableDeclaration') continue;
    for (const decl of stmt.declarations || []) {
      if (decl.id?.type === 'Identifier' && isGameEngineInit(decl.init)) {
        names.add(decl.id.name);
      }
    }
  }
  return names;
}

function findSignatureEngineParamName(sigFn) {
  const names = new Set();
  const firstParam = sigFn?.params?.[0];
  if (firstParam?.type === 'ObjectPattern') {
    for (const prop of firstParam.properties || []) {
      if (prop.type !== 'Property') continue;
      if (getPropertyKeyName(prop) === 'engine') {
        if (prop.value?.type === 'Identifier') {
          names.add(prop.value.name);
        } else if (prop.value?.type === 'AssignmentPattern' && prop.value.left?.type === 'Identifier') {
          names.add(prop.value.left.name);
        }
      }
    }
  }
  return names;
}

function getStaticPrimitive(node) {
  const n = unwrapParens(node);
  if (!n) return { known: false };
  if (n.type === 'Literal') {
    const t = typeof n.value;
    if (n.value === null || t === 'boolean' || t === 'number' || t === 'string') {
      return { known: true, value: n.value };
    }
    return { known: false };
  }
  if (n.type === 'Identifier' && n.name === 'undefined') {
    return { known: true, value: undefined };
  }
  if (n.type === 'UnaryExpression') {
    if (n.operator === 'void') return { known: true, value: undefined };
    const arg = getStaticPrimitive(n.argument);
    if (!arg.known) return { known: false };
    if (n.operator === '!') return { known: true, value: !arg.value };
    if (n.operator === '-') return { known: true, value: -arg.value };
    if (n.operator === '+') return { known: true, value: +arg.value };
  }
  return { known: false };
}

/**
 * Evaluates simple compile-time constant boolean expressions for dead-branch pruning.
 * Safely unwraps ParenthesizedExpression and handles absorbing logical ops,
 * SequenceExpression (final expression value), and ConditionalExpression when the test is static.
 * Returns true, false, or null (unknown at AST level).
 */
function evaluateStaticBoolean(node) {
  const n = unwrapParens(node);
  if (!n) return null;
  const prim = getStaticPrimitive(n);
  if (prim.known) return Boolean(prim.value);

  if (n.type === 'SequenceExpression') {
    if (!n.expressions || n.expressions.length === 0) return null;
    return evaluateStaticBoolean(n.expressions[n.expressions.length - 1]);
  }
  if (n.type === 'ConditionalExpression') {
    const cond = evaluateStaticBoolean(n.test);
    if (cond === true) return evaluateStaticBoolean(n.consequent);
    if (cond === false) return evaluateStaticBoolean(n.alternate);
    return null;
  }
  if (n.type === 'UnaryExpression' && n.operator === '!') {
    const inner = evaluateStaticBoolean(n.argument);
    return inner === null ? null : !inner;
  }
  if (n.type === 'LogicalExpression') {
    const left = evaluateStaticBoolean(n.left);
    const right = evaluateStaticBoolean(n.right);
    if (n.operator === '&&') {
      if (left === false || right === false) return false;
      if (left === true && right === true) return true;
      return null;
    }
    if (n.operator === '||') {
      if (left === true || right === true) return true;
      if (left === false && right === false) return false;
      return null;
    }
    return null;
  }
  if (n.type === 'BinaryExpression') {
    const l = getStaticPrimitive(n.left);
    const r = getStaticPrimitive(n.right);
    if (l.known && r.known) {
      if (n.operator === '===') return l.value === r.value;
      if (n.operator === '!==') return l.value !== r.value;
      if (n.operator === '==') return l.value == r.value; // eslint-disable-line eqeqeq
      if (n.operator === '!=') return l.value != r.value; // eslint-disable-line eqeqeq
    }
  }
  return null;
}

/**
 * Returns true when `node` is a statically empty iterable for the given loop type
 * (`[]`, `""` for for..of; `{}`, `[]`, `""`, `null`, `undefined` for for..in).
 * Handles ParenthesizedExpression and SequenceExpression (final value).
 */
function isStaticEmptyIterable(node, loopType) {
  let n = unwrapParens(node);
  while (n) {
    if (n.type === 'SequenceExpression' && n.expressions.length > 0) {
      n = unwrapParens(n.expressions[n.expressions.length - 1]);
      continue;
    }
    if (n.type === 'ConditionalExpression') {
      const cond = evaluateStaticBoolean(n.test);
      if (cond === true) {
        n = unwrapParens(n.consequent);
        continue;
      }
      if (cond === false) {
        n = unwrapParens(n.alternate);
        continue;
      }
      return false;
    }
    break;
  }
  if (!n) return false;
  if (n.type === 'ArrayExpression') {
    if (n.elements.length === 0) return true;
    // In JS, `for (const k in [,])` executes 0 times because sparse holes have no enumerable
    // own indices, whereas `for (const v of [,])` executes once yielding `undefined`.
    if (loopType === 'ForInStatement' && n.elements.every((el) => el === null)) return true;
    return false;
  }
  if (getStaticStringValue(n) === '') return true;
  if (loopType === 'ForInStatement') {
    if (n.type === 'ObjectExpression' && n.properties.length === 0) return true;
    const prim = getStaticPrimitive(n);
    if (prim.known && (prim.value === null || prim.value === undefined)) return true;
  }
  return false;
}

function stmtAlwaysTerminates(stmt) {
  if (!stmt) return false;
  if (
    stmt.type === 'ReturnStatement' ||
    stmt.type === 'ThrowStatement' ||
    stmt.type === 'BreakStatement' ||
    stmt.type === 'ContinueStatement'
  ) {
    return true;
  }
  if (stmt.type === 'BlockStatement') {
    return stmt.body.some((s) => stmtAlwaysTerminates(s));
  }
  if (stmt.type === 'IfStatement') {
    const cond = evaluateStaticBoolean(stmt.test);
    if (cond === true) return stmtAlwaysTerminates(stmt.consequent);
    if (cond === false) return stmtAlwaysTerminates(stmt.alternate);
    return stmtAlwaysTerminates(stmt.consequent) && stmtAlwaysTerminates(stmt.alternate);
  }
  return false;
}

function stmtAlwaysExitsFunction(stmt) {
  if (!stmt) return false;
  if (stmt.type === 'ReturnStatement' || stmt.type === 'ThrowStatement') return true;
  if (stmt.type === 'BlockStatement') {
    return stmt.body.some((s) => stmtAlwaysExitsFunction(s));
  }
  if (stmt.type === 'IfStatement') {
    const cond = evaluateStaticBoolean(stmt.test);
    if (cond === true) return stmtAlwaysExitsFunction(stmt.consequent);
    if (cond === false) return stmtAlwaysExitsFunction(stmt.alternate);
    return stmtAlwaysExitsFunction(stmt.consequent) && stmtAlwaysExitsFunction(stmt.alternate);
  }
  return false;
}

function isTargetEngineIdent(node, activeTargetNames) {
  const n = unwrapParens(node);
  return n?.type === 'Identifier' && activeTargetNames.has(n.name);
}

function getArrayOfStringLiterals(node) {
  const n = unwrapParens(node);
  if (n?.type !== 'ArrayExpression' || n.elements.length === 0) return null;
  const out = [];
  for (const el of n.elements) {
    if (!isStringLiteral(el)) return null;
    out.push(unwrapParens(el).value);
  }
  return out;
}

function intersectSets(a, b) {
  const out = new Set();
  for (const item of a) {
    if (b.has(item)) out.add(item);
  }
  return out;
}

function addAllToSet(baseSet, additions) {
  if (!additions || additions.size === 0) return baseSet;
  let next = null;
  for (const item of additions) {
    if (!baseSet.has(item)) {
      if (!next) next = new Set(baseSet);
      next.add(item);
    }
  }
  return next || baseSet;
}

const GUARD_IDENT_NAMES = new Set(['Boolean', 'game']);

function isGameSignatureMember(node, blockedGuardNames) {
  if (blockedGuardNames?.has('game')) return false;
  let n = unwrapParens(node);
  if (n?.type === 'ChainExpression') n = unwrapParens(n.expression);
  if (n?.type !== 'MemberExpression' || n.computed) return false;
  const obj = unwrapParens(n.object);
  return obj?.type === 'Identifier' && obj.name === 'game' && n.property?.type === 'Identifier' && n.property.name === 'signature';
}

function isLegitimateSignatureGuard(testNode, blockedGuardNames = new Set()) {
  const n = unwrapParens(testNode);
  if (!n) return false;
  const inlineMutated = collectNonGameEngineMutations(n, GUARD_IDENT_NAMES);
  const effBlocked = addAllToSet(blockedGuardNames, inlineMutated);
  if (isGameSignatureMember(n, effBlocked)) return true;
  if (
    !effBlocked.has('Boolean') &&
    n.type === 'CallExpression' &&
    unwrapParens(n.callee)?.type === 'Identifier' &&
    unwrapParens(n.callee).name === 'Boolean' &&
    n.arguments.length === 1 &&
    isGameSignatureMember(n.arguments[0], effBlocked)
  ) {
    return true;
  }
  if (
    n.type === 'UnaryExpression' &&
    n.operator === '!' &&
    unwrapParens(n.argument)?.type === 'UnaryExpression' &&
    unwrapParens(n.argument).operator === '!' &&
    isGameSignatureMember(unwrapParens(n.argument).argument, effBlocked)
  ) {
    return true;
  }
  if (n.type === 'BinaryExpression' && (n.operator === '===' || n.operator === '==')) {
    const l = unwrapParens(n.left);
    const r = unwrapParens(n.right);
    if (isGameSignatureMember(l, effBlocked) && getStaticPrimitive(r).known && getStaticPrimitive(r).value === true) return true;
    if (isGameSignatureMember(r, effBlocked) && getStaticPrimitive(l).known && getStaticPrimitive(l).value === true) return true;
  }
  if (n.type === 'LogicalExpression') {
    const leftBool = evaluateStaticBoolean(n.left);
    const rightBool = evaluateStaticBoolean(n.right);
    const leftBlocked = addAllToSet(blockedGuardNames, collectNonGameEngineMutations(n.left, GUARD_IDENT_NAMES));
    if (n.operator === '&&') {
      if (leftBool === true) return isLegitimateSignatureGuard(n.right, leftBlocked);
      if (rightBool === true) return isLegitimateSignatureGuard(n.left, blockedGuardNames);
      if (leftBool === null && rightBool === null) {
        return (
          isLegitimateSignatureGuard(n.left, blockedGuardNames) &&
          isLegitimateSignatureGuard(n.right, leftBlocked)
        );
      }
      return false;
    }
    if (n.operator === '||') {
      if (leftBool === false) return isLegitimateSignatureGuard(n.right, leftBlocked);
      if (rightBool === false) return isLegitimateSignatureGuard(n.left, blockedGuardNames);
      return false;
    }
    return false;
  }
  if (n.type === 'ConditionalExpression') {
    const cond = evaluateStaticBoolean(n.test);
    const testBlocked = addAllToSet(blockedGuardNames, collectNonGameEngineMutations(n.test, GUARD_IDENT_NAMES));
    if (cond === true) return isLegitimateSignatureGuard(n.consequent, testBlocked);
    if (cond === false) return isLegitimateSignatureGuard(n.alternate, testBlocked);
    return false;
  }
  return false;
}

function collectBlockDeclaredNames(statements) {
  const names = new Set();
  for (const stmt of statements || []) {
    if (stmt.type === 'VariableDeclaration') {
      for (const decl of stmt.declarations || []) {
        getPatternBoundNames(decl.id, names);
      }
    } else if (stmt.type === 'FunctionDeclaration' && stmt.id?.name) {
      names.add(stmt.id.name);
    } else if (stmt.type === 'ClassDeclaration' && stmt.id?.name) {
      names.add(stmt.id.name);
    }
  }
  return names;
}

function removeShadowed(activeNames, shadowedNames) {
  if (!shadowedNames || shadowedNames.size === 0) return activeNames;
  let next = null;
  for (const name of shadowedNames) {
    if (activeNames.has(name)) {
      if (!next) next = new Set(activeNames);
      next.delete(name);
    }
  }
  return next || activeNames;
}

/**
 * Checks whether a binding declaration initializes the identifier to `game.engine`.
 */
function isGameEngineInit(initNode) {
  const n = unwrapParens(initNode);
  const obj = n?.type === 'MemberExpression' ? unwrapParens(n.object) : null;
  return (
    n?.type === 'MemberExpression' &&
    !n.computed &&
    obj?.type === 'Identifier' &&
    obj.name === 'game' &&
    n.property?.type === 'Identifier' &&
    n.property.name === 'engine'
  );
}

/**
 * Collects function-scoped `var` declarations anywhere inside `fnNode.body` without
 * descending into nested functions, arrows, function expressions, or class bodies.
 */
function collectHoistedVarDeclarations(fnNode) {
  const decls = [];
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    switch (node.type) {
      case 'FunctionDeclaration':
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
      case 'ClassDeclaration':
      case 'ClassExpression':
      case 'StaticBlock':
      case 'MethodDefinition':
        return;
      case 'VariableDeclaration':
        if (node.kind === 'var') {
          for (const d of node.declarations || []) decls.push(d);
        }
        break;
      default:
        break;
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc' || k === 'raw') continue;
      if (Array.isArray(v)) {
        for (const item of v) {
          if (item && typeof item === 'object' && item.type) walk(item);
        }
      } else if (v && typeof v === 'object' && v.type) {
        walk(v);
      }
    }
  };
  for (const stmt of fnNode?.body?.body || []) walk(stmt);
  return decls;
}

/**
 * Finds names declared via function-scoped `var`, direct function/class declarations,
 * or parameter shadowing inside `fnNode` that would shadow or clobber a target identifier.
 */
function findInvalidatedRootTargets(fnNode, targetIdentNames, { allowTargetParams = false } = {}) {
  const invalidated = new Set();
  const seenValidGameEngine = new Set();

  // Check function parameter shadowing (e.g. `function renderRound(eng)` shadowing `game.engine`).
  if (!allowTargetParams) {
    for (const param of fnNode?.params || []) {
      for (const bound of getPatternBoundNames(param)) {
        if (targetIdentNames.has(bound)) invalidated.add(bound);
      }
    }
  }

  for (const stmt of fnNode?.body?.body || []) {
    if (stmt.type === 'VariableDeclaration' && stmt.kind !== 'var') {
      for (const decl of stmt.declarations || []) {
        if (decl.id?.type === 'Identifier' && targetIdentNames.has(decl.id.name)) {
          if (isGameEngineInit(decl.init)) {
            seenValidGameEngine.add(decl.id.name);
          } else {
            invalidated.add(decl.id.name);
          }
        } else {
          for (const bound of getPatternBoundNames(decl.id)) {
            if (targetIdentNames.has(bound)) invalidated.add(bound);
          }
        }
      }
    } else if (stmt.type === 'FunctionDeclaration' && stmt.id?.name && targetIdentNames.has(stmt.id.name)) {
      invalidated.add(stmt.id.name);
    } else if (stmt.type === 'ClassDeclaration' && stmt.id?.name && targetIdentNames.has(stmt.id.name)) {
      invalidated.add(stmt.id.name);
    }
  }

  // Hoisted `var` declarations anywhere in the function body invalidate the target
  // if any declaration binds it to something other than `game.engine` (or has no init).
  for (const decl of collectHoistedVarDeclarations(fnNode)) {
    if (decl.id?.type === 'Identifier' && targetIdentNames.has(decl.id.name)) {
      if (isGameEngineInit(decl.init)) {
        seenValidGameEngine.add(decl.id.name);
      } else {
        invalidated.add(decl.id.name);
      }
    } else {
      for (const bound of getPatternBoundNames(decl.id)) {
        if (targetIdentNames.has(bound)) invalidated.add(bound);
      }
    }
  }

  // If `var eng = game.engine; if (cond) { var eng = 'other'; }`, `invalidated` wins.
  void seenValidGameEngine;
  return invalidated;
}

function collectLexicalDeclaredNames(statements) {
  const names = new Set();
  for (const stmt of statements || []) {
    if (stmt.type === 'VariableDeclaration' && stmt.kind !== 'var') {
      for (const decl of stmt.declarations || []) {
        getPatternBoundNames(decl.id, names);
      }
    } else if (stmt.type === 'FunctionDeclaration' && stmt.id?.name) {
      names.add(stmt.id.name);
    } else if (stmt.type === 'ClassDeclaration' && stmt.id?.name) {
      names.add(stmt.id.name);
    }
  }
  return names;
}

/**
 * Conservatively collects target identifier names that may be mutated to a non-`game.engine`
 * value inside reachable statements/expressions of `rootNode` (skipping nested functions,
 * statically false branches/loops, and mutations targeting lexically shadowed locals).
 */
function collectNonGameEngineMutations(rootNode, candidateNames) {
  const mutated = new Set();
  if (!rootNode || !candidateNames || candidateNames.size === 0) return mutated;

  const markPattern = (pattern, activeNames) => {
    for (const bound of getPatternBoundNames(pattern)) {
      if (activeNames.has(bound)) mutated.add(bound);
    }
  };

  const walk = (node, activeNames) => {
    if (!node || typeof node !== 'object' || activeNames.size === 0) return;
    switch (node.type) {
      case 'FunctionDeclaration':
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
      case 'ClassDeclaration':
      case 'ClassExpression':
      case 'StaticBlock':
      case 'MethodDefinition':
        return;

      case 'ParenthesizedExpression':
        walk(node.expression, activeNames);
        return;

      case 'BlockStatement': {
        const nextActive = removeShadowed(activeNames, collectLexicalDeclaredNames(node.body));
        for (const stmt of node.body || []) walk(stmt, nextActive);
        return;
      }

      case 'CatchClause': {
        const nextActive = removeShadowed(activeNames, getPatternBoundNames(node.param));
        walk(node.body, nextActive);
        return;
      }

      case 'LogicalExpression': {
        const leftBool = evaluateStaticBoolean(node.left);
        walk(node.left, activeNames);
        if (node.operator === '&&' && leftBool === false) return;
        if (node.operator === '||' && leftBool === true) return;
        walk(node.right, activeNames);
        return;
      }

      case 'IfStatement': {
        const cond = evaluateStaticBoolean(node.test);
        walk(node.test, activeNames);
        if (cond === false) {
          walk(node.alternate, activeNames);
          return;
        }
        if (cond === true) {
          walk(node.consequent, activeNames);
          return;
        }
        walk(node.consequent, activeNames);
        walk(node.alternate, activeNames);
        return;
      }

      case 'ConditionalExpression': {
        const cond = evaluateStaticBoolean(node.test);
        walk(node.test, activeNames);
        if (cond === false) {
          walk(node.alternate, activeNames);
          return;
        }
        if (cond === true) {
          walk(node.consequent, activeNames);
          return;
        }
        walk(node.consequent, activeNames);
        walk(node.alternate, activeNames);
        return;
      }

      case 'SwitchStatement': {
        walk(node.discriminant, activeNames);
        const switchLex = new Set();
        for (const sc of node.cases || []) {
          for (const n of collectLexicalDeclaredNames(sc.consequent)) switchLex.add(n);
        }
        const caseActive = removeShadowed(activeNames, switchLex);
        let fallthroughMutated = new Set();
        for (const sc of node.cases || []) {
          if (sc.test) walk(sc.test, caseActive);
          const caseMutated = new Set(fallthroughMutated);
          let exitsFn = false;
          let terminates = false;
          for (const stmt of sc.consequent || []) {
            for (const m of collectNonGameEngineMutations(stmt, caseActive)) {
              caseMutated.add(m);
            }
            if (stmtAlwaysExitsFunction(stmt)) {
              exitsFn = true;
              terminates = true;
              break;
            }
            if (stmtAlwaysTerminates(stmt)) {
              terminates = true;
              break;
            }
          }
          if (exitsFn) {
            fallthroughMutated = new Set();
          } else if (terminates) {
            for (const m of caseMutated) mutated.add(m);
            fallthroughMutated = new Set();
          } else {
            fallthroughMutated = caseMutated;
          }
        }
        for (const m of fallthroughMutated) mutated.add(m);
        return;
      }

      case 'WhileStatement': {
        walk(node.test, activeNames);
        if (evaluateStaticBoolean(node.test) === false) return;
        walk(node.body, activeNames);
        return;
      }

      case 'ForStatement': {
        const nextActive =
          node.init?.type === 'VariableDeclaration' && node.init.kind !== 'var'
            ? removeShadowed(activeNames, collectLexicalDeclaredNames([node.init]))
            : activeNames;
        walk(node.init, nextActive);
        walk(node.test, nextActive);
        if (node.test && evaluateStaticBoolean(node.test) === false) return;
        walk(node.update, nextActive);
        walk(node.body, nextActive);
        return;
      }

      case 'ForInStatement':
      case 'ForOfStatement': {
        walk(node.right, activeNames);
        if (isStaticEmptyIterable(node.right, node.type)) return;
        const isLexDecl = node.left?.type === 'VariableDeclaration' && node.left.kind !== 'var';
        const nextActive = isLexDecl
          ? removeShadowed(activeNames, collectLexicalDeclaredNames([node.left]))
          : activeNames;
        if (node.left?.type !== 'VariableDeclaration') markPattern(node.left, nextActive);
        walk(node.left, nextActive);
        walk(node.body, nextActive);
        return;
      }

      case 'AssignmentExpression': {
        const lhs = unwrapParens(node.left);
        if (lhs?.type === 'Identifier' && activeNames.has(lhs.name)) {
          if (node.operator !== '=' || !isGameEngineInit(node.right)) {
            mutated.add(lhs.name);
          }
        } else if (lhs?.type === 'ArrayPattern' || lhs?.type === 'ObjectPattern') {
          markPattern(lhs, activeNames);
          walk(lhs, activeNames);
        } else {
          walk(lhs, activeNames);
        }
        walk(node.right, activeNames);
        return;
      }

      case 'UpdateExpression': {
        const arg = unwrapParens(node.argument);
        if (arg?.type === 'Identifier' && activeNames.has(arg.name)) {
          mutated.add(arg.name);
        } else {
          walk(arg, activeNames);
        }
        return;
      }

      default:
        break;
    }

    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc' || k === 'raw') continue;
      if (Array.isArray(v)) {
        for (const item of v) {
          if (item && typeof item === 'object' && item.type) walk(item, activeNames);
        }
      } else if (v && typeof v === 'object' && v.type) {
        walk(v, activeNames);
      }
    }
  };

  walk(rootNode, candidateNames);
  return mutated;
}

const STAGE_RENDER_HELPERS = new Set(['renderChoiceGrid', 'renderPromptBar']);
const CONTAINER_MUTATION_METHODS = new Set(['appendChild', 'replaceChildren']);
const CONTAINER_MUTATION_PROPS = new Set(['innerHTML', 'textContent']);

/**
 * Evidence-based executability check grounded in the actual dispatch architecture:
 * all 36 existing games render via `renderChoiceGrid(...)`, `renderPromptBar(...)`,
 * or direct DOM writes on `container` (e.g. `container.innerHTML = ...`).
 * Skips dead constant branches, unreachable loops, statements after unconditional
 * return/throw/break/continue, and nested function/class bodies so dummy calls or
 * `console.log()` cannot spoof a handler.
 */
function hasExecutableStageRender(nodes, blockedNames = new Set()) {
  const list = Array.isArray(nodes) ? nodes : nodes ? [nodes] : [];
  let found = false;

  const isShadowed = (name, localBlocked) => localBlocked.has(name);

  const visitStmtList = (stmts, localBlocked) => {
    for (const stmt of stmts || []) {
      visit(stmt, localBlocked);
      if (found || stmtAlwaysTerminates(stmt)) break;
    }
  };

  const visit = (node, localBlocked) => {
    if (!node || typeof node !== 'object' || found) return;
    switch (node.type) {
      case 'FunctionDeclaration':
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
      case 'ClassDeclaration':
      case 'ClassExpression':
      case 'StaticBlock':
      case 'MethodDefinition':
        return;

      case 'ParenthesizedExpression':
        visit(node.expression, localBlocked);
        return;

      case 'BlockStatement': {
        const nextBlocked = new Set(localBlocked);
        for (const n of collectBlockDeclaredNames(node.body)) nextBlocked.add(n);
        visitStmtList(node.body, nextBlocked);
        return;
      }

      case 'SwitchStatement': {
        visit(node.discriminant, localBlocked);
        const nextBlocked = new Set(localBlocked);
        for (const sc of node.cases || []) {
          for (const n of collectBlockDeclaredNames(sc.consequent)) nextBlocked.add(n);
        }
        for (const sc of node.cases || []) {
          visit(sc.test, nextBlocked);
          visitStmtList(sc.consequent, nextBlocked);
        }
        return;
      }

      case 'CatchClause': {
        const nextBlocked = new Set(localBlocked);
        for (const n of getPatternBoundNames(node.param)) nextBlocked.add(n);
        visit(node.body, nextBlocked);
        return;
      }

      case 'IfStatement': {
        const cond = evaluateStaticBoolean(node.test);
        if (cond === false) {
          visit(node.test, localBlocked);
          visit(node.alternate, localBlocked);
          return;
        }
        if (cond === true) {
          visit(node.test, localBlocked);
          visit(node.consequent, localBlocked);
          return;
        }
        visit(node.test, localBlocked);
        visit(node.consequent, localBlocked);
        visit(node.alternate, localBlocked);
        return;
      }

      case 'ConditionalExpression': {
        const cond = evaluateStaticBoolean(node.test);
        if (cond === false) {
          visit(node.test, localBlocked);
          visit(node.alternate, localBlocked);
          return;
        }
        if (cond === true) {
          visit(node.test, localBlocked);
          visit(node.consequent, localBlocked);
          return;
        }
        visit(node.test, localBlocked);
        visit(node.consequent, localBlocked);
        visit(node.alternate, localBlocked);
        return;
      }

      case 'LogicalExpression': {
        const leftBool = evaluateStaticBoolean(node.left);
        visit(node.left, localBlocked);
        if (node.operator === '&&' && leftBool === false) return;
        if (node.operator === '||' && leftBool === true) return;
        visit(node.right, localBlocked);
        return;
      }

      case 'CallExpression': {
        const callee = unwrapParens(node.callee);
        if (
          callee?.type === 'Identifier' &&
          STAGE_RENDER_HELPERS.has(callee.name) &&
          !isShadowed(callee.name, localBlocked)
        ) {
          found = true;
          return;
        }
        if (
          callee?.type === 'MemberExpression' &&
          !callee.computed &&
          unwrapParens(callee.object)?.type === 'Identifier' &&
          unwrapParens(callee.object).name === 'container' &&
          !isShadowed('container', localBlocked) &&
          callee.property?.type === 'Identifier' &&
          CONTAINER_MUTATION_METHODS.has(callee.property.name)
        ) {
          found = true;
          return;
        }
        visit(node.callee, localBlocked);
        for (const arg of node.arguments || []) visit(arg, localBlocked);
        return;
      }

      case 'AssignmentExpression': {
        const lhs = unwrapParens(node.left);
        if (
          lhs?.type === 'MemberExpression' &&
          !lhs.computed &&
          unwrapParens(lhs.object)?.type === 'Identifier' &&
          unwrapParens(lhs.object).name === 'container' &&
          !isShadowed('container', localBlocked) &&
          lhs.property?.type === 'Identifier' &&
          CONTAINER_MUTATION_PROPS.has(lhs.property.name)
        ) {
          found = true;
          return;
        }
        visit(node.left, localBlocked);
        visit(node.right, localBlocked);
        return;
      }

      case 'WhileStatement': {
        visit(node.test, localBlocked);
        if (evaluateStaticBoolean(node.test) === false) return;
        visit(node.body, localBlocked);
        return;
      }

      case 'ForStatement': {
        const nextBlocked = new Set(localBlocked);
        if (node.init?.type === 'VariableDeclaration') {
          for (const n of collectBlockDeclaredNames([node.init])) nextBlocked.add(n);
        }
        visit(node.init, nextBlocked);
        if (node.test) visit(node.test, nextBlocked);
        if (node.test && evaluateStaticBoolean(node.test) === false) return;
        visit(node.body, nextBlocked);
        visit(node.update, nextBlocked);
        return;
      }

      case 'ForInStatement':
      case 'ForOfStatement': {
        visit(node.right, localBlocked);
        if (isStaticEmptyIterable(node.right, node.type)) return;
        const nextBlocked = new Set(localBlocked);
        if (node.left?.type === 'VariableDeclaration') {
          for (const n of collectBlockDeclaredNames([node.left])) nextBlocked.add(n);
        } else {
          for (const n of getPatternBoundNames(node.left)) nextBlocked.add(n);
        }
        visit(node.body, nextBlocked);
        return;
      }

      default:
        break;
    }

    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'start' || k === 'end' || k === 'loc' || k === 'raw') continue;
      if (Array.isArray(v)) {
        for (const item of v) {
          if (item && typeof item === 'object' && item.type) visit(item, localBlocked);
        }
      } else if (v && typeof v === 'object' && v.type) {
        visit(v, localBlocked);
      }
    }
  };

  visitStmtList(list, blockedNames);
  return found;
}

/**
 * AST-based handler & dispatch extractor scoped strictly to the verified dispatch function body.
 * Skips nested functions, arrow functions, function expressions, object/class methods, classes,
 * member accesses (e.g. obj.eng), unrelated switch discriminants, shadowed/reassigned/hoisted
 * engine names (conservatively invalidated across conditionals and loops), constant dead branches
 * (including absorbing `unknown && false` and tautological `unknown || true`), unreachable loops
 * (`for (...; false; ...)`, `while (false)`), statements after unconditional return/throw/break/continue,
 * and non-executable branches lacking real stage render operations.
 *
 * Honest scope boundary: this is NOT full JS data-flow or whole-program semantic analysis
 * (dynamic aliases, indirect dispatch tables, or non-constant runtime conditions are not tracked).
 */
function analyzeDispatchBody(fnNode, targetIdentNames, sigCallerLocalName = null, { outerBlockedGuards = new Set() } = {}) {
  const handlers = new Set();
  let callsSignatureEngine = false;

  // Returns Set of strictly guaranteed engine IDs, or null if condition permits unrelated/unknown engines.
  const collectExprMatches = (rawNode, activeTargets) => {
    const node = unwrapParens(rawNode);
    if (!node) return null;
    if (node.type === 'BinaryExpression' && (node.operator === '===' || node.operator === '==')) {
      if (isTargetEngineIdent(node.left, activeTargets) && isStringLiteral(node.right)) {
        return new Set([unwrapParens(node.right).value]);
      }
      if (isStringLiteral(node.left) && isTargetEngineIdent(node.right, activeTargets)) {
        return new Set([unwrapParens(node.left).value]);
      }
      return null;
    }
    if (node.type === 'CallExpression') {
      const callee = unwrapParens(node.callee);
      if (
        callee?.type === 'MemberExpression' &&
        !callee.computed &&
        callee.property?.type === 'Identifier' &&
        callee.property.name === 'includes' &&
        node.arguments.length === 1 &&
        isTargetEngineIdent(node.arguments[0], activeTargets)
      ) {
        const items = getArrayOfStringLiterals(callee.object);
        if (items) return new Set(items);
      }
      return null;
    }
    if (node.type === 'LogicalExpression') {
      const leftBool = evaluateStaticBoolean(node.left);
      const rightBool = evaluateStaticBoolean(node.right);
      if (node.operator === '&&') {
        if (leftBool === false || rightBool === false) return new Set();
        if (leftBool === true) return collectExprMatches(node.right, activeTargets);
        if (rightBool === true) return collectExprMatches(node.left, activeTargets);
        const leftIds = collectExprMatches(node.left, activeTargets);
        const rightIds = collectExprMatches(node.right, activeTargets);
        if (leftIds && rightIds) return intersectSets(leftIds, rightIds);
        return leftIds || rightIds || null;
      }
      if (node.operator === '||') {
        if (leftBool === true || rightBool === true) return null;
        if (leftBool === false) return collectExprMatches(node.right, activeTargets);
        if (rightBool === false) return collectExprMatches(node.left, activeTargets);
        const leftIds = collectExprMatches(node.left, activeTargets);
        const rightIds = collectExprMatches(node.right, activeTargets);
        // Reject `eng === 'a' || unknownCond` because unrelated engines can enter the branch.
        if (leftIds === null || rightIds === null) return null;
        const union = new Set(leftIds);
        for (const id of rightIds) union.add(id);
        return union;
      }
      return null;
    }
    if (node.type === 'SequenceExpression' && node.expressions.length > 0) {
      return collectExprMatches(node.expressions[node.expressions.length - 1], activeTargets);
    }
    return null;
  };

  const checkConditionExpr = (rawNode, activeTargets, sigCallerName, registerHandlers, blockedGuardNames, inEngineGuard) => {
    const node = unwrapParens(rawNode);
    if (!node) return;
    const testMutations = collectNonGameEngineMutations(node, activeTargets);
    const effectiveTargets = removeShadowed(activeTargets, testMutations);
    if (registerHandlers) {
      const matched = collectExprMatches(node, effectiveTargets);
      if (matched) {
        for (const id of matched) handlers.add(id);
      }
    }
    // Scan condition sub-expressions for runSignatureEngine() calls while enforcing short-circuit signature guards.
    if (node.type === 'LogicalExpression') {
      const leftBool = evaluateStaticBoolean(node.left);
      checkConditionExpr(node.left, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
      if (node.operator === '&&' && leftBool === false) return;
      if (node.operator === '||' && leftBool === true) return;
      const leftMutated = collectNonGameEngineMutations(node.left, activeTargets);
      const leftGuardMutated = collectNonGameEngineMutations(node.left, GUARD_IDENT_NAMES);
      const rightBlockedGuards = addAllToSet(blockedGuardNames, leftGuardMutated);
      let rightInEngineGuard = inEngineGuard;
      if (node.operator === '&&' && leftBool === null) {
        if (!isLegitimateSignatureGuard(node.left, blockedGuardNames)) rightInEngineGuard = true;
      } else if (node.operator === '||' && leftBool === null) {
        rightInEngineGuard = true;
      } else if (node.operator === '??') {
        const lp = getStaticPrimitive(node.left);
        if (lp.known && lp.value !== null && lp.value !== undefined) return;
        if (!lp.known) rightInEngineGuard = true;
      }
      checkConditionExpr(
        node.right,
        removeShadowed(activeTargets, leftMutated),
        sigCallerName,
        false,
        rightBlockedGuards,
        rightInEngineGuard
      );
      return;
    }
    if (node.type === 'UnaryExpression' && node.operator === '!') {
      visitNode(node.argument, activeTargets, sigCallerName, new Set(), blockedGuardNames, inEngineGuard);
      return;
    }
    visitNode(node, activeTargets, sigCallerName, new Set(), blockedGuardNames, inEngineGuard);
  };

  // Returns exit target set, or null when the statement list unconditionally terminates.
  const visitStatementList = (stmts, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard) => {
    let curTargets = activeTargets;
    let curBlockedGuards = blockedGuardNames;
    for (const stmt of stmts || []) {
      const expr = stmt.type === 'ExpressionStatement' ? unwrapParens(stmt.expression) : null;
      const lhs = expr?.type === 'AssignmentExpression' ? unwrapParens(expr.left) : null;
      const isDirectGameEngineAssign =
        expr?.type === 'AssignmentExpression' &&
        expr.operator === '=' &&
        lhs?.type === 'Identifier' &&
        activeTargets.has(lhs.name) &&
        isGameEngineInit(expr.right);

      if (isDirectGameEngineAssign) {
        // Explicit unconditional reassignment to `game.engine` restores validity (unless shadowed by root `var`).
        visitNode(stmt, curTargets, sigCallerName, blockedRenderNames, curBlockedGuards, inEngineGuard);
        if (targetIdentNames.has(lhs.name) && !curTargets.has(lhs.name)) {
          const restored = new Set(curTargets);
          restored.add(lhs.name);
          curTargets = restored;
        }
        if (stmtAlwaysTerminates(stmt)) return null;
        continue;
      }

      visitNode(stmt, curTargets, sigCallerName, blockedRenderNames, curBlockedGuards, inEngineGuard);

      // Conservatively invalidate any engine target that may have been mutated inside `stmt`
      // (including conditional branches, braceless `if`, conditional expressions, and loops).
      const mutated = collectNonGameEngineMutations(stmt, curTargets);
      if (mutated.size > 0) {
        curTargets = removeShadowed(curTargets, mutated);
      }
      const guardMutated = collectNonGameEngineMutations(stmt, GUARD_IDENT_NAMES);
      if (guardMutated.size > 0) {
        curBlockedGuards = addAllToSet(curBlockedGuards, guardMutated);
      }

      if (stmtAlwaysTerminates(stmt)) return null;
    }
    return curTargets;
  };

  const advanceState = (expr, curTargets, curGuards) => {
    if (!expr || typeof expr !== 'object') return { targets: curTargets, guards: curGuards };
    const tgtMut = collectNonGameEngineMutations(expr, curTargets);
    const grdMut = collectNonGameEngineMutations(expr, GUARD_IDENT_NAMES);
    return {
      targets: tgtMut.size > 0 ? removeShadowed(curTargets, tgtMut) : curTargets,
      guards: grdMut.size > 0 ? addAllToSet(curGuards, grdMut) : curGuards
    };
  };

  const visitSeq = (items, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard) => {
    let curTargets = activeTargets;
    let curGuards = blockedGuardNames;
    for (const item of items || []) {
      if (!item || typeof item !== 'object' || !item.type) continue;
      visitNode(item, curTargets, sigCallerName, blockedRenderNames, curGuards, inEngineGuard);
      ({ targets: curTargets, guards: curGuards } = advanceState(item, curTargets, curGuards));
    }
    return { targets: curTargets, guards: curGuards };
  };

  const visitNode = (node, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard) => {
    if (!node || typeof node !== 'object') return;

    // Never descend into nested function/class bodies (covers function declarations,
    // function expressions, arrow functions, object methods, getters/setters, and classes).
    switch (node.type) {
      case 'FunctionDeclaration':
      case 'FunctionExpression':
      case 'ArrowFunctionExpression':
      case 'ClassDeclaration':
      case 'ClassExpression':
      case 'StaticBlock':
      case 'MethodDefinition':
        return;

      case 'ParenthesizedExpression':
        visitNode(node.expression, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'BlockStatement': {
        const shadowed = collectBlockDeclaredNames(node.body);
        const nextTargets = removeShadowed(activeTargets, shadowed);
        const nextSigCaller = sigCallerName && shadowed.has(sigCallerName) ? null : sigCallerName;
        const nextBlocked = addAllToSet(blockedRenderNames, shadowed);
        const nextBlockedGuards = addAllToSet(blockedGuardNames, intersectSets(shadowed, GUARD_IDENT_NAMES));
        visitStatementList(node.body, nextTargets, nextSigCaller, nextBlocked, nextBlockedGuards, inEngineGuard);
        return;
      }

      case 'IfStatement': {
        const cond = evaluateStaticBoolean(node.test);
        const testMutated = collectNonGameEngineMutations(node.test, activeTargets);
        const afterTestTargets = removeShadowed(activeTargets, testMutated);
        const testGuardMutated = collectNonGameEngineMutations(node.test, GUARD_IDENT_NAMES);
        const afterTestBlockedGuards = addAllToSet(blockedGuardNames, testGuardMutated);
        if (cond === false) {
          // Left side of `unknown && false` may still execute before returning false.
          checkConditionExpr(node.test, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
          visitNode(node.alternate, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, inEngineGuard);
          return;
        }
        if (cond === true) {
          // Tautology (e.g. `eng === 'a' || true`) MUST NOT register handlers.
          checkConditionExpr(node.test, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
          visitNode(node.consequent, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, inEngineGuard);
          return;
        }
        const nextInEngineGuard = inEngineGuard || !isLegitimateSignatureGuard(node.test, blockedGuardNames);
        const isExecutable = hasExecutableStageRender(node.consequent, blockedRenderNames);
        checkConditionExpr(node.test, activeTargets, sigCallerName, isExecutable, blockedGuardNames, inEngineGuard);
        visitNode(node.consequent, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, nextInEngineGuard);
        visitNode(node.alternate, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, true);
        return;
      }

      case 'ConditionalExpression': {
        const cond = evaluateStaticBoolean(node.test);
        const testMutated = collectNonGameEngineMutations(node.test, activeTargets);
        const afterTestTargets = removeShadowed(activeTargets, testMutated);
        const testGuardMutated = collectNonGameEngineMutations(node.test, GUARD_IDENT_NAMES);
        const afterTestBlockedGuards = addAllToSet(blockedGuardNames, testGuardMutated);
        if (cond === false) {
          checkConditionExpr(node.test, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
          visitNode(node.alternate, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, inEngineGuard);
          return;
        }
        if (cond === true) {
          checkConditionExpr(node.test, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
          visitNode(node.consequent, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, inEngineGuard);
          return;
        }
        const nextInEngineGuard = inEngineGuard || !isLegitimateSignatureGuard(node.test, blockedGuardNames);
        const isExecutable = hasExecutableStageRender(node.consequent, blockedRenderNames);
        checkConditionExpr(node.test, activeTargets, sigCallerName, isExecutable, blockedGuardNames, inEngineGuard);
        visitNode(node.consequent, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, nextInEngineGuard);
        visitNode(node.alternate, afterTestTargets, sigCallerName, blockedRenderNames, afterTestBlockedGuards, true);
        return;
      }

      case 'SwitchStatement': {
        const matchesEngine = isTargetEngineIdent(node.discriminant, activeTargets);
        visitNode(node.discriminant, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        const discMutated = collectNonGameEngineMutations(node.discriminant, activeTargets);
        const cases = node.cases || [];
        const switchDeclared = new Set();
        for (const sc of cases) {
          for (const n of collectBlockDeclaredNames(sc.consequent)) switchDeclared.add(n);
        }
        let switchCaseTargets = removeShadowed(removeShadowed(activeTargets, discMutated), switchDeclared);
        const switchSigCaller = sigCallerName && switchDeclared.has(sigCallerName) ? null : sigCallerName;
        const switchBlocked = addAllToSet(blockedRenderNames, switchDeclared);
        const switchBlockedGuards = addAllToSet(
          addAllToSet(blockedGuardNames, collectNonGameEngineMutations(node.discriminant, GUARD_IDENT_NAMES)),
          intersectSets(switchDeclared, GUARD_IDENT_NAMES)
        );

        let fallthroughTargets = null;
        for (let i = 0; i < cases.length; i++) {
          const switchCase = cases[i];
          const testMutated = switchCase.test
            ? collectNonGameEngineMutations(switchCase.test, switchCaseTargets)
            : new Set();
          const afterTestCaseTargets = removeShadowed(switchCaseTargets, testMutated);
          const entryTargets =
            fallthroughTargets !== null
              ? intersectSets(afterTestCaseTargets, fallthroughTargets)
              : afterTestCaseTargets;

          if (matchesEngine && isStringLiteral(switchCase.test)) {
            const effectiveStmts = [];
            for (let j = i; j < cases.length; j++) {
              effectiveStmts.push(...(cases[j].consequent || []));
              if (cases[j].consequent?.some((s) => stmtAlwaysTerminates(s))) break;
            }
            if (hasExecutableStageRender(effectiveStmts, switchBlocked)) {
              handlers.add(unwrapParens(switchCase.test).value);
            }
          }

          const exitTargets = visitStatementList(
            switchCase.consequent,
            entryTargets,
            switchSigCaller,
            switchBlocked,
            switchBlockedGuards,
            true
          );
          // Propagate mutations across fallthrough; reset on unconditional break/return/throw/continue.
          fallthroughTargets = exitTargets;
          if (testMutated.size > 0) {
            switchCaseTargets = removeShadowed(switchCaseTargets, testMutated);
          }
        }
        return;
      }

      case 'LogicalExpression': {
        const leftBool = evaluateStaticBoolean(node.left);
        visitNode(node.left, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        if (node.operator === '&&' && leftBool === false) return;
        if (node.operator === '||' && leftBool === true) return;
        const leftMutated = collectNonGameEngineMutations(node.left, activeTargets);
        const leftGuardMutated = collectNonGameEngineMutations(node.left, GUARD_IDENT_NAMES);
        const rightBlockedGuards = addAllToSet(blockedGuardNames, leftGuardMutated);
        let rightInEngineGuard = inEngineGuard;
        if (node.operator === '&&' && leftBool === null) {
          if (!isLegitimateSignatureGuard(node.left, blockedGuardNames)) rightInEngineGuard = true;
        } else if (node.operator === '||' && leftBool === null) {
          rightInEngineGuard = true;
        } else if (node.operator === '??') {
          const lp = getStaticPrimitive(node.left);
          if (lp.known && lp.value !== null && lp.value !== undefined) return;
          if (!lp.known) rightInEngineGuard = true;
        }
        visitNode(
          node.right,
          removeShadowed(activeTargets, leftMutated),
          sigCallerName,
          blockedRenderNames,
          rightBlockedGuards,
          rightInEngineGuard
        );
        return;
      }

      case 'SequenceExpression':
        visitSeq(node.expressions, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'CallExpression': {
        const callee = unwrapParens(node.callee);
        if (
          sigCallerName &&
          !inEngineGuard &&
          callee?.type === 'Identifier' &&
          callee.name === sigCallerName &&
          node.arguments.length >= 1
        ) {
          callsSignatureEngine = true;
        }
        visitSeq(
          [node.callee, ...(node.arguments || [])],
          activeTargets,
          sigCallerName,
          blockedRenderNames,
          blockedGuardNames,
          inEngineGuard
        );
        return;
      }

      case 'NewExpression':
        visitSeq(
          [node.callee, ...(node.arguments || [])],
          activeTargets,
          sigCallerName,
          blockedRenderNames,
          blockedGuardNames,
          inEngineGuard
        );
        return;

      case 'VariableDeclaration': {
        let curTargets = activeTargets;
        let curGuards = blockedGuardNames;
        for (const decl of node.declarations || []) {
          if (decl.init) {
            visitNode(decl.init, curTargets, sigCallerName, blockedRenderNames, curGuards, inEngineGuard);
            ({ targets: curTargets, guards: curGuards } = advanceState(decl.init, curTargets, curGuards));
          }
          if (decl.id) {
            visitNode(decl.id, curTargets, sigCallerName, blockedRenderNames, curGuards, inEngineGuard);
            ({ targets: curTargets, guards: curGuards } = advanceState(decl.id, curTargets, curGuards));
          }
        }
        return;
      }

      case 'AssignmentExpression': {
        const lhs = unwrapParens(node.left);
        if (node.operator === '&&=' || node.operator === '||=' || node.operator === '??=') {
          const leftBool = evaluateStaticBoolean(lhs);
          let afterLhs = { targets: activeTargets, guards: blockedGuardNames };
          if (lhs?.type === 'MemberExpression') {
            afterLhs = visitSeq(
              lhs.computed ? [lhs.object, lhs.property] : [lhs.object],
              activeTargets,
              sigCallerName,
              blockedRenderNames,
              blockedGuardNames,
              inEngineGuard
            );
          } else if (lhs) {
            visitNode(lhs, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
            afterLhs = advanceState(lhs, activeTargets, blockedGuardNames);
          }
          if (node.operator === '&&=' && leftBool === false) return;
          if (node.operator === '||=' && leftBool === true) return;
          let rightInEngineGuard = inEngineGuard;
          if (node.operator === '&&=' && leftBool === null) {
            if (!isLegitimateSignatureGuard(lhs, blockedGuardNames)) rightInEngineGuard = true;
          } else if (node.operator === '||=' && leftBool === null) {
            rightInEngineGuard = true;
          } else if (node.operator === '??=') {
            const lp = getStaticPrimitive(lhs);
            if (lp.known && lp.value !== null && lp.value !== undefined) return;
            if (!lp.known) rightInEngineGuard = true;
          }
          visitNode(node.right, afterLhs.targets, sigCallerName, blockedRenderNames, afterLhs.guards, rightInEngineGuard);
          return;
        }
        if (lhs?.type === 'MemberExpression') {
          const afterLhs = visitSeq(
            lhs.computed ? [lhs.object, lhs.property] : [lhs.object],
            activeTargets,
            sigCallerName,
            blockedRenderNames,
            blockedGuardNames,
            inEngineGuard
          );
          visitNode(node.right, afterLhs.targets, sigCallerName, blockedRenderNames, afterLhs.guards, inEngineGuard);
        } else if (lhs?.type === 'ArrayPattern' || lhs?.type === 'ObjectPattern') {
          visitNode(node.right, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
          const afterRhs = advanceState(node.right, activeTargets, blockedGuardNames);
          visitNode(lhs, afterRhs.targets, sigCallerName, blockedRenderNames, afterRhs.guards, inEngineGuard);
        } else {
          // For `ident = rhs`, JS evaluates `rhs` before updating `ident`.
          visitNode(node.right, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        }
        return;
      }

      case 'BinaryExpression':
        visitSeq([node.left, node.right], activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'ArrayExpression':
      case 'ArrayPattern':
        visitSeq(node.elements, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'ObjectExpression':
      case 'ObjectPattern':
        visitSeq(node.properties, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'AssignmentPattern':
        visitSeq([node.right, node.left], activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'TaggedTemplateExpression':
        visitSeq([node.tag, node.quasi], activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'CatchClause': {
        const shadowed = getPatternBoundNames(node.param);
        const nextTargets = removeShadowed(activeTargets, shadowed);
        const nextSigCaller = sigCallerName && shadowed.has(sigCallerName) ? null : sigCallerName;
        const nextBlocked = addAllToSet(blockedRenderNames, shadowed);
        const nextBlockedGuards = addAllToSet(blockedGuardNames, intersectSets(shadowed, GUARD_IDENT_NAMES));
        visitNode(node.body, nextTargets, nextSigCaller, nextBlocked, nextBlockedGuards, inEngineGuard);
        return;
      }

      case 'ForStatement': {
        const shadowed =
          node.init?.type === 'VariableDeclaration' ? collectBlockDeclaredNames([node.init]) : new Set();
        const initTargets = removeShadowed(activeTargets, shadowed);
        const nextSigCaller = sigCallerName && shadowed.has(sigCallerName) ? null : sigCallerName;
        const nextBlocked = addAllToSet(blockedRenderNames, shadowed);
        const initBlockedGuards = addAllToSet(blockedGuardNames, intersectSets(shadowed, GUARD_IDENT_NAMES));
        visitNode(node.init, initTargets, nextSigCaller, nextBlocked, initBlockedGuards, inEngineGuard);
        if (node.test && evaluateStaticBoolean(node.test) === false) {
          // Loop body and update never execute when test is statically false.
          checkConditionExpr(node.test, initTargets, nextSigCaller, false, initBlockedGuards, inEngineGuard);
          return;
        }
        const loopMutated = new Set([
          ...collectNonGameEngineMutations(node.test, initTargets),
          ...collectNonGameEngineMutations(node.body, initTargets),
          ...collectNonGameEngineMutations(node.update, initTargets)
        ]);
        const loopGuardMutated = new Set([
          ...collectNonGameEngineMutations(node.test, GUARD_IDENT_NAMES),
          ...collectNonGameEngineMutations(node.body, GUARD_IDENT_NAMES),
          ...collectNonGameEngineMutations(node.update, GUARD_IDENT_NAMES)
        ]);
        const loopTargets = removeShadowed(initTargets, loopMutated);
        const loopBlockedGuards = addAllToSet(initBlockedGuards, loopGuardMutated);
        if (node.test) checkConditionExpr(node.test, loopTargets, nextSigCaller, false, loopBlockedGuards, inEngineGuard);
        visitNode(node.body, loopTargets, nextSigCaller, nextBlocked, loopBlockedGuards, inEngineGuard);
        visitNode(node.update, loopTargets, nextSigCaller, nextBlocked, loopBlockedGuards, inEngineGuard);
        return;
      }

      case 'ForInStatement':
      case 'ForOfStatement': {
        visitNode(node.right, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        if (isStaticEmptyIterable(node.right, node.type)) return;
        const rightMutated = collectNonGameEngineMutations(node.right, activeTargets);
        const isDecl = node.left?.type === 'VariableDeclaration';
        const leftNames = isDecl ? collectBlockDeclaredNames([node.left]) : getPatternBoundNames(node.left);
        const leftMutated = collectNonGameEngineMutations(node.left, activeTargets);
        const baseTargets = removeShadowed(removeShadowed(removeShadowed(activeTargets, rightMutated), leftNames), leftMutated);
        const nextSigCaller = sigCallerName && leftNames.has(sigCallerName) ? null : sigCallerName;
        const nextBlocked = addAllToSet(blockedRenderNames, leftNames);
        const loopMutated = collectNonGameEngineMutations(node.body, baseTargets);
        const nextBlockedGuards = addAllToSet(
          addAllToSet(
            addAllToSet(blockedGuardNames, collectNonGameEngineMutations(node.right, GUARD_IDENT_NAMES)),
            intersectSets(leftNames, GUARD_IDENT_NAMES)
          ),
          new Set([
            ...collectNonGameEngineMutations(node.left, GUARD_IDENT_NAMES),
            ...collectNonGameEngineMutations(node.body, GUARD_IDENT_NAMES)
          ])
        );
        visitNode(node.body, removeShadowed(baseTargets, loopMutated), nextSigCaller, nextBlocked, nextBlockedGuards, inEngineGuard);
        return;
      }

      case 'WhileStatement': {
        if (evaluateStaticBoolean(node.test) === false) {
          checkConditionExpr(node.test, activeTargets, sigCallerName, false, blockedGuardNames, inEngineGuard);
          return;
        }
        const loopMutated = new Set([
          ...collectNonGameEngineMutations(node.test, activeTargets),
          ...collectNonGameEngineMutations(node.body, activeTargets)
        ]);
        const loopGuardMutated = new Set([
          ...collectNonGameEngineMutations(node.test, GUARD_IDENT_NAMES),
          ...collectNonGameEngineMutations(node.body, GUARD_IDENT_NAMES)
        ]);
        const loopTargets = removeShadowed(activeTargets, loopMutated);
        const loopBlockedGuards = addAllToSet(blockedGuardNames, loopGuardMutated);
        checkConditionExpr(node.test, loopTargets, sigCallerName, false, loopBlockedGuards, inEngineGuard);
        visitNode(node.body, loopTargets, sigCallerName, blockedRenderNames, loopBlockedGuards, inEngineGuard);
        return;
      }

      case 'DoWhileStatement': {
        // `do ... while` executes its body at least once even if test is statically false.
        const bodyMutated = collectNonGameEngineMutations(node.body, activeTargets);
        const testMutated = collectNonGameEngineMutations(node.test, activeTargets);
        const loopTargets = removeShadowed(activeTargets, new Set([...bodyMutated, ...testMutated]));
        const loopBlockedGuards = addAllToSet(
          blockedGuardNames,
          new Set([
            ...collectNonGameEngineMutations(node.body, GUARD_IDENT_NAMES),
            ...collectNonGameEngineMutations(node.test, GUARD_IDENT_NAMES)
          ])
        );
        visitNode(node.body, loopTargets, sigCallerName, blockedRenderNames, loopBlockedGuards, inEngineGuard);
        checkConditionExpr(node.test, loopTargets, sigCallerName, false, loopBlockedGuards, inEngineGuard);
        return;
      }

      case 'TemplateLiteral':
        // Template literal text (`quasis`) is ignored; only `${...}` expressions are visited left-to-right.
        visitSeq(node.expressions, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        return;

      case 'MemberExpression':
        if (node.computed) {
          visitSeq([node.object, node.property], activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        } else {
          visitNode(node.object, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        }
        return;

      case 'Property':
        if (node.computed) {
          visitSeq([node.key, node.value], activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        } else {
          visitNode(node.value, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
        }
        return;

      default:
        break;
    }

    // Generic AST child traversal (skips start/end/type/loc metadata).
    for (const [key, val] of Object.entries(node)) {
      if (key === 'type' || key === 'start' || key === 'end' || key === 'loc' || key === 'raw') continue;
      if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === 'object' && item.type) {
            visitNode(item, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
          }
        }
      } else if (val && typeof val === 'object' && val.type) {
        visitNode(val, activeTargets, sigCallerName, blockedRenderNames, blockedGuardNames, inEngineGuard);
      }
    }
  };

  // Start directly at the dispatch function body (avoiding re-entering the FunctionDeclaration guard).
  const isSignatureDispatch = !sigCallerLocalName;
  const rootDeclared = collectBlockDeclaredNames(fnNode?.body?.body || []);
  const hoistedVarNames = new Set();
  for (const decl of collectHoistedVarDeclarations(fnNode)) {
    getPatternBoundNames(decl.id, hoistedVarNames);
  }
  const paramNames = new Set();
  for (const p of fnNode?.params || []) getPatternBoundNames(p, paramNames);
  const rootBlockedGuards = new Set(outerBlockedGuards);
  for (const name of GUARD_IDENT_NAMES) {
    if (rootDeclared.has(name) || hoistedVarNames.has(name) || paramNames.has(name)) {
      rootBlockedGuards.add(name);
    }
  }
  const invalidatedRootTargets = findInvalidatedRootTargets(fnNode, targetIdentNames, {
    allowTargetParams: isSignatureDispatch
  });
  const rootTargets = removeShadowed(new Set(targetIdentNames), invalidatedRootTargets);
  const rootSigCaller =
    sigCallerLocalName &&
    !rootDeclared.has(sigCallerLocalName) &&
    !hoistedVarNames.has(sigCallerLocalName) &&
    !paramNames.has(sigCallerLocalName)
      ? sigCallerLocalName
      : null;
  const hasLegitContainerParam =
    isSignatureDispatch &&
    fnNode?.params?.[0]?.type === 'ObjectPattern' &&
    fnNode.params[0].properties?.some(
      (p) => p.type === 'Property' && getPropertyKeyName(p) === 'container' && p.value?.type === 'Identifier' && p.value.name === 'container'
    );
  const hasLegitHelpersParam =
    isSignatureDispatch &&
    fnNode?.params?.[0]?.type === 'ObjectPattern' &&
    fnNode.params[0].properties?.some(
      (p) => p.type === 'Property' && getPropertyKeyName(p) === 'helpers' && p.value?.type === 'Identifier' && p.value.name === 'helpers'
    );
  const helpersShadowedOrMutated =
    !hasLegitHelpersParam ||
    rootDeclared.has('helpers') ||
    hoistedVarNames.has('helpers') ||
    collectNonGameEngineMutations(fnNode.body, new Set(['helpers'])).has('helpers');
  const rootHelperMutations = new Set();
  if (isSignatureDispatch) {
    // Analyze each root statement rather than the root BlockStatement so the root
    // destructuring declarations for renderChoiceGrid/renderPromptBar do not shadow themselves.
    for (const stmt of fnNode.body?.body || []) {
      for (const n of collectNonGameEngineMutations(stmt, STAGE_RENDER_HELPERS)) {
        rootHelperMutations.add(n);
      }
    }
  }
  const rootBlockedRender = new Set();
  const missingSigHelpers = [];
  for (const helperName of [...STAGE_RENDER_HELPERS, 'container']) {
    const shadowedByHoistedOrParam =
      hoistedVarNames.has(helperName) || (paramNames.has(helperName) && !(helperName === 'container' && hasLegitContainerParam));
    if (STAGE_RENDER_HELPERS.has(helperName) && isSignatureDispatch) {
      // Signature engines must bind renderChoiceGrid/renderPromptBar via `const`/`let` destructuring
      // from an unshadowed `helpers` parameter (parenthesized `(helpers)` allowed).
      const legitDestructure =
        !helpersShadowedOrMutated &&
        !shadowedByHoistedOrParam &&
        !rootHelperMutations.has(helperName) &&
        (fnNode?.body?.body || []).some(
          (stmt) =>
            stmt.type === 'VariableDeclaration' &&
            stmt.kind !== 'var' &&
            stmt.declarations?.some((d) => {
              const init = unwrapParens(d.init);
              return (
                init?.type === 'Identifier' &&
                init.name === 'helpers' &&
                d.id?.type === 'ObjectPattern' &&
                d.id.properties?.some(
                  (p) => p.type === 'Property' && getPropertyKeyName(p) === helperName && p.value?.type === 'Identifier' && p.value.name === helperName
                )
              );
            })
        );
      if (legitDestructure) continue;
      rootBlockedRender.add(helperName);
      missingSigHelpers.push(helperName);
      continue;
    }
    if (!rootDeclared.has(helperName) && !shadowedByHoistedOrParam) continue;
    rootBlockedRender.add(helperName);
  }
  visitStatementList(fnNode?.body?.body || [], rootTargets, rootSigCaller, rootBlockedRender, rootBlockedGuards, false);

  return { handlers, callsSignatureEngine, missingSigHelpers };
}

function parseSigTextEntriesFromAst(sigAst) {
  let objExpr = null;
  for (const stmt of sigAst.body || []) {
    const decl = stmt.type === 'ExportNamedDeclaration' ? stmt.declaration : stmt;
    if (decl?.type !== 'VariableDeclaration') continue;
    for (const d of decl.declarations || []) {
      if (d.id?.type === 'Identifier' && d.id.name === 'SIG_TEXT' && d.init?.type === 'ObjectExpression') {
        objExpr = d.init;
        break;
      }
    }
    if (objExpr) break;
  }
  if (!objExpr) return null;

  const result = {};
  for (const langProp of objExpr.properties || []) {
    if (langProp.type !== 'Property') continue;
    const langCode = getPropertyKeyName(langProp);
    if (!langCode || langProp.value?.type !== 'ObjectExpression') continue;
    const entries = {};
    for (const entryProp of langProp.value.properties || []) {
      if (entryProp.type !== 'Property') continue;
      const key = getPropertyKeyName(entryProp);
      if (!key) continue;
      entries[key] = getStaticStringValue(entryProp.value);
    }
    result[langCode] = entries;
  }
  return result;
}

function getValueAtPath(rootObj, dotPath) {
  let cur = rootObj;
  for (const part of dotPath.split('.')) {
    if (!cur || typeof cur !== 'object' || !(part in cur)) return undefined;
    cur = cur[part];
  }
  return cur;
}

function flattenKeys(obj, prefix = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return [];
  const out = [];
  for (const [key, value] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      out.push(...flattenKeys(value, full));
    } else {
      out.push(full);
    }
  }
  return out;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isInsideDir(baseDir, targetPath) {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(targetPath);
  return resolvedTarget.startsWith(resolvedBase + path.sep);
}

function readTextIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
}

function classifyUrlScheme(rawRef) {
  const ref = String(rawRef).trim();
  if (ref.startsWith('#')) return { kind: 'fragment', scheme: '#' };
  if (WINDOWS_DRIVE_RE.test(ref)) return { kind: 'windows-drive', scheme: ref.slice(0, 2) };
  const match = URI_SCHEME_RE.exec(ref);
  if (!match) return { kind: 'local', scheme: null };
  const scheme = match[1].toLowerCase() + ':';
  if (ALLOWED_NON_LOCAL_ASSET_SCHEMES.has(scheme)) {
    return { kind: 'allowed-external', scheme };
  }
  return { kind: 'unsupported-scheme', scheme };
}

function hasForbiddenTraversal(slashNorm) {
  if (slashNorm.includes('\0')) return true;
  if (slashNorm.split('/').some((seg) => seg === '..')) return true;
  if (slashNorm.includes('%')) {
    try {
      const decoded = decodeURIComponent(slashNorm).replace(/\\/g, '/');
      if (decoded.includes('\0') || decoded.split('/').some((seg) => seg === '..')) return true;
    } catch {
      return true;
    }
  }
  return false;
}

function normalizeAudioRelPath(rawUrl) {
  const slashNorm = String(rawUrl).trim().replace(/\\/g, '/');
  const stripped = slashNorm.replace(/^(?:\.\/|\/)+/, '');
  const normalized = path.posix.normalize(stripped);
  return { slashNorm, normalized };
}

function collectAudioTree(dirPath, rootBase = dirPath) {
  const files = [];
  const symlinks = [];
  if (!fs.existsSync(dirPath)) return { files, symlinks };

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    const rel = path.posix.normalize(path.relative(rootBase, full).replace(/\\/g, '/'));
    if (entry.isSymbolicLink()) {
      // Never recurse into symlinked directories; record them so unreferenced symlinks are surfaced.
      symlinks.push(rel);
    } else if (entry.isDirectory()) {
      const sub = collectAudioTree(full, rootBase);
      files.push(...sub.files);
      symlinks.push(...sub.symlinks);
    } else if (entry.isFile()) {
      files.push(rel);
    }
  }
  return { files, symlinks };
}

function collectFilesRecursive(dirPath, rootBase = dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full, rootBase));
    } else if (entry.isFile()) {
      const rel = path.posix.normalize(path.relative(rootBase, full).replace(/\\/g, '/'));
      results.push(rel);
    }
  }
  return results;
}

function verifyContainedRegularFile({ label, rawRef, baseDir, realBaseDir, candidatePath, baseLabel }) {
  if (!isInsideDir(baseDir, candidatePath)) {
    return { ok: false, error: `${label} resolves outside ${baseLabel}: '${rawRef}'.` };
  }
  let lstat;
  try {
    lstat = fs.lstatSync(candidatePath);
  } catch {
    return { ok: false, error: `Missing ${label}: '${rawRef}'.` };
  }
  let realTarget = candidatePath;
  if (realBaseDir) {
    try {
      realTarget = fs.realpathSync(candidatePath);
    } catch {
      return { ok: false, error: `${label} points to a broken symlink or unreadable file: '${rawRef}'.` };
    }
    if (!isInsideDir(realBaseDir, realTarget)) {
      return { ok: false, error: `${label} escapes ${baseLabel} via symlink: '${rawRef}'.` };
    }
  }
  let targetStat;
  try {
    targetStat = fs.statSync(realTarget);
  } catch {
    return { ok: false, error: `${label} points to an unreadable target: '${rawRef}'.` };
  }
  if (!targetStat.isFile() || (!lstat.isFile() && !lstat.isSymbolicLink())) {
    return { ok: false, error: `${label} does not point to a regular file: '${rawRef}'.` };
  }
  return { ok: true, lstat, realTarget, targetStat };
}

export async function runIntegrityAudit(rootDir) {
  const root = path.resolve(rootDir);
  const srcDir = path.join(root, 'src');
  const publicDir = path.join(root, 'public');
  const audioDir = path.join(publicDir, 'audio');

  const safeRealpath = (p) => {
    if (!fs.existsSync(p)) return null;
    try {
      return fs.realpathSync(p);
    } catch {
      return null;
    }
  };

  const realSrcDir = safeRealpath(srcDir);
  const realPublicDir = safeRealpath(publicDir);

  const failures = [];
  const warnings = [];
  const deferred = [];
  const infos = [];
  const oks = [];

  const fail = (msg) => failures.push(msg);
  const warn = (msg) => warnings.push(msg);
  const defer = (msg) => deferred.push(msg);
  const info = (msg) => infos.push(msg);
  const ok = (msg) => oks.push(msg);

  const importFromRoot = async (relPath) => {
    const full = path.join(root, relPath);
    if (!fs.existsSync(full)) return null;
    return import(pathToFileURL(full).href);
  };

  // Load core JS modules dynamically so fixtures in temp dirs work cleanly.
  let gamesMod = null;
  let catalogMod = null;
  let i18nMod = null;
  let beyondMod = null;
  let storiesMod = null;

  try {
    gamesMod = await importFromRoot('src/games.js');
    catalogMod = await importFromRoot('src/gameCatalogMeta.js');
    i18nMod = await importFromRoot('src/i18n.js');
    beyondMod = await importFromRoot('src/beyondScreen.js');
    storiesMod = await importFromRoot('src/stories.js');
  } catch (err) {
    fail(`Failed to import repository modules: ${err.message}`);
  }

  const enginesSrc = readTextIfExists(path.join(srcDir, 'engines.js'));
  const sigEnginesSrc = readTextIfExists(path.join(srcDir, 'signatureEngines.js'));

  let enginesAst = null;
  let sigAst = null;
  if (enginesSrc !== null) {
    try {
      enginesAst = parseModuleAst('src/engines.js', enginesSrc);
    } catch (err) {
      fail(err.message);
    }
  }
  if (sigEnginesSrc !== null) {
    try {
      sigAst = parseModuleAst('src/signatureEngines.js', sigEnginesSrc);
    } catch (err) {
      fail(err.message);
    }
  }

  // =========================================================================
  // A. Game engine & catalog integrity (AST-scoped dispatch checks via Vite parseSync)
  // =========================================================================
  if (!gamesMod || !catalogMod || enginesSrc === null || sigEnginesSrc === null) {
    fail('Missing required game catalog or engine files (games.js, gameCatalogMeta.js, engines.js, signatureEngines.js).');
  } else if (enginesAst && sigAst) {
    const { GAMES } = gamesMod;
    const { GAME_META } = catalogMod;

    let engineErrors = 0;

    const mountMatches = findTopLevelFunctionDeclarations(enginesAst, 'mountGame');
    let renderRoundFn = null;
    if (mountMatches.length !== 1) {
      fail(
        mountMatches.length === 0
          ? 'Could not locate top-level dispatch function mountGame() in src/engines.js.'
          : `Expected exactly 1 top-level mountGame() in src/engines.js, found ${mountMatches.length}.`
      );
      engineErrors++;
    } else {
      const renderMatches = findDirectNestedFunctionDeclarations(mountMatches[0], 'renderRound');
      if (renderMatches.length !== 1) {
        fail(
          renderMatches.length === 0
            ? 'Could not locate direct dispatch function mountGame() -> renderRound() in src/engines.js.'
            : `Expected exactly 1 direct renderRound() inside mountGame() in src/engines.js, found ${renderMatches.length}.`
        );
        engineErrors++;
      } else {
        renderRoundFn = renderMatches[0];
      }
    }

    const sigMatches = findTopLevelFunctionDeclarations(sigAst, 'runSignatureEngine');
    let sigFn = null;
    if (sigMatches.length !== 1) {
      fail(
        sigMatches.length === 0
          ? 'Could not locate top-level dispatch function runSignatureEngine() in src/signatureEngines.js.'
          : `Expected exactly 1 top-level runSignatureEngine() in src/signatureEngines.js, found ${sigMatches.length}.`
      );
      engineErrors++;
    } else {
      sigFn = sigMatches[0];
    }

    const sigImportLocalName = hasImportFromModule(enginesAst, 'runSignatureEngine', './signatureEngines.js');
    if (!sigImportLocalName) {
      fail('src/engines.js does not import runSignatureEngine from ./signatureEngines.js.');
      engineErrors++;
    }

    const baseTargetIdents = renderRoundFn ? findDirectEngineAliasInRenderRound(renderRoundFn) : new Set();
    if (renderRoundFn && baseTargetIdents.size === 0) {
      fail('Could not verify engine binding (const eng = game.engine) inside renderRound() in src/engines.js.');
      engineErrors++;
    }

    const sigTargetIdents = sigFn ? findSignatureEngineParamName(sigFn) : new Set();
    if (sigFn && sigTargetIdents.size === 0) {
      fail('Could not verify destructured engine parameter in runSignatureEngine() in src/signatureEngines.js.');
      engineErrors++;
    }

    const outerBlockedGuards = new Set();
    const topStmts = (enginesAst.body || []).map((s) =>
      s.type === 'ExportNamedDeclaration' || s.type === 'ExportDefaultDeclaration' ? s.declaration : s
    ).filter(Boolean);
    for (const stmt of enginesAst.body || []) {
      if (stmt.type !== 'ImportDeclaration') continue;
      for (const spec of stmt.specifiers || []) {
        const localName = spec.local?.name;
        if (localName && GUARD_IDENT_NAMES.has(localName)) outerBlockedGuards.add(localName);
      }
    }
    for (const n of collectBlockDeclaredNames(topStmts)) {
      if (GUARD_IDENT_NAMES.has(n)) outerBlockedGuards.add(n);
    }
    if (mountMatches.length === 1) {
      const mountFn = mountMatches[0];
      for (const p of mountFn.params || []) {
        for (const n of getPatternBoundNames(p)) {
          if (n === 'Boolean') outerBlockedGuards.add(n);
        }
      }
      for (const n of collectBlockDeclaredNames(mountFn.body?.body || [])) {
        if (GUARD_IDENT_NAMES.has(n)) outerBlockedGuards.add(n);
      }
      for (const d of collectHoistedVarDeclarations(mountFn)) {
        for (const n of getPatternBoundNames(d.id)) {
          if (GUARD_IDENT_NAMES.has(n)) outerBlockedGuards.add(n);
        }
      }
      // Track reachable reassignments of `game` or `Boolean` directly inside mountGame()
      // (collectNonGameEngineMutations skips nested functions like renderRound(), dead constant
      // branches like `if (false)`, and mutations targeting lexically shadowed block locals).
      for (const stmt of mountFn.body?.body || []) {
        if (stmt === renderRoundFn) continue;
        for (const n of collectNonGameEngineMutations(stmt, GUARD_IDENT_NAMES)) {
          outerBlockedGuards.add(n);
        }
      }
    }

    const baseAnalysis =
      renderRoundFn && baseTargetIdents.size > 0
        ? analyzeDispatchBody(renderRoundFn, baseTargetIdents, sigImportLocalName, { outerBlockedGuards })
        : { handlers: new Set(), callsSignatureEngine: false, missingSigHelpers: [] };
    const sigAnalysis =
      sigFn && sigTargetIdents.size > 0
        ? analyzeDispatchBody(sigFn, sigTargetIdents, null)
        : { handlers: new Set(), callsSignatureEngine: false, missingSigHelpers: [] };

    if (sigFn && sigTargetIdents.size > 0 && sigAnalysis.missingSigHelpers.length > 0) {
      for (const helperName of sigAnalysis.missingSigHelpers) {
        fail(`runSignatureEngine() in src/signatureEngines.js is missing a valid binding for required helper '${helperName}' from helpers.`);
        engineErrors++;
      }
    }

    const baseHandlers = baseAnalysis.handlers;
    const sigHandlers = sigAnalysis.handlers;

    if (!Array.isArray(GAMES) || GAMES.length === 0) {
      fail('GAMES catalog is missing or empty.');
      engineErrors++;
    } else {
      const seenIds = new Set();
      const engineToIds = new Map();

      if (!renderRoundFn || !baseAnalysis.callsSignatureEngine) {
        fail('src/engines.js does not dispatch to runSignatureEngine().');
        engineErrors++;
      }

      for (const game of GAMES) {
        if (game?.id === undefined || game?.id === null) {
          fail('Found a game entry without an id.');
          engineErrors++;
          continue;
        }
        if (seenIds.has(game.id)) {
          fail(`Duplicate game id detected: ${game.id}`);
          engineErrors++;
        }
        seenIds.add(game.id);

        if (typeof game.engine !== 'string' || !game.engine.trim()) {
          fail(`Game #${game.id} is missing a valid engine identifier.`);
          engineErrors++;
          continue;
        }

        if (!engineToIds.has(game.engine)) engineToIds.set(game.engine, []);
        engineToIds.get(game.engine).push(game.id);

        const isSig = Boolean(game.signature);
        if (isSig) {
          if (!sigHandlers.has(game.engine)) {
            fail(`Signature game #${game.id} ('${game.engine}') has no handler in src/signatureEngines.js.`);
            engineErrors++;
          }
          if (baseHandlers.has(game.engine)) {
            warn(`Signature game #${game.id} ('${game.engine}') also appears in src/engines.js dispatch.`);
          }
        } else {
          if (!GAME_META || !GAME_META[game.id]) {
            fail(`Standard game #${game.id} ('${game.engine}') is missing GAME_META[${game.id}] metadata.`);
            engineErrors++;
          }
          if (!baseHandlers.has(game.engine)) {
            fail(`Standard game #${game.id} ('${game.engine}') has no handler in src/engines.js.`);
            engineErrors++;
          }
          if (sigHandlers.has(game.engine)) {
            fail(`Standard game #${game.id} ('${game.engine}') conflicts with a handler in src/signatureEngines.js.`);
            engineErrors++;
          }
        }
      }

      // Report unexpected duplicate engine IDs as warning (not necessarily fatal if intentional reuse).
      for (const [engId, ids] of engineToIds.entries()) {
        if (ids.length > 1) {
          warn(`Engine '${engId}' is shared by multiple game IDs: [${ids.join(', ')}].`);
        }
      }

      // Warn on invalid beyondId references without failing CI on pre-existing catalog data.
      if (beyondMod && Array.isArray(beyondMod.BEYOND_SCREEN_ACTIVITIES)) {
        const beyondIds = new Set(beyondMod.BEYOND_SCREEN_ACTIVITIES.map((a) => a.id));
        const badRefs = GAMES.filter((g) => g.beyondId && !beyondIds.has(g.beyondId)).map(
          (g) => `#${g.id}->${g.beyondId}`
        );
        if (badRefs.length > 0) {
          warn(`Games referencing non-existent beyondId (falls back at runtime): ${badRefs.join(', ')}`);
        }
      }

      if (engineErrors === 0) {
        const sigCount = GAMES.filter((g) => g.signature).length;
        const stdCount = GAMES.length - sigCount;
        ok(`Game engine integrity passed: ${GAMES.length} games (${stdCount} standard, ${sigCount} signature), all handlers matched.`);
      }
    }
  }

  // =========================================================================
  // B. Localization integrity (8 required language variants)
  // =========================================================================
  let i18nErrors = 0;

  function validateSchemaValue(label, lang, itemPath, baseVal, targetVal, { isArrayElement = false, isTopLevelArray = false } = {}) {
    let errors = 0;
    if (typeof baseVal === 'string') {
      if (typeof targetVal !== 'string' || !targetVal.trim()) {
        if (isArrayElement) {
          fail(`${label} (${lang}) array '${itemPath}' must be a non-empty string.`);
        } else {
          fail(`${label} (${lang}) '${itemPath}' is missing or empty.`);
        }
        return 1;
      }
      return 0;
    }

    if (Array.isArray(baseVal)) {
      if (!Array.isArray(targetVal)) {
        if (isTopLevelArray) {
          fail(`${label} (${lang}) key '${itemPath}' must be an array.`);
        } else {
          fail(`${label} (${lang}) '${itemPath}' must be an array.`);
        }
        return 1;
      }
      if (targetVal.length === 0 && baseVal.length > 0) {
        if (isTopLevelArray) {
          fail(`${label} (${lang}) key '${itemPath}' array must not be empty.`);
        } else {
          fail(`${label} (${lang}) '${itemPath}' must be a non-empty array.`);
        }
        return 1;
      }
      if (isTopLevelArray && targetVal.length !== baseVal.length) {
        warn(`${label} (${lang}) array '${itemPath}' length ${targetVal.length} differs from ${SOURCE_LANG} (${baseVal.length}).`);
      }
      if (baseVal.length === 0) return 0;

      for (let idx = 0; idx < targetVal.length; idx++) {
        if (!Object.prototype.hasOwnProperty.call(targetVal, idx)) {
          fail(`${label} (${lang}) array '${itemPath}[${idx}]' is an empty sparse array slot.`);
          errors++;
          continue;
        }
        const el = targetVal[idx];
        const sample = idx < baseVal.length ? baseVal[idx] : baseVal[0];
        errors += validateSchemaValue(label, lang, `${itemPath}[${idx}]`, sample, el, {
          isArrayElement: true,
          isTopLevelArray: false
        });
      }
      return errors;
    }

    if (baseVal && typeof baseVal === 'object') {
      if (!targetVal || typeof targetVal !== 'object' || Array.isArray(targetVal)) {
        fail(`${label} (${lang}) ${isArrayElement ? `array '${itemPath}'` : `'${itemPath}'`} must be an object.`);
        return 1;
      }
      for (const [field, baseFieldVal] of Object.entries(baseVal)) {
        errors += validateSchemaValue(label, lang, `${itemPath}.${field}`, baseFieldVal, targetVal[field], {
          isArrayElement: false,
          isTopLevelArray: false
        });
      }
      return errors;
    }

    return 0;
  }

  function validateArrayValue(label, lang, keyPath, baseArr, targetArr) {
    return validateSchemaValue(label, lang, keyPath, baseArr, targetArr, {
      isArrayElement: false,
      isTopLevelArray: true
    });
  }

  function checkLanguageParity(label, mapObj) {
    if (!mapObj || typeof mapObj !== 'object') {
      fail(`${label} is missing or invalid.`);
      i18nErrors++;
      return;
    }
    const baseObj = mapObj[SOURCE_LANG];
    if (!baseObj || typeof baseObj !== 'object') {
      fail(`${label} is missing source language '${SOURCE_LANG}'.`);
      i18nErrors++;
      return;
    }
    const baseKeys = flattenKeys(baseObj);
    let labelErrors = 0;
    for (const lang of REQUIRED_LANGS) {
      const target = mapObj[lang];
      if (!target || typeof target !== 'object') {
        fail(`${label} is missing required language '${lang}'.`);
        labelErrors++;
        i18nErrors++;
        continue;
      }
      const targetKeys = flattenKeys(target);
      const missing = baseKeys.filter((k) => !targetKeys.includes(k));
      const extra = targetKeys.filter((k) => !baseKeys.includes(k));
      if (missing.length > 0) {
        fail(`${label} (${lang}) missing ${missing.length} key(s) vs ${SOURCE_LANG}: [${missing.join(', ')}]`);
        labelErrors++;
        i18nErrors++;
      }
      if (extra.length > 0) {
        warn(`${label} (${lang}) has ${extra.length} extra key(s) not in ${SOURCE_LANG}: [${extra.join(', ')}]`);
      }

      // Verify non-empty string values and array element schemas without enforcing identical wording.
      for (const keyPath of baseKeys) {
        if (missing.includes(keyPath)) continue;
        const baseVal = getValueAtPath(baseObj, keyPath);
        const targetVal = getValueAtPath(target, keyPath);
        if (typeof baseVal === 'string') {
          if (typeof targetVal !== 'string' || !targetVal.trim()) {
            fail(`${label} (${lang}) key '${keyPath}' is empty or whitespace-only.`);
            labelErrors++;
            i18nErrors++;
          }
        } else if (Array.isArray(baseVal)) {
          const arrErrs = validateArrayValue(label, lang, keyPath, baseVal, targetVal);
          labelErrors += arrErrs;
          i18nErrors += arrErrs;
        }
      }
    }
    if (labelErrors === 0) {
      ok(`${label}: all 8 required languages cover ${baseKeys.length} ${SOURCE_LANG} key(s).`);
    }
  }

  if (!i18nMod) {
    fail('Missing src/i18n.js module.');
    i18nErrors++;
  } else {
    const { LANGUAGES, UI_STRINGS, WELCOME_ROAD, PARENT_LEGAL, PLATFORM_STRINGS, GAME_CONTENT } = i18nMod;
    const registeredCodes = Array.isArray(LANGUAGES) ? LANGUAGES.map((l) => l.code) : [];
    const missingLangs = REQUIRED_LANGS.filter((c) => !registeredCodes.includes(c));
    if (missingLangs.length > 0) {
      fail(`LANGUAGES registry is missing required language code(s): [${missingLangs.join(', ')}]`);
      i18nErrors++;
    } else {
      ok(`LANGUAGES registry covers all ${REQUIRED_LANGS.length} required language variants.`);
    }

    checkLanguageParity('PLATFORM_STRINGS', PLATFORM_STRINGS);
    checkLanguageParity('UI_STRINGS', UI_STRINGS);
    checkLanguageParity('WELCOME_ROAD', WELCOME_ROAD);
    checkLanguageParity('PARENT_LEGAL', PARENT_LEGAL);
    checkLanguageParity('GAME_CONTENT', GAME_CONTENT);
  }

  // Check GAMES titles & skills coverage across the 8 required languages.
  if (gamesMod && Array.isArray(gamesMod.GAMES)) {
    let gameLocErrors = 0;
    for (const g of gamesMod.GAMES) {
      for (const lang of REQUIRED_LANGS) {
        if (typeof g.titles?.[lang] !== 'string' || !g.titles[lang].trim()) {
          fail(`Game #${g.id} missing title for '${lang}'.`);
          gameLocErrors++;
          i18nErrors++;
        }
        if (typeof g.skills?.[lang] !== 'string' || !g.skills[lang].trim()) {
          fail(`Game #${g.id} missing skill label for '${lang}'.`);
          gameLocErrors++;
          i18nErrors++;
        }
      }
    }
    if (gameLocErrors === 0) {
      ok(`All ${gamesMod.GAMES.length} games define non-empty titles and skills for all 8 languages.`);
    }
  }

  // Check STORIES titles and page texts across all 8 required languages.
  if (!storiesMod || !Array.isArray(storiesMod.STORIES) || storiesMod.STORIES.length === 0) {
    fail('STORIES collection in src/stories.js is missing, invalid, or empty.');
    i18nErrors++;
  } else {
    let storyErrors = 0;
    for (let sIdx = 0; sIdx < storiesMod.STORIES.length; sIdx++) {
      if (!Object.prototype.hasOwnProperty.call(storiesMod.STORIES, sIdx)) {
        fail(`STORIES entry at index ${sIdx} is an empty sparse array slot.`);
        storyErrors++;
        i18nErrors++;
        continue;
      }
      const story = storiesMod.STORIES[sIdx];
      if (!story || typeof story !== 'object') {
        fail(`Story at index ${sIdx} in src/stories.js is missing or invalid.`);
        storyErrors++;
        i18nErrors++;
        continue;
      }
      for (const lang of REQUIRED_LANGS) {
        if (typeof story.titles?.[lang] !== 'string' || !story.titles[lang].trim()) {
          fail(`Story '${story.id}' missing title for '${lang}'.`);
          storyErrors++;
          i18nErrors++;
        }
      }
      if (!Array.isArray(story.pages) || story.pages.length === 0) {
        fail(`Story '${story.id}' must define a non-empty pages array.`);
        storyErrors++;
        i18nErrors++;
      } else {
        for (let idx = 0; idx < story.pages.length; idx++) {
          if (!Object.prototype.hasOwnProperty.call(story.pages, idx)) {
            fail(`Story '${story.id}' page ${idx + 1} is an empty sparse array slot.`);
            storyErrors++;
            i18nErrors++;
            continue;
          }
          const page = story.pages[idx];
          for (const lang of REQUIRED_LANGS) {
            const text = page?.text?.[lang] ?? page?.[lang];
            if (typeof text !== 'string' || !text.trim()) {
              fail(`Story '${story.id}' page ${idx + 1} missing text for '${lang}'.`);
              storyErrors++;
              i18nErrors++;
            }
          }
        }
      }
    }
    if (storyErrors === 0) {
      ok(`All ${storiesMod.STORIES.length} stories cover all 8 required languages.`);
    }
  }

  // Check BEYOND_SCREEN_ACTIVITIES content parity across all 8 required languages.
  if (
    !beyondMod ||
    !Array.isArray(beyondMod.BEYOND_SCREEN_ACTIVITIES) ||
    beyondMod.BEYOND_SCREEN_ACTIVITIES.length === 0
  ) {
    fail('BEYOND_SCREEN_ACTIVITIES collection in src/beyondScreen.js is missing, invalid, or empty.');
    i18nErrors++;
  } else {
    let beyondErrors = 0;
    for (let aIdx = 0; aIdx < beyondMod.BEYOND_SCREEN_ACTIVITIES.length; aIdx++) {
      if (!Object.prototype.hasOwnProperty.call(beyondMod.BEYOND_SCREEN_ACTIVITIES, aIdx)) {
        fail(`BEYOND_SCREEN_ACTIVITIES entry at index ${aIdx} is an empty sparse array slot.`);
        beyondErrors++;
        i18nErrors++;
        continue;
      }
      const act = beyondMod.BEYOND_SCREEN_ACTIVITIES[aIdx];
      if (!act || typeof act !== 'object') {
        fail(`BEYOND_SCREEN_ACTIVITIES entry at index ${aIdx} is missing or invalid.`);
        beyondErrors++;
        i18nErrors++;
        continue;
      }
      const before = i18nErrors;
      checkLanguageParity(`BEYOND_SCREEN_ACTIVITIES[${act.id}]`, act.content);
      if (i18nErrors > before) beyondErrors++;
    }
    if (beyondErrors === 0) {
      info(`Verified 8-language coverage across ${beyondMod.BEYOND_SCREEN_ACTIVITIES.length} beyond-screen activities.`);
    }
  }

  // Check SIG_TEXT inside src/signatureEngines.js via AST (missing/empty = FAIL, extra = WARN).
  if (sigAst) {
    const sigTextEntries = parseSigTextEntriesFromAst(sigAst);
    if (!sigTextEntries || !sigTextEntries[SOURCE_LANG]) {
      fail(`Could not parse SIG_TEXT['${SOURCE_LANG}'] in src/signatureEngines.js.`);
      i18nErrors++;
    } else {
      const baseKeys = Object.keys(sigTextEntries[SOURCE_LANG]);
      let sigTextErrors = 0;
      for (const lang of REQUIRED_LANGS) {
        const targetMap = sigTextEntries[lang];
        if (!targetMap) {
          fail(`SIG_TEXT is missing required language '${lang}'.`);
          sigTextErrors++;
          i18nErrors++;
          continue;
        }
        const targetKeys = Object.keys(targetMap);
        const missing = baseKeys.filter((k) => !targetKeys.includes(k));
        const extra = targetKeys.filter((k) => !baseKeys.includes(k));
        if (missing.length > 0) {
          fail(`SIG_TEXT (${lang}) missing ${missing.length} key(s) vs ${SOURCE_LANG}: [${missing.join(', ')}]`);
          sigTextErrors++;
          i18nErrors++;
        }
        if (extra.length > 0) {
          warn(`SIG_TEXT (${lang}) has ${extra.length} extra key(s) not in ${SOURCE_LANG}: [${extra.join(', ')}]`);
        }
        for (const k of baseKeys) {
          if (missing.includes(k)) continue;
          if (typeof targetMap[k] !== 'string' || !targetMap[k].trim()) {
            fail(`SIG_TEXT (${lang}) key '${k}' is empty or whitespace-only.`);
            sigTextErrors++;
            i18nErrors++;
          }
        }
      }
      if (sigTextErrors === 0) {
        ok(`SIG_TEXT: all 8 required languages cover ${baseKeys.length} ${SOURCE_LANG} key(s).`);
      }
    }
  }

  // =========================================================================
  // C. Audio manifest integrity (strictly confined to public/audio/)
  // =========================================================================
  const manifestPath = path.join(srcDir, 'audioManifest.json');
  const rawManifest = readTextIfExists(manifestPath);
  if (rawManifest === null) {
    fail('Missing src/audioManifest.json.');
  } else {
    let manifest = null;
    try {
      manifest = JSON.parse(rawManifest);
    } catch (err) {
      fail(`src/audioManifest.json is invalid JSON: ${err.message}`);
    }

    if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
      fail('src/audioManifest.json must be a JSON object mapping "<prefix>::<text>" to relative audio paths.');
    } else {
      const entries = Object.entries(manifest);
      let audioErrors = 0;
      const countByPrefix = {};
      const referencedRealRel = new Set();
      const referencedLinkRels = new Set();
      const targetToKeys = new Map();
      let realAudioDir = null;
      let audioDirValid = false;
      const audioDirLstat = fs.lstatSync(audioDir, { throwIfNoEntry: false });
      if (audioDirLstat) {
        if (!realPublicDir) {
          fail('Cannot resolve real path of public/ directory.');
          audioErrors++;
        } else {
          try {
            realAudioDir = fs.realpathSync(audioDir);
          } catch (err) {
            fail(`public/audio/ is a broken symlink or unreadable: ${err.message}`);
            audioErrors++;
            realAudioDir = null;
          }
          if (realAudioDir) {
            if (!isInsideDir(realPublicDir, realAudioDir)) {
              fail(`public/audio/ resolves outside public/ (symlink escape): '${realAudioDir}'.`);
              audioErrors++;
              realAudioDir = null;
            } else {
              let audioStat = null;
              try {
                audioStat = fs.statSync(realAudioDir);
              } catch (err) {
                fail(`Cannot stat public/audio/: ${err.message}`);
                audioErrors++;
              }
              if (audioStat && !audioStat.isDirectory()) {
                fail('public/audio/ does not resolve to a directory.');
                audioErrors++;
                realAudioDir = null;
              } else if (audioStat) {
                audioDirValid = true;
                if (audioDirLstat.isSymbolicLink()) {
                  warn('public/audio/ is a symbolic link resolving inside public/.');
                }
              }
            }
          }
        }
      }

      const skipAudioEntries = Boolean(audioDirLstat && !audioDirValid);
      for (const [key, rawUrl] of skipAudioEntries ? [] : entries) {
        const sepIdx = key.indexOf('::');
        const prefix = sepIdx > 0 ? key.slice(0, sepIdx).trim() : '';
        const phrase = sepIdx > 0 ? key.slice(sepIdx + 2).trim() : '';
        if (!prefix || !phrase) {
          fail(`Malformed audioManifest.json key: '${key}' (expected '<prefix>::<text>').`);
          audioErrors++;
          continue;
        }
        countByPrefix[prefix] = (countByPrefix[prefix] || 0) + 1;

        if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
          fail(`Malformed audioManifest.json value for '${key}': expected non-empty path string.`);
          audioErrors++;
          continue;
        }
        const trimmedUrl = rawUrl.trim();
        if (trimmedUrl.includes('\0')) {
          fail(`Malformed audioManifest.json value for '${key}': contains null byte.`);
          audioErrors++;
          continue;
        }

        // Reject all URI schemes (https:, http:, file:, data:, javascript:, C:, etc.) in audioManifest.json.
        const schemeInfo = classifyUrlScheme(trimmedUrl);
        if (schemeInfo.kind !== 'local') {
          fail(
            `audioManifest.json entry '${key}' uses unsupported URL scheme or absolute drive '${schemeInfo.scheme}': '${rawUrl}'.`
          );
          audioErrors++;
          continue;
        }

        const { slashNorm, normalized: rel } = normalizeAudioRelPath(trimmedUrl);
        // Reject explicit or percent-encoded traversal segments (e.g. '..', 'audio/../manifest.webmanifest').
        if (hasForbiddenTraversal(slashNorm)) {
          fail(`audioManifest.json entry '${key}' contains forbidden path traversal: '${rawUrl}'.`);
          audioErrors++;
          continue;
        }

        const resolved = path.resolve(publicDir, rel);
        if (!isInsideDir(audioDir, resolved)) {
          fail(`audioManifest.json entry '${key}' resolves outside public/audio/: '${rawUrl}'.`);
          audioErrors++;
          continue;
        }

        const check = verifyContainedRegularFile({
          label: `audioManifest.json entry '${key}'`,
          rawRef: rawUrl,
          baseDir: audioDir,
          realBaseDir: realAudioDir,
          candidatePath: resolved,
          baseLabel: 'public/audio/'
        });
        if (!check.ok) {
          fail(
            check.error.startsWith('Missing ')
              ? `Missing audio file referenced by audioManifest.json: '${key}' -> '${rawUrl}'.`
              : check.error
          );
          audioErrors++;
          continue;
        }

        // Use the canonical real target path for orphan and duplicate-reference tracking so
        // valid internal symlinks credit the real audio file they point to.
        const canonicalRel = realAudioDir
          ? path.posix.normalize('audio/' + path.relative(realAudioDir, check.realTarget).replace(/\\/g, '/'))
          : rel;
        referencedRealRel.add(canonicalRel);
        // Record leaf, intermediate symlinked subdirectories, and all internal symlink-chain hops
        // (including intermediate symlinked directories inside symlink targets) strictly inside public/audio/.
        const recordLinkRel = (fullPath) => {
          if (isInsideDir(audioDir, fullPath)) {
            referencedLinkRels.add(path.posix.normalize('audio/' + path.relative(audioDir, fullPath).replace(/\\/g, '/')));
          } else if (isInsideDir(realAudioDir, fullPath)) {
            referencedLinkRels.add(path.posix.normalize('audio/' + path.relative(realAudioDir, fullPath).replace(/\\/g, '/')));
          }
        };
        const recordInternalSymlinkChain = (startFull) => {
          if (!realAudioDir) return;
          const visited = new Set();
          // Exceeds platform SYMLOOP_MAX (e.g. Linux 40, macOS 32) so every OS-resolvable chain completes
          // while still bounding pathological inputs alongside `visited` cycle tracking.
          const MAX_SYMLINK_EXPANSIONS = 128;
          let expansions = 0;

          const startBase = isInsideDir(audioDir, startFull)
            ? audioDir
            : isInsideDir(realAudioDir, startFull)
              ? realAudioDir
              : null;
          if (!startBase) return;
          const startRel = path.relative(startBase, startFull);
          if (!startRel) return;

          let resolved = startBase;
          const queue = startRel.split(path.sep);
          while (queue.length > 0) {
            const seg = queue.shift();
            if (!seg || seg === '.') continue;
            if (seg === '..') {
              resolved = path.dirname(resolved);
              continue;
            }
            const next = path.join(resolved, seg);
            // Never inspect symlink metadata outside public/audio/ (or its canonical realpath).
            if (!isInsideDir(audioDir, next) && !isInsideDir(realAudioDir, next)) {
              resolved = next;
              continue;
            }
            const st = fs.lstatSync(next, { throwIfNoEntry: false });
            if (!st) return;
            if (!st.isSymbolicLink()) {
              resolved = next;
              continue;
            }
            if (visited.has(next) || expansions >= MAX_SYMLINK_EXPANSIONS) return;
            visited.add(next);
            expansions++;
            let linkReal = null;
            let linkTarget = null;
            try {
              linkReal = fs.realpathSync(next);
              if (!isInsideDir(realAudioDir, linkReal)) return;
              recordLinkRel(next);
              linkTarget = fs.readlinkSync(next);
            } catch {
              return;
            }
            const targetParts = linkTarget.split(/[\\/]+/);
            if (path.isAbsolute(linkTarget)) {
              resolved = path.parse(linkTarget).root;
              queue.unshift(...targetParts.filter(Boolean));
            } else {
              queue.unshift(...targetParts);
            }
          }
        };
        const relParts = rel.split('/');
        for (let k = 2; k <= relParts.length; k++) {
          const prefixRel = relParts.slice(0, k).join('/');
          const prefixFull = path.resolve(publicDir, prefixRel);
          const prefixStat = fs.lstatSync(prefixFull, { throwIfNoEntry: false });
          if (prefixStat && prefixStat.isSymbolicLink()) {
            referencedLinkRels.add(prefixRel);
            recordInternalSymlinkChain(prefixFull);
          }
        }
        if (!targetToKeys.has(canonicalRel)) targetToKeys.set(canonicalRel, []);
        targetToKeys.get(canonicalRel).push(key);
      }

      // Report duplicate target references (multiple keys -> same canonical real file) as warnings.
      const duplicates = [...targetToKeys.entries()].filter(([, ks]) => ks.length > 1);
      if (duplicates.length > 0) {
        warn(
          `Found ${duplicates.length} audio file(s) referenced by multiple manifest keys: ` +
            duplicates
              .slice(0, 5)
              .map(([file, ks]) => `${file} (${ks.length})`)
              .join(', ')
        );
      }

      // Report intentionally TTS-only languages vs legacyAudio prefixes from LANGUAGES.
      if (!skipAudioEntries && i18nMod && Array.isArray(i18nMod.LANGUAGES)) {
        const ttsOnly = i18nMod.LANGUAGES.filter((l) => !l.legacyAudio).map((l) => l.code);
        if (ttsOnly.length > 0) {
          info(`Intentionally TTS-only languages (legacyAudio: null, not required in audioManifest.json): ${ttsOnly.join(', ')}`);
        }
        for (const l of i18nMod.LANGUAGES) {
          if (l.legacyAudio && !countByPrefix[l.legacyAudio]) {
            warn(`Language '${l.code}' defines legacyAudio='${l.legacyAudio}' but has 0 entries in audioManifest.json.`);
          }
        }
      }

      // Report unreferenced regular files AND unreferenced symlinks under public/audio/.
      if (audioDirValid) {
        const { files: diskFiles, symlinks: diskSymlinks } = collectAudioTree(audioDir, publicDir);
        const orphansByDir = {};
        let orphanTotal = 0;
        for (const rel of diskFiles) {
          if (!referencedRealRel.has(rel)) {
            orphanTotal++;
            const sub = rel.split('/')[1] || '(root)';
            orphansByDir[sub] = (orphansByDir[sub] || 0) + 1;
          }
        }
        if (orphanTotal > 0) {
          warn(`Found ${orphanTotal} unreferenced file(s) in public/audio/ not listed in audioManifest.json: ${JSON.stringify(orphansByDir)}`);
        }

        const unrefSymlinks = [];
        for (const symRel of diskSymlinks) {
          const symFull = path.resolve(publicDir, symRel);
          let symReal = null;
          try {
            symReal = fs.realpathSync(symFull);
          } catch (err) {
            fail(`Unreferenced symlink in public/audio/ is broken or circular: '${symRel}' (${err.code || err.message}).`);
            audioErrors++;
            continue;
          }
          if (!realAudioDir || !isInsideDir(realAudioDir, symReal)) {
            fail(`Unreferenced symlink in public/audio/ escapes public/audio/: '${symRel}' -> '${symReal}'.`);
            audioErrors++;
            continue;
          }
          if (!referencedLinkRels.has(symRel)) {
            unrefSymlinks.push(symRel);
          }
        }
        if (unrefSymlinks.length > 0) {
          warn(
            `Found ${unrefSymlinks.length} unreferenced symlink(s) in public/audio/: [${unrefSymlinks.slice(0, 5).join(', ')}]`
          );
        }
      }

      info(`audioManifest.json entry counts by prefix: ${JSON.stringify(countByPrefix)}`);
      if (audioErrors === 0) {
        ok(`All ${entries.length} audioManifest.json entries are valid and resolve inside public/audio/.`);
      }
    }
  }

  // =========================================================================
  // D. Application asset & offline-font integrity (with realpath containment)
  // =========================================================================
  let assetErrors = 0;

  function validateLocalAssetRef({ label, rawRef, allowRootRelative = false, allowSrcBase = false }) {
    const ref = String(rawRef).trim();
    if (!ref) return;
    if (ref.includes('\0')) {
      fail(`${label} contains null byte: '${rawRef}'.`);
      assetErrors++;
      return;
    }

    const schemeInfo = classifyUrlScheme(ref);
    if (schemeInfo.kind === 'fragment' || schemeInfo.kind === 'allowed-external') {
      return;
    }
    if (schemeInfo.kind !== 'local') {
      fail(`${label} uses unsupported URL scheme '${schemeInfo.scheme}': '${rawRef}'.`);
      assetErrors++;
      return;
    }

    const slashNorm = ref.replace(/\\/g, '/');
    if (hasForbiddenTraversal(slashNorm)) {
      fail(`${label} contains forbidden path traversal: '${rawRef}'.`);
      assetErrors++;
      return;
    }

    if (allowSrcBase) {
      const srcCandidate = path.resolve(srcDir, slashNorm);
      if (fs.existsSync(srcCandidate) || fs.lstatSync(srcCandidate, { throwIfNoEntry: false })) {
        const res = verifyContainedRegularFile({
          label,
          rawRef,
          baseDir: srcDir,
          realBaseDir: realSrcDir,
          candidatePath: srcCandidate,
          baseLabel: 'src/'
        });
        if (!res.ok) {
          fail(res.error);
          assetErrors++;
        }
        return;
      }
    }

    if (allowRootRelative && slashNorm.startsWith('/')) {
      const rel = path.posix.normalize(slashNorm.replace(/^\/+/, ''));
      const rootCandidate = path.resolve(root, rel);
      const pubCandidate = path.resolve(publicDir, rel);
      const pubEntryExists = Boolean(fs.lstatSync(pubCandidate, { throwIfNoEntry: false }));
      const rootEntryExists = Boolean(fs.lstatSync(rootCandidate, { throwIfNoEntry: false }));

      if (pubEntryExists) {
        const res = verifyContainedRegularFile({
          label,
          rawRef,
          baseDir: publicDir,
          realBaseDir: realPublicDir,
          candidatePath: pubCandidate,
          baseLabel: 'public/'
        });
        if (!res.ok) {
          fail(res.error);
          assetErrors++;
        }
        return;
      }
      if (rel === 'src' || rel.startsWith('src/')) {
        const res = verifyContainedRegularFile({
          label,
          rawRef,
          baseDir: srcDir,
          realBaseDir: realSrcDir,
          candidatePath: rootCandidate,
          baseLabel: 'src/'
        });
        if (!res.ok) {
          fail(res.error);
          assetErrors++;
        }
        return;
      }
      if (rootEntryExists) {
        fail(`${label} resolves outside permitted asset directories (public/, src/): '${rawRef}'.`);
        assetErrors++;
        return;
      }
      fail(`Missing local asset referenced in ${label}: '${rawRef}'.`);
      assetErrors++;
      return;
    }

    const rel = path.posix.normalize(slashNorm.replace(/^(?:\.\/|\/)+/, ''));
    const pubCandidate = path.resolve(publicDir, rel);
    const res = verifyContainedRegularFile({
      label,
      rawRef,
      baseDir: publicDir,
      realBaseDir: realPublicDir,
      candidatePath: pubCandidate,
      baseLabel: 'public/'
    });
    if (!res.ok) {
      fail(res.error);
      assetErrors++;
    }
  }

  const indexHtmlPath = path.join(root, 'index.html');
  const indexHtml = readTextIfExists(indexHtmlPath);
  if (indexHtml === null) {
    fail('Missing index.html.');
    assetErrors++;
  } else {
    if (GOOGLE_FONTS_RE.test(indexHtml)) {
      fail('index.html references removed external Google Fonts (fonts.googleapis.com / fonts.gstatic.com).');
      assetErrors++;
    } else {
      ok('index.html contains no external Google Fonts references.');
    }

    for (const m of indexHtml.matchAll(/<(?:link|script)\b[^>]*\b(?:href|src)=["']([^"']+)["']/gi)) {
      validateLocalAssetRef({
        label: 'index.html asset',
        rawRef: m[1],
        allowRootRelative: true
      });
    }
  }

  const webManifestPath = path.join(publicDir, 'manifest.webmanifest');
  const rawWebManifest = readTextIfExists(webManifestPath);
  if (rawWebManifest === null) {
    fail('Missing public/manifest.webmanifest.');
    assetErrors++;
  } else {
    const beforeManifestErrors = assetErrors;
    try {
      const webManifest = JSON.parse(rawWebManifest);
      if (Array.isArray(webManifest.icons)) {
        for (const icon of webManifest.icons) {
          const src = typeof icon?.src === 'string' ? icon.src.trim() : '';
          if (!src) continue;
          validateLocalAssetRef({
            label: 'public/manifest.webmanifest icon',
            rawRef: src,
            allowRootRelative: false
          });
        }
      }
      if (assetErrors === beforeManifestErrors) {
        ok('public/manifest.webmanifest is valid JSON and local icon references exist.');
      }
    } catch (err) {
      fail(`public/manifest.webmanifest is invalid JSON: ${err.message}`);
      assetErrors++;
    }
  }

  const cssSrc = readTextIfExists(path.join(srcDir, 'style.css'));
  if (cssSrc !== null) {
    if (GOOGLE_FONTS_RE.test(cssSrc)) {
      fail('src/style.css references removed external Google Fonts (fonts.googleapis.com / fonts.gstatic.com).');
      assetErrors++;
    } else {
      ok('src/style.css contains no external Google Fonts references.');
    }
    for (const m of cssSrc.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/gi)) {
      validateLocalAssetRef({
        label: 'src/style.css url()',
        rawRef: m[1],
        allowSrcBase: true
      });
    }
  }

  const mainSrc = readTextIfExists(path.join(srcDir, 'main.js'));
  if (mainSrc !== null) {
    for (const m of mainSrc.matchAll(/BASE_URL\s*\)?\s*\|\|\s*['"]\/['"]\s*\}\s*([^"'`\s<>]+)/g)) {
      const rawRef = m[1];
      const schemeInfo = classifyUrlScheme(rawRef);
      if (schemeInfo.kind !== 'local') {
        fail(`Public asset referenced via BASE_URL in src/main.js uses unsupported scheme '${schemeInfo.scheme}': '${rawRef}'.`);
        assetErrors++;
        continue;
      }
      const slashNorm = rawRef.replace(/\\/g, '/');
      if (hasForbiddenTraversal(slashNorm)) {
        fail(`Public asset referenced via BASE_URL in src/main.js contains forbidden path traversal: '${rawRef}'.`);
        assetErrors++;
        continue;
      }
      const rel = path.posix.normalize(slashNorm.replace(/^\/+/, ''));
      const target = path.resolve(publicDir, rel);
      const res = verifyContainedRegularFile({
        label: `public asset referenced via BASE_URL in src/main.js`,
        rawRef: rel,
        baseDir: publicDir,
        realBaseDir: realPublicDir,
        candidatePath: target,
        baseLabel: 'public/'
      });
      if (!res.ok) {
        fail(
          res.error.startsWith('Missing ')
            ? `Missing public asset referenced via BASE_URL in src/main.js: '${rel}'.`
            : res.error
        );
        assetErrors++;
      }
    }
  }

  if (assetErrors === 0) {
    ok('Application local asset and offline-font checks passed.');
  }

  // =========================================================================
  // E. Deferred security issues (explicit non-failing warnings until Firebase)
  // =========================================================================
  const i18nPlatformSrc = readTextIfExists(path.join(srcDir, 'i18nPlatform.js')) || '';
  const mainText = mainSrc || '';
  const storeSrc = readTextIfExists(path.join(srcDir, 'store.js')) || '';

  const mainDemoMatches = [...mainText.matchAll(new RegExp(escapeRegExp('246810'), 'g'))].length;
  const i18nDemoMatches = [...i18nPlatformSrc.matchAll(new RegExp(escapeRegExp('246810'), 'g'))].length;
  if (mainDemoMatches > 0 || i18nDemoMatches > 0) {
    defer(
      `Hardcoded demo verification code '246810' still present (main.js: ${mainDemoMatches}, i18nPlatform.js: ${i18nDemoMatches}) — deferred to Firebase Authentication phase.`
    );
  } else {
    ok("No hardcoded '246810' demo verification code found.");
  }

  const btoaMatches = [...storeSrc.matchAll(/password_hash\s*[:=].*\bbtoa\s*\(|\bbtoa\s*\(\s*unescape\s*\(\s*encodeURIComponent/g)].length;
  if (btoaMatches > 0) {
    defer(
      `Reversible Base64 password encoding (btoa) still present in src/store.js (${btoaMatches} occurrence(s)) — deferred to Firebase Authentication phase.`
    );
  } else {
    ok('No reversible btoa() password encoding detected in src/store.js.');
  }

  const allSrcFiles = collectFilesRecursive(srcDir, srcDir).filter((f) => f.endsWith('.js'));
  let usesFirebaseAuth = false;
  let usesAppCheck = false;
  for (const rel of allSrcFiles) {
    const content = readTextIfExists(path.join(srcDir, rel)) || '';
    const importsFirebaseAuth = content.includes("from 'firebase/auth'") || content.includes('from "firebase/auth"');
    const authFlowMethods = [
      'createUserWithEmailAndPassword',
      'signInWithEmailAndPassword',
      'onAuthStateChanged',
      'sendEmailVerification',
      'sendPasswordResetEmail'
    ];
    const invokesFirebaseAuthFlow = authFlowMethods.some((method) => content.includes(method + '('));
    if (importsFirebaseAuth && invokesFirebaseAuthFlow) usesFirebaseAuth = true;
    if (/from\s+['"]firebase\/app-check['"]/.test(content)) usesAppCheck = true;
  }
  const hasFirestoreRules = fs.existsSync(path.join(root, 'firestore.rules'));
  if (!usesFirebaseAuth) {
    defer('Firebase Authentication is not yet integrated — deferred to Firebase phase.');
  }
  if (!hasFirestoreRules) {
    defer('Cloud Firestore Security Rules (firestore.rules) not yet present — deferred to Firebase phase.');
  }
  if (!usesAppCheck) {
    defer('Firebase App Check is not yet integrated — deferred to Firebase phase.');
  }

  // Output summary
  for (const msg of oks) console.log(`[OK]   ${msg}`);
  for (const msg of infos) console.log(`[INFO] ${msg}`);
  for (const msg of warnings) console.warn(`[WARN] ${msg}`);
  for (const msg of deferred) console.warn(`[WARN][DEFERRED] ${msg}`);
  for (const msg of failures) console.error(`[FAIL] ${msg}`);

  console.log(
    `\nIntegrity summary: ${oks.length} ok, ${warnings.length} warning(s), ${deferred.length} deferred security warning(s), ${failures.length} failure(s).`
  );

  return {
    ok: failures.length === 0,
    oks,
    infos,
    warnings,
    deferred,
    failures
  };
}

// Execute when run directly from CLI
const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  let targetRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const rootArgIdx = process.argv.indexOf('--root');
  if (rootArgIdx !== -1 && process.argv[rootArgIdx + 1]) {
    targetRoot = path.resolve(process.argv[rootArgIdx + 1]);
  }
  const result = await runIntegrityAudit(targetRoot);
  process.exit(result.ok ? 0 : 1);
}
