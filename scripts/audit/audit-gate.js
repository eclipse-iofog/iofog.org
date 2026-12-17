#!/usr/bin/env node
/**
 * Audit gate (D8.1e). Fails when npm audit reports any advisory that is not
 * in scripts/audit/audit-allowlist.json, or when an allowlist entry has expired.
 * Allowlist entries are only for build-time tools whose code never ships to readers.
 *
 * Usage: node scripts/audit/audit-gate.js [--json <file>]   (--json reads a saved `npm audit --json`)
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const MAX_DAYS = 90;
const allowPath = path.join(__dirname, 'audit-allowlist.json');
const allow = JSON.parse(fs.readFileSync(allowPath, 'utf8')).entries || [];

function readAudit() {
  const i = process.argv.indexOf('--json');
  if (i > -1) return JSON.parse(fs.readFileSync(process.argv[i + 1], 'utf8'));
  try {
    return JSON.parse(execFileSync('npm', ['audit', '--json'], { encoding: 'utf8', maxBuffer: 64 << 20 }));
  } catch (e) {
    // npm audit exits 1 when it finds advisories; the JSON is still on stdout.
    if (e.stdout) return JSON.parse(e.stdout);
    throw e;
  }
}

const today = new Date().toISOString().slice(0, 10);
const errors = [];

// Check the allowlist itself.
for (const a of allow) {
  if (!/^GHSA-[\w]{4}-[\w]{4}-[\w]{4}$/.test(a.id || '')) errors.push(`allowlist: bad id ${JSON.stringify(a.id)}`);
  if (!a.package || !a.reason) errors.push(`allowlist: ${a.id} needs package and reason`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.expires || '')) errors.push(`allowlist: ${a.id} needs expires (YYYY-MM-DD)`);
  else if (a.expires < today) errors.push(`allowlist: ${a.id} expired on ${a.expires}; fix it or renew with a reason`);
  else if ((new Date(a.expires) - new Date(today)) / 864e5 > MAX_DAYS)
    errors.push(`allowlist: ${a.id} expires more than ${MAX_DAYS} days ahead`);
}

// Collect advisories (objects in `via`; strings only point to other packages).
const report = readAudit();
if (report.error) {
  console.error('npm audit failed:', report.error.summary || report.error);
  process.exit(2);
}
const found = new Map();
for (const [pkg, v] of Object.entries(report.vulnerabilities || {})) {
  for (const via of v.via || []) {
    if (typeof via !== 'object') continue;
    const id = (via.url || '').split('/').pop() || String(via.source);
    if (!found.has(id)) found.set(id, { id, pkg, severity: via.severity, title: via.title });
  }
}

const allowed = new Set(allow.filter((a) => a.expires >= today).map((a) => a.id));
const open = [...found.values()].filter((f) => !allowed.has(f.id));
for (const f of open) errors.push(`${f.severity}: ${f.id} in ${f.pkg}: ${f.title}`);

const unused = allow.filter((a) => !found.has(a.id));
for (const a of unused) console.log(`note: allowlist entry ${a.id} (${a.package}) no longer matches an advisory; remove it`);

console.log(`audit gate: ${found.size} advisories found, ${found.size - open.length} allowlisted`);
if (errors.length) {
  for (const e of errors) console.error('  ' + e);
  console.error('audit gate: FAIL');
  process.exit(1);
}
console.log('audit gate: OK');
