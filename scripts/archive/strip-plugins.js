// Removes the analytics and offline (service worker) plugins from a Gatsby
// config, for the frozen archive build. Usage: node strip-plugins.js <file>
const fs = require('fs');

const file = process.argv[2];
let src = fs.readFileSync(file, 'utf8');
const before = src;
src = src.replace(/,\s*'gatsby-plugin-offline'/, '');
src = src.replace(/\{\s*resolve: 'gatsby-plugin-google-analytics'[\s\S]*?\n {4}\},?\n/, '');
if (src === before || /google-analytics|plugin-offline/.test(src)) {
  console.error(`strip-plugins: could not remove both plugins from ${file}`);
  process.exit(1);
}
fs.writeFileSync(file, src);
