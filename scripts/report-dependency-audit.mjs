import { spawnSync } from 'node:child_process';

function runAudit(args, label) {
  const result = spawnSync('npm', ['audit', '--json', ...args], {
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
    timeout: 120_000
  });
  if (result.error) throw result.error;
  let report;
  try {
    report = JSON.parse(result.stdout || '{}');
  } catch {
    throw new Error(`npm audit did not return valid JSON for ${label}: ${String(result.stderr || result.stdout).slice(0, 1000)}`);
  }

  if (report.error || !report.metadata?.vulnerabilities) {
    throw new Error(`npm audit could not produce a valid vulnerability inventory for ${label}: ${JSON.stringify(report.error || report).slice(0, 1000)}`);
  }
  const counts = report.metadata.vulnerabilities;
  console.log(`\nDependency audit — ${label}`);
  console.log(`Total: ${counts.total ?? 0}; critical: ${counts.critical ?? 0}; high: ${counts.high ?? 0}; moderate: ${counts.moderate ?? 0}; low: ${counts.low ?? 0}`);

  for (const [name, vulnerability] of Object.entries(report.vulnerabilities || {})) {
    const via = (vulnerability.via || []).map((item) => {
      if (typeof item === 'string') return item;
      return `${item.title || item.name || 'Advisory'} (${item.range || 'range unspecified'})`;
    });
    console.log(JSON.stringify({
      package: name,
      severity: vulnerability.severity,
      direct: vulnerability.isDirect,
      range: vulnerability.range,
      via,
      fixAvailable: vulnerability.fixAvailable ?? null
    }));
  }
  return { counts, vulnerabilities: report.vulnerabilities || {} };
}

const full = runAudit([], 'root application — all dependencies');
const production = runAudit(['--omit=dev'], 'root application — production dependencies');
const functionsFull = runAudit(['--prefix', 'functions'], 'Firebase Functions — all dependencies');
const functionsProduction = runAudit(['--prefix', 'functions', '--omit=dev'], 'Firebase Functions — production dependencies');
console.log('\nAudit inventory completed. Any reported vulnerability in either dependency tree fails this security gate.');
console.log(JSON.stringify({
  root: { all: full.counts, production: production.counts },
  functions: { all: functionsFull.counts, production: functionsProduction.counts },
  vulnerablePackageEntries: {
    rootAll: Object.keys(full.vulnerabilities).length,
    rootProduction: Object.keys(production.vulnerabilities).length,
    functionsAll: Object.keys(functionsFull.vulnerabilities).length,
    functionsProduction: Object.keys(functionsProduction.vulnerabilities).length
  }
}, null, 2));

const totalFindings = [full, production, functionsFull, functionsProduction]
  .reduce((sum, audit) => sum + (audit.counts.total ?? 0), 0);
if (totalFindings > 0) {
  console.error(`Dependency security gate failed: ${totalFindings} vulnerability finding(s) across the four audit scopes.`);
  process.exitCode = 1;
} else {
  console.log('Dependency security gate passed: zero findings across all four audit scopes.');
}
