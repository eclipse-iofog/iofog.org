import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import versions from '../config/versions.json';

// W2 placeholder. The five-section home page (decision Q16 scope) arrives in W3.
export default function Home(): React.ReactElement {
  return (
    <Layout
      title="Edge computing platform"
      description="Eclipse ioFog is an open source platform to deploy, connect and operate workloads on edge nodes from one control plane."
    >
      <header className="hero hero--iofog">
        <div className="container">
          <h1 className="hero__title">Eclipse ioFog</h1>
          <p className="hero__subtitle">
            An open source platform to deploy, connect and operate workloads on edge nodes from one control plane.
          </p>
          <p>Current release: v{versions.platformTrain}</p>
          <div>
            <Link className="button button--primary button--lg" to="/docs/get-started/what-is-iofog/">
              Read the docs
            </Link>
            <Link className="button button--secondary button--lg" to="/community/">
              Join the community
            </Link>
          </div>
        </div>
      </header>
    </Layout>
  );
}
