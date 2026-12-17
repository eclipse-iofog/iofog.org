---
title: What is ioFog
description: Eclipse ioFog in one page, with links to the component reference.
---

# What is ioFog

Eclipse ioFog is an open source platform to deploy, connect and operate workloads on edge nodes. A control plane holds the desired state, and each edge node runs an agent that applies it.

The platform has these parts:

- **[Controller](/docs/reference/controller/)**: the control plane API. It stores nodes, applications and their configuration.
- **[Edgelet](/docs/reference/edgelet/)**: the agent on each edge node. It runs the workloads the Controller assigns.
- **[Router](/docs/reference/router/)** and **[NATS server](/docs/reference/nats-server/)**: messaging and service connections between nodes.
- **[iofogctl](/docs/reference/iofogctl/)**: the command line tool to deploy and manage a cluster.
- **[Operator](/docs/reference/operator/)**: runs the control plane on Kubernetes.
- **[EdgeOps Console](/docs/reference/edgeops-console/)**: the web interface.
- **[Go SDK](/docs/reference/go-sdk/)** and the **[ONNX inference server](/docs/reference/ai-inference-onnx/)**: for building and running workloads.

:::note

This page is a placeholder while the site moves to the new docs. A short learning path, from install to a first application, follows soon.

:::
