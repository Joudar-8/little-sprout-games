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

  const counts = report.metadata?.vulnerabilities || {};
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

const full = runAudit([], 'all dependencies');
const production = runAudit(['--omit=dev'], 'production dependencies');
console.log('\nAudit inventory completed. Findings are reported without failing the build; remediation is tracked separately.');
console.log(JSON.stringify({
  all: full.counts,
  production: production.counts,
  packageCount: Object.keys(full.vulnerabilities).length,
  productionPackageCount: Object.keys(production.vulnerabilities).length
}, null, 2));
