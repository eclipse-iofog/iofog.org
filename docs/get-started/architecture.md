---
title: Architecture
description: The parts of an ioFog cluster, where each runs, and who connects to whom.
sidebar_position: 3
---

# Architecture

A cluster is one control plane and the Edgelet nodes connected to it.

| Part | What it does | Where it runs |
| --- | --- | --- |
| [Controller](/docs/reference/controller/) | The control plane. It stores desired state, schedules microservices on nodes, issues certificates, and serves the REST API and the EdgeOps Console. | Kubernetes, a Linux host, or a VM |
| [EdgeOps Console](/docs/reference/edgeops-console/overview/) | The web console. It uses the same API and access rules as iofogctl. | Built into the Controller |
| [Edgelet](/docs/reference/edgelet/) | The node agent and container runtime in one binary. It runs the microservices on its node. | Each edge machine |
| [Router](/docs/reference/router/) | Connects services across nodes over mutual TLS. | The control plane, and each Edgelet node by default |
| [NATS](/docs/reference/nats-server/) | The message bus for publish/subscribe and request/reply between microservices. | The control plane, and each Edgelet node by default |
| [iofogctl](/docs/reference/iofogctl/) | The command-line tool. It deploys the control plane and nodes, and applies your YAML files. | Your workstation |
| [Operator](/docs/reference/operator/) | Runs the control plane on Kubernetes. | Your Kubernetes cluster |

## Who connects to whom

Edgelet nodes connect out to the Controller. The Controller never needs to reach a node, so nodes can sit behind NAT or a firewall. Each node proves its identity with its own Ed25519 key.

- Each Edgelet node polls the Controller API for its desired state and reports its status.
- The Router on each node connects to an upstream Router, by default the one in the control plane. Services on different nodes reach each other through these links.
- The NATS leaf on each node connects to an upstream NATS server or leaf, by default the hub in the control plane.
- iofogctl and the EdgeOps Console talk to the Controller API.

## Three ways to run the control plane

| Control plane | How it runs |
| --- | --- |
| On one machine (`LocalControlPlane`) | Edgelet on your machine runs the Controller, Router and NATS. For trying ioFog and for development. |
| On Linux hosts (`ControlPlane`) | iofogctl installs Edgelet on one or more hosts over SSH, and that Edgelet runs the Controller, Router and NATS. |
| On Kubernetes (`KubernetesControlPlane`) | The operator runs the Controller, Router and NATS in a namespace. Your microservices still run on Edgelet nodes outside the Kubernetes cluster. |

[Deploy a control plane](/docs/use/deploy-a-control-plane/) says which one to pick.
