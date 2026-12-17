---
title: Support matrix
description: The component versions of the current ioFog train, and the platforms each one runs on.
sidebar_position: 4
---

# Support matrix

Run every component at the version of the same train. Mixing trains isn't supported. To move to a new train, follow [Upgrade](/docs/releases/upgrade/).

## Current train

| Component | Version | Notes |
| --- | --- | --- |
| Controller | {{CONTROLLER_VERSION}} | Includes the EdgeOps Console |
| iofogctl | {{IOFOGCTL_VERSION}} | |
| Operator | {{OPERATOR_VERSION}} | Helm chart {{OPERATOR_VERSION}} |
| Router | {{ROUTER_VERSION}} | Embeds Skupper Router 3.5.4 |
| NATS | {{NATS_VERSION}} | Embeds upstream NATS Server {{NATS_VERSION}} |
| Edgelet | {{EDGELET_VERSION}} | |
| EdgeOps Console | {{CONSOLE_VERSION}} | Built into the Controller image |
| Go SDK | {{GO_SDK_VERSION}} | Needs Go 1.27.5 or later |
| ONNX inference server | {{ONNX_VERSION}} | Released separately. Runs as a microservice. |

Container images are in `ghcr.io/eclipse-iofog`. Image tags have no `v` prefix; the iofogctl and Edgelet binaries keep it.

## Platforms

| Component | Runs on |
| --- | --- |
| Edgelet on Linux | `amd64`, `arm64`, `arm` and `riscv64`. Ubuntu 20.04 or later, RHEL 8 or later, Debian 11 or later, or an equivalent. Edgelet brings its own container runtime, or uses Docker or Podman. |
| Edgelet on macOS and Windows | macOS 13 or later on `amd64` and `arm64`, Windows on `amd64`. Needs Docker 27.3 or later, or Podman. See [Edgelet installation](/docs/reference/edgelet/installation/). |
| Control plane on hosts | Linux hosts that iofogctl reaches over SSH, with passwordless `sudo`. |
| Control plane on Kubernetes | Kubernetes 1.22 or later. Helm 3 only if you install with the chart. |
| Controller database | SQLite by default, or PostgreSQL or MySQL. Several Controllers need PostgreSQL or MySQL. |
