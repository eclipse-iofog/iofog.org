import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import versions from '../config/versions.json';

// Home page: five sections (community scope, decision 2026-12-17-iofog-org-site).
// Copy approved in the W3 copy doc. Facts are checked against the v3.9 release notes.

const deploy = `iofogctl deploy -f platform.yaml
iofogctl deploy -f microservices.yaml`;

const points = [
  {
    title: 'Describe it once',
    text: 'You write applications in YAML. The Controller stores the desired state, and Edgelet on each node runs its share.',
  },
  {
    title: 'Built for unreliable networks',
    text: 'Nodes connect out to the Controller, so they can sit behind NAT or a firewall. When the link drops, Edgelet keeps running the last state it received.',
  },
  {
    title: 'Services that find each other',
    text: 'Router connects services across nodes over mutual TLS. NATS carries messages between microservices.',
  },
  {
    title: 'Runs where you need it',
    text: 'Run the control plane on Kubernetes, on a Linux host or on one machine. Edgelet runs on amd64, arm64, arm and riscv64.',
  },
];

const news = [
  {
    title: 'Edgelet',
    since: '3.8',
    text: 'One binary on each node: the agent and its container runtime, less than 35 MB. It replaces the Java agent.',
    to: '/docs/reference/edgelet/',
  },
  {
    title: 'EdgeOps Console',
    since: '3.8',
    text: 'The web console now ships inside the Controller image, with the same API and access rules as iofogctl.',
    to: '/docs/reference/edgeops-console/overview/',
  },
  {
    title: 'Built-in sign-in',
    since: '3.8',
    text: 'The Controller can run its own OpenID Connect sign-in, so a small cluster needs no separate identity server.',
    to: '/docs/reference/controller/oidc-configuration/',
  },
  {
    title: 'AI models and knowledge',
    since: '3.9',
    text: 'Model and Knowledge resources pull from OCI registries or Hugging Face and mount into the microservices that use them.',
    to: '/docs/reference/yaml/model/',
  },
  {
    title: 'NATS leaf trees',
    since: '3.9.5',
    text: 'A NATS leaf can attach to other leaves, so a node can forward messages for the nodes behind it.',
    to: '/docs/releases/release-notes/',
  },
  {
    title: 'SBOMs',
    since: '3.9.6',
    text: 'Every component publishes a software bill of materials in CycloneDX and SPDX, kept current in CI.',
    to: '/docs/releases/release-notes/',
  },
];

export default function Home(): React.ReactElement {
  return (
    <Layout
      title="EdgeOps at scale"
      description="Eclipse ioFog is a free, open source platform to deploy, connect and operate workloads on edge nodes from one control plane."
    >
      <header className="hero hero--iofog">
        <div className="container home-hero">
          <div>
            <h1 className="hero__title">EdgeOps at scale.</h1>
            <p className="hero__subtitle">Deploy, connect and operate workloads on edge nodes from one control plane.</p>
            <p className="home-free">Eclipse ioFog is free, open source, and it always will be.</p>
            <div className="home-buttons">
              <Link className="button button--primary button--lg" to="/docs/get-started/what-is-iofog/#where-to-start">
                Get started
              </Link>
              <Link className="button button--secondary button--lg" to="/community/">
                Join the community
              </Link>
            </div>
            <p className="home-release">
              Current release: <Link to="/releases/">v{versions.platformTrain}</Link>
            </p>
          </div>
          <div className="home-install">
            <p className="home-label">Deploy a cluster, then your microservices</p>
            <CodeBlock language="bash">{deploy}</CodeBlock>
            <p className="home-release">
              New to iofogctl? <Link to="/docs/get-started/install-iofogctl/">Install it</Link>, then follow a{' '}
              <Link to="/docs/get-started/what-is-iofog/#where-to-start">quick start</Link>.
            </p>
          </div>
        </div>
      </header>

      <main>
        <section className="home-section">
          <div className="container">
            <h2>One control plane for your edge</h2>
            <div className="home-grid home-grid--4">
              {points.map((p) => (
                <div key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-section--tint">
          <div className="container">
            <h2>What's new in ioFog {versions.docsLabel.replace(/^v/, '')}</h2>
            <div className="home-grid home-grid--3">
              {news.map((n) => (
                <Link key={n.title} className="home-card" to={n.to}>
                  <span className="home-since">Since {n.since}</span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section">
          <div className="container home-ai">
            <div>
              <h2>Run AI models at the edge</h2>
              <p>
                The ioFog ONNX inference server serves ONNX models on an Edgelet node. It speaks the KServe Open
                Inference Protocol over REST, gRPC and NATS, and runs as a microservice next to the applications that
                use it. A separate dashboard shows its metrics.
              </p>
              <Link className="button button--primary" to="/docs/reference/ai-inference-onnx/">
                Read the ONNX inference server docs
              </Link>
            </div>
            <ul className="home-facts">
              <li>Images for CPU, NVIDIA CUDA and TensorRT, Intel OpenVINO, AMD MIGraphX and Qualcomm QNN.</li>
              <li>Same image under Edgelet, Docker or Podman.</li>
              <li>Released separately, v{versions.onnxVersion.split('.').slice(0, 2).join('.')}.</li>
            </ul>
          </div>
        </section>

        <section className="home-section home-section--tint">
          <div className="container">
            <h2>How the parts fit together</h2>
            <img
              className="home-diagram"
              src={useBaseUrl('/images/home/architecture.svg')}
              alt="The control plane holds the Controller with the EdgeOps Console, a Router and a NATS hub. iofogctl and the browser talk to the Controller API. Three Edgelet nodes each run a Router, a NATS leaf and microservices, and every node opens its connections out to the control plane."
              width={960}
              height={520}
            />
            <p className="home-more">
              <Link to="/docs/get-started/architecture/">Read about the architecture</Link>
            </p>
          </div>
        </section>

        <section className="home-section">
          <div className="container">
            <h2>Get involved</h2>
            <p>ioFog is an Eclipse Foundation project, built in the open. Ask a question, report a bug or send a pull request.</p>
            <div className="home-buttons">
              <Link className="button button--primary" href="https://github.com/orgs/eclipse-iofog/discussions">
                GitHub Discussions
              </Link>
              <Link className="button button--secondary" href="https://accounts.eclipse.org/mailing-list/iofog-dev">
                iofog-dev mailing list
              </Link>
              <Link className="button button--secondary" href="https://github.com/eclipse-iofog">
                Source on GitHub
              </Link>
            </div>
            <h3 className="home-contrib-title">Active contributors</h3>
            <div className="home-logos">
              <Link href="https://www.datasance.com" aria-label="Datasance">
                {/* Datasance horizontal lockup from Datasance/dds logo/lockups/datasance (light on white, dark on navy). */}
                <img className="logo-light" src={useBaseUrl('/images/logos/datasance-horizontal-light.svg')} alt="Datasance" width={218} height={40} />
                <img className="logo-dark" src={useBaseUrl('/images/logos/datasance-horizontal-dark.svg')} alt="Datasance" width={218} height={40} />
              </Link>
            </div>
            <p className="home-contributors">Past contributors include Edgeworx, Orange, Red Hat, Siemens and VMware.</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
