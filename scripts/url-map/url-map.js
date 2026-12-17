// Shared logic for the iofog.org URL map (W1.2). Resolves every live URL to
// the rule that covers it. Used by check-url-map.js and write-redirects.js.
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const HERE = __dirname;

function loadMap() {
  const map = yaml.load(fs.readFileSync(path.join(HERE, 'url-map.yaml'), 'utf8'));
  const urls = fs
    .readFileSync(path.join(HERE, 'live-urls.txt'), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));
  return { pages: map.pages || {}, rules: map.rules || [], urls };
}

function matches(pattern, url) {
  if (pattern.endsWith('/**')) return url.startsWith(pattern.slice(0, -2));
  return pattern === url;
}

// Returns {action, to?, rule} for one live URL, or null if nothing covers it.
function resolve(url, { pages, rules }) {
  if (Object.prototype.hasOwnProperty.call(pages, url)) {
    return { action: 'redirect', to: pages[url], rule: `pages[${url}]` };
  }
  for (const rule of rules) {
    if (!matches(rule.match, url)) continue;
    if (rule.keep) return { action: 'keep', rule: rule.match };
    if (rule.gone) return { action: 'gone', rule: rule.match };
    if (rule.redirect) return { action: 'redirect', to: rule.redirect, rule: rule.match };
    if (rule.redirect_prefix) {
      const [from, to] = rule.redirect_prefix;
      return { action: 'redirect', to: to + url.slice(from.length), rule: rule.match };
    }
    throw new Error(`rule ${rule.match} has no action`);
  }
  return null;
}

// The file a URL is served from in a static build directory.
function fileFor(buildDir, url) {
  const rel = decodeURI(url).replace(/^\//, '');
  return url.endsWith('/') ? path.join(buildDir, rel, 'index.html') : path.join(buildDir, rel);
}

module.exports = { loadMap, resolve, fileFor };
