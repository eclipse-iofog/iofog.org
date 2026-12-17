// Writes a redirect page for every live URL that the URL map redirects
// (W1.2). Run after the site build and before the archive is copied in.
// Usage: node scripts/url-map/write-redirects.js <build-dir>
const fs = require('fs');
const path = require('path');
const { loadMap, resolve, fileFor } = require('./url-map');

const buildDir = path.resolve(process.argv[2] || 'build');
const map = loadMap();
let written = 0;

for (const url of map.urls) {
  const r = resolve(url, map);
  if (!r || r.action !== 'redirect') continue;
  const file = fileFor(buildDir, url);
  if (fs.existsSync(file)) continue; // a real page wins over a redirect
  const to = r.to.replace(/"/g, '&quot;');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>` +
      `<meta name="robots" content="noindex"><link rel="canonical" href="${to}">` +
      `<meta http-equiv="refresh" content="0; url=${to}"></head>` +
      `<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>\n`
  );
  written += 1;
}
console.log(`write-redirects: ${written} redirect pages in ${buildDir}`);
