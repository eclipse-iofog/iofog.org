import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import versions from '../config/versions.json';

// One row per component in the current train. Versions come from src/config/versions.json.
const components: { name: string; repo: string; version: string }[] = [
  { name: 'Controller', repo: 'controller', version: versions.controllerVersion },
  { name: 'iofogctl', repo: 'iofogctl', version: versions.iofogctlVersion },
  { name: 'Router', repo: 'router', version: versions.routerVersion },
  { name: 'NATS server', repo: 'nats-server', version: versions.natsVersion },
  { name: 'Operator', repo: 'iofog-operator', version: versions.operatorVersion },
  { name: 'Go SDK', repo: 'iofog-go-sdk', version: versions.goSdkVersion },
  { name: 'Edgelet', repo: 'edgelet', version: versions.edgeletVersion },
  { name: 'EdgeOps Console', repo: 'edgeops-console', version: versions.consoleVersion },
  { name: 'ONNX inference server', repo: 'ai-inference-onnx', version: versions.onnxVersion },
];

export default function Releases(): React.ReactElement {
  return (
    <Layout title="Releases" description={`Eclipse ioFog ${versions.docsLabel} release train: component versions and release notes.`}>
      <main className="container margin-vert--xl">
        <h1>Releases</h1>
        <p>
          ioFog ships as a release train. The current train is {versions.docsLabel}. Each component publishes its release
          notes on GitHub.
        </p>
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Version</th>
              <th>Release notes</th>
            </tr>
          </thead>
          <tbody>
            {components.map((c) => (
              <tr key={c.repo}>
                <td>{c.name}</td>
                <td>{c.version}</td>
                <td>
                  <Link href={`https://github.com/eclipse-iofog/${c.repo}/releases`}>eclipse-iofog/{c.repo}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>3.9</h2>
        <ul>
          <li>AI models and knowledge: Model and Knowledge resources from OCI registries or Hugging Face (3.9.0).</li>
          <li>Image pull status: a failed pull no longer stops the running workload (3.9.4).</li>
          <li>NATS leaf trees and named Router bridges (3.9.5).</li>
          <li>Security fixes in every component, and an SBOM in every repository (3.9.6).</li>
        </ul>
        <h2>3.8</h2>
        <ul>
          <li>Edgelet replaces the Java agent on every node.</li>
          <li>EdgeOps Console ships inside the Controller image.</li>
          <li>Built-in OpenID Connect sign-in in the Controller.</li>
          <li>A new start: there is no in-place upgrade from 3.7.</li>
        </ul>
        <p>
          The <Link to="/docs/releases/release-notes/">release notes</Link> have one line per feature, and{' '}
          <Link to="/docs/releases/upgrade/">Upgrade</Link> has the steps.
        </p>
        <h2>Earlier releases</h2>
        <p>
          The notes for 3.7 and older are on each component's GitHub releases page, and the docs of those releases are on{' '}
          <Link to="/docs/older-releases/">Older releases</Link>.
        </p>
      </main>
    </Layout>
  );
}
