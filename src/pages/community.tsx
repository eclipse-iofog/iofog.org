import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';

export default function Community(): React.ReactElement {
  return (
    <Layout title="Community" description="Ask questions, report issues and contribute to Eclipse ioFog.">
      <main className="container margin-vert--xl">
        <h1>Community</h1>
        <p>Eclipse ioFog is an Eclipse Foundation project. Everyone is welcome to use it, ask questions and contribute.</p>
        <h2>Ask a question</h2>
        <p>
          Start a thread in <Link href="https://github.com/orgs/eclipse-iofog/discussions">GitHub Discussions</Link>, or
          write to the <Link href="https://accounts.eclipse.org/mailing-list/iofog-dev">iofog-dev mailing list</Link>.
        </p>
        <h2>Report a bug</h2>
        <p>
          Open an issue in the component's repository under{' '}
          <Link href="https://github.com/eclipse-iofog">github.com/eclipse-iofog</Link>. Report security issues through the{' '}
          <Link href="https://www.eclipse.org/security/">Eclipse security process</Link>, not in a public issue.
        </p>
        <h2>Contribute</h2>
        <p>
          Contributions go in as pull requests. Sign the{' '}
          <Link href="https://www.eclipse.org/legal/ECA.php">Eclipse Contributor Agreement</Link> first, and read{' '}
          <Link to="/docs/contributing/">Contributing</Link> for how to report bugs and send changes. The project page on{' '}
          <Link href="https://projects.eclipse.org/projects/iot.iofog">projects.eclipse.org</Link> lists committers and
          releases.
        </p>
        <h2>Code of conduct</h2>
        <p>
          Everyone in the ioFog community follows the{' '}
          <Link href="https://www.eclipse.org/org/documents/Community_Code_of_Conduct.php">
            Eclipse Community Code of Conduct
          </Link>
          .
        </p>
      </main>
    </Layout>
  );
}
