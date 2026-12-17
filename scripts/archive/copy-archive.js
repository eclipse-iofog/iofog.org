#!/usr/bin/env node
// Copy the frozen docs archive (orphan branch `archive`, built by build-archive.sh) into a
// site build. Existing files win: the new site's pages are never overwritten.
// Usage: node scripts/archive/copy-archive.js <build-dir> [archive-dir]
// Without archive-dir the script fetches the `archive` branch from origin into .cache/archive.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const build = path.resolve(process.argv[2] || 'build');
let src = process.argv[3] && path.resolve(process.argv[3]);

if (!fs.existsSync(build)) {
  console.error(`copy-archive: no build at ${build}`);
  process.exit(1);
}
if (!src) {
  src = path.resolve('.cache/archive');
  fs.rmSync(src, { recursive: true, force: true });
  execFileSync('git', ['fetch', '--depth=1', 'origin', 'archive'], { stdio: 'inherit' });
  fs.mkdirSync(src, { recursive: true });
  // git archive writes a tar of the fetched tree; tar unpacks it without a second checkout.
  execFileSync('sh', ['-c', `git archive FETCH_HEAD | tar -x -C "${src}"`], { stdio: 'inherit' });
}

let copied = 0;
let kept = 0;
function walk(rel) {
  for (const entry of fs.readdirSync(path.join(src, rel), { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const r = path.join(rel, entry.name);
    const to = path.join(build, r);
    if (entry.isDirectory()) {
      fs.mkdirSync(to, { recursive: true });
      walk(r);
    } else if (fs.existsSync(to)) {
      kept++;
    } else {
      fs.copyFileSync(path.join(src, r), to);
      copied++;
    }
  }
}
walk('');
console.log(`copy-archive: ${copied} files copied, ${kept} already in the build and kept`);
