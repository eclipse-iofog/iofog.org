// Checks the URL map against a build (W1.2). Every live URL must match a
// rule; with a build directory, every kept URL must exist there and every
// redirect must have its page and a target that exists.
// Usage: node scripts/url-map/check-url-map.js [build-dir] [--strict]
// Without --strict, missing files in the build are reported but do not fail
// (the new site is not built yet); unmatched URLs always fail.
const fs = require('fs');
const path = require('path');
const { loadMap, resolve, fileFor } = require('./url-map');

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const buildArg = args.find((a) => !a.startsWith('--'));
const buildDir = buildArg && path.resolve(buildArg);
const map = loadMap();

const unmatched = [];
const missing = [];
const counts = { keep: 0, redirect: 0, gone: 0 };

function exists(url) {
  const f = fileFor(buildDir, url.split('#')[0]);
  return fs.existsSync(f) || fs.existsSync(`${f.replace(/\/$/, '')}.html`);
}

for (const url of map.urls) {
  const r = resolve(url, map);
  if (!r) {
    unmatched.push(url);
    continue;
  }
  counts[r.action] += 1;
  if (!buildDir) continue;
  if (r.action === 'keep' && !exists(url)) missing.push(`keep     ${url}`);
  if (r.action === 'redirect') {
    if (!exists(url)) missing.push(`redirect ${url} (no redirect page)`);
    if (!exists(r.to)) missing.push(`target   ${r.to} (from ${url})`);
  }
}

console.log(
  `URL map: ${map.urls.length} live URLs: ${counts.keep} kept, ${counts.redirect} redirected, ${counts.gone} gone, ${unmatched.length} unmatched`
);
for (const u of unmatched) console.log(`unmatched ${u}`);
if (buildDir) {
  const uniq = [...new Set(missing)];
  console.log(`${uniq.length} problems in ${buildDir}`);
  for (const m of uniq.slice(0, 40)) console.log(`  ${m}`);
  if (uniq.length > 40) console.log(`  ... and ${uniq.length - 40} more`);
  if (strict && uniq.length) process.exitCode = 1;
}
if (unmatched.length) process.exitCode = 1;
