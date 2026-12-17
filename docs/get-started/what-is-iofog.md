---
title: What is ioFog
description: What Eclipse ioFog does, the parts of a cluster, and where to start.
sidebar_position: 1
---

# What is ioFog

Eclipse ioFog deploys and runs container applications on edge machines from one control plane. You describe what should run, and where, in YAML files. The control plane stores that desired state. Each edge machine runs Edgelet, which pulls its share of the state and runs it. When the network drops, Edgelet keeps running the last state it received and reports back when the connection returns.

These docs cover ioFog {{DOCS_LABEL}}: platform train {{PLATFORM_TRAIN}} with Edgelet {{EDGELET_VERSION}}. The [support matrix](/docs/releases/support-matrix/) lists every component version.

## What you can run

- Applications and their microservices, as Linux or WebAssembly containers.
- AI models and datasets, pulled from OCI registries or Hugging Face and mounted into the microservices that use them.
- Configuration, secrets and volumes, delivered to the nodes that need them.
- Service connections and messaging between microservices on different nodes.

## Where to start

1. Read [Core concepts](/docs/get-started/core-concepts/) and [Architecture](/docs/get-started/architecture/). Together they take about ten minutes.
2. [Install iofogctl](/docs/get-started/install-iofogctl/).
3. Pick a quick start. Each one ends with a running application on an Edgelet node.

| Quick start | You need |
| --- | --- |
| [On one machine](/docs/get-started/quick-start-local/) | A Linux machine, or macOS or Windows with Docker |
| [On Kubernetes](/docs/get-started/quick-start-kubernetes/) | A Kubernetes cluster, and a Linux machine for the Edgelet node |
| [On remote hosts](/docs/get-started/quick-start-remote/) | Two Linux machines you can reach over SSH |

Coming from ioFog 3.7? Read [Coming from ioFog 3.7](/docs/releases/coming-from-3-7/) first. Some names changed, and there is no in-place upgrade.

## How the docs are organized

| Section | Read it to |
| --- | --- |
| Get started | Understand ioFog and run a first application |
| Use ioFog | Deploy a control plane, add nodes and deploy applications |
| Releases | See what changed, how to upgrade, and which versions belong together |
| Reference | Look up a command, a YAML field, an API route or a configuration key |
