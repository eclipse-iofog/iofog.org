---
title: Core concepts
description: The terms ioFog uses, from cluster and control plane to application and microservice.
sidebar_position: 2
---

# Core concepts

These are the terms the rest of the docs use.

## The cluster

| Term | What it means |
| --- | --- |
| Cluster | One control plane and the Edgelet nodes connected to it. iofogctl manages one cluster per namespace. |
| Control plane | The Controller with its Router and NATS hub. It runs on Kubernetes, on Linux hosts, or on one machine. |
| Controller | Stores the desired state, schedules microservices on nodes, issues certificates and serves the REST API. |
| EdgeOps Console | The web console, built into the Controller. It uses the same API and access rules as iofogctl. |
| Operator | Runs the control plane on Kubernetes from a `ControlPlane` resource. iofogctl or the Helm chart installs it. |
| iofogctl | The command-line tool. It deploys the control plane and nodes, and applies your YAML files. |
| Platform train | The release version that the Controller, iofogctl, the operator and the Router share, such as {{PLATFORM_TRAIN}}. Edgelet and NATS have their own versions. |

## Nodes and networking

| Term | What it means |
| --- | --- |
| Edgelet | The node agent and container runtime in one binary. It pulls its share of the desired state and runs it, also while offline. |
| Edgelet node | A machine that runs Edgelet and is registered with the Controller. Its YAML kind is `Agent`. |
| System node | The Edgelet node on a Controller host, when the control plane runs on hosts or on one machine. It runs the control plane's Router and NATS. |
| Router | Connects services across nodes over mutual TLS. Each node runs one by default. |
| NATS | The message bus for publish/subscribe and request/reply between microservices. A node runs a NATS leaf or server. |
| Service | A stable address for a microservice, a node or an outside endpoint, reachable from other nodes through the Routers. |

## Workloads and configuration

| Term | What it means |
| --- | --- |
| Application | A group of microservices that you deploy and manage together. |
| Microservice | One container, Linux or WebAssembly, that runs on one Edgelet node. |
| Template | A reusable blueprint for an application or a microservice, with variables you fill in at deploy time. |
| Registry | Where images and models come from: an OCI registry or Hugging Face. |
| Model and Knowledge | AI model weights and datasets that the Controller pulls from a registry and mounts into microservices. |
| Config map and secret | Configuration values and sensitive values that the Controller delivers to microservices. |
| Role | A set of permissions on the Controller API. A role binding gives it to users, groups or service accounts. |

Every resource is a YAML kind with `apiVersion: iofog.org/v3`. The [YAML reference](/docs/reference/iofogctl/) lists them all.
