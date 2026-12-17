---
title: Contributing
description: How to report bugs, ask questions and send pull requests to Eclipse ioFog.
---

# Contributing

Eclipse ioFog is an Eclipse Foundation project. Everyone is welcome to report bugs, suggest changes and send pull requests.

## Before you start

- Sign the [Eclipse Contributor Agreement](https://www.eclipse.org/legal/ECA.php) with the email address you use for your commits. Pull requests from authors without a signed agreement can't be merged.
- Follow the [Eclipse Community Code of Conduct](https://www.eclipse.org/org/documents/Community_Code_of_Conduct.php).

## Report a bug or suggest a change

Search the issues first; someone may have reported it already. Then open an issue in the repository of the component:

| Component | Repository |
| --- | --- |
| Controller | [eclipse-iofog/controller](https://github.com/eclipse-iofog/controller/issues) |
| Edgelet | [eclipse-iofog/edgelet](https://github.com/eclipse-iofog/edgelet/issues) |
| iofogctl | [eclipse-iofog/iofogctl](https://github.com/eclipse-iofog/iofogctl/issues) |
| Operator | [eclipse-iofog/iofog-operator](https://github.com/eclipse-iofog/iofog-operator/issues) |
| Router | [eclipse-iofog/router](https://github.com/eclipse-iofog/router/issues) |
| NATS server | [eclipse-iofog/nats-server](https://github.com/eclipse-iofog/nats-server/issues) |
| EdgeOps Console | [eclipse-iofog/edgeops-console](https://github.com/eclipse-iofog/edgeops-console/issues) |
| Go SDK | [eclipse-iofog/iofog-go-sdk](https://github.com/eclipse-iofog/iofog-go-sdk/issues) |
| ONNX inference server | [eclipse-iofog/ai-inference-onnx](https://github.com/eclipse-iofog/ai-inference-onnx/issues) |

Report a security problem through the [Eclipse security process](https://www.eclipse.org/security/), never in a public issue.

Questions go to [GitHub Discussions](https://github.com/orgs/eclipse-iofog/discussions) or the [iofog-dev mailing list](https://accounts.eclipse.org/mailing-list/iofog-dev).

## Send a pull request

For a larger change, open an issue with your proposal first, so you know whether it is likely to be accepted.

1. Fork the repository and create a branch from `develop`.
2. Make your change, with tests where the repository has them. Make sure the tests and linters pass.
3. Open a pull request against `develop`, and reference the issue it addresses.

Keep a pull request to one change. A maintainer reviews it and may ask for changes.

## Improve the docs

The reference pages on this site come from the `docs/` folder of each component repository. Fix them there, with a pull request as above. Each reference page names its component.

For the other pages (this guide, the home, releases and community pages), open an issue in [eclipse-iofog/iofog.org](https://github.com/eclipse-iofog/iofog.org/issues). Name the page and say what is wrong.
