#!/usr/bin/env node
// Moves the site to a new release (decision Q12): pins each submodule in components/ to its
// release tag and writes the same versions to src/config/versions.json.
// Usage: npm run release:bump -- platform=3.9.7 edgelet=1.1.6 [console=1.2.1] [onnx=0.1.2] [nats=2.15.5]
// platform sets Controller, iofogctl, Router, Operator and Go SDK. docsLabel follows the minor.
// Review the diff, run npm run build, then open a pull request to develop.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const VERSIONS = path.join(ROOT, 'src', 'config', 'versions.json');
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split('=')));
const semver = /^\d+\.\d+\.\d+$/;
for (const [k, v] of Object.entries(args)) {
  if (!semver.test(v || '')) throw new Error(`${k}=${v}: expected a version such as 3.9.7`);
}
if (!Object.keys(args).length) {
  console.error('Usage: npm run release:bump -- platform=<x.y.z> edgelet=<x.y.z> [console=] [onnx=] [nats=]');
  process.exit(1);
}

// submodule -> [versions.json keys, argument, tag prefix]
const MAP = {
  controller: [['controllerVersion'], 'platform', 'v'],
  iofogctl: [['iofogctlVersion'], 'platform', 'v'],
  router: [['routerVersion'], 'platform', 'v'],
  'iofog-operator': [['operatorVersion'], 'platform', 'v'],
  'go-sdk': [['goSdkVersion'], 'platform', 'v'],
  edgelet: [['edgeletVersion'], 'edgelet', 'v'],
  'edgeops-console': [['consoleVersion'], 'console', 'v'],
  'nats-server': [['natsVersion'], 'nats', 'v'],
  'ai-inference-onnx': [['onnxVersion', 'onnxDashboardVersion'], 'onnx', 'dashboard/v'],
};

const versions = JSON.parse(fs.readFileSync(VERSIONS, 'utf8'));
const git = (dir, ...a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8' }).trim();

for (const [sub, [keys, arg, prefix]] of Object.entries(MAP)) {
  const v = args[arg];
  if (!v) continue;
  const dir = path.join(ROOT, 'components', sub);
  const tag = `${prefix}${v}`;
  git(dir, 'fetch', '--depth=1', 'origin', `refs/tags/${tag}:refs/tags/${tag}`);
  git(dir, 'checkout', '--quiet', tag);
  for (const k of keys) versions[k] = v;
  console.log(`components/${sub} -> ${tag} (${git(dir, 'rev-parse', '--short', 'HEAD')})`);
}
if (args.platform) {
  versions.platformTrain = args.platform;
  versions.docsLabel = `v${args.platform.split('.').slice(0, 2).join('.')}`;
}
fs.writeFileSync(VERSIONS, `${JSON.stringify(versions, null, 2)}\n`);
console.log(`versions.json: ${versions.docsLabel}, train ${versions.platformTrain}. Stage components/ and src/config/versions.json.`);
