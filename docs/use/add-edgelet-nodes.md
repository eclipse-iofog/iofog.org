---
title: Add Edgelet nodes
description: Install Edgelet on a host and register it with the Controller, with iofogctl over SSH or by hand.
sidebar_position: 2
---

# Add Edgelet nodes

Edgelet nodes are the machines that run your workloads. iofogctl installs Edgelet {{EDGELET_VERSION}} on a host over SSH and registers it with the Controller. The YAML kind for a node is `Agent`.

## Before you start

- A control plane exists in the iofogctl namespace you use.
- The host allows passwordless `sudo` for the SSH user.
- The host can reach the Controller API, and the Router and NATS ports of its upstream. See [Ports](/docs/use/deploy-a-control-plane/#ports).
- `metadata.name` is lower case letters and digits. The name `default-router` is reserved.

## Deploy a node

Save this as `agent.yaml`, with your own host, SSH user and key file:

```yaml title="agent.yaml"
apiVersion: iofog.org/v3
kind: Agent
metadata:
  name: edge-1
spec:
  host: 192.168.1.20
  ssh:
    user: ubuntu
    keyFile: ~/.ssh/id_rsa
  package:
    version: "{{EDGELET_VERSION}}"
  config:
    arch: amd64
    deploymentType: native
    containerEngine: edgelet
    upstreamRouters:
      - default-router
    upstreamNatsServers:
      - default-nats-hub
```

`arch` is `amd64`, `arm64`, `arm`, `riscv64` or `auto`. `upstreamRouters` and `upstreamNatsServers` name the Router and NATS that this node connects to. `default-router` and `default-nats-hub` are the ones in the control plane.

```bash
iofogctl deploy -f agent.yaml
iofogctl get agents
iofogctl describe agent edge-1
```

iofogctl copies the install scripts to the host, writes Edgelet's `config.yaml`, then runs `edgelet config` and `edgelet provision`. The node shows `RUNNING` when it is ready.

## Run Edgelet in a container

To run Edgelet in Docker or Podman instead of as a system service, set `deploymentType: container` and pin the image:

```yaml
spec:
  package:
    container:
      image: ghcr.io/eclipse-iofog/edgelet:{{EDGELET_VERSION}}
  config:
    arch: amd64
    deploymentType: container
    containerEngine: docker
```

## Install Edgelet by hand

On a host that iofogctl can't reach over SSH, install Edgelet with its own install script, then provision it with a key from the Controller. See [Edgelet installation](/docs/reference/edgelet/installation/).

## Upgrade a node

After you upgrade the control plane, upgrade each node. Without `--semver`, the Controller picks the version.

```bash
iofogctl upgrade agent edge-1 --semver v{{EDGELET_VERSION}}
```

Every field of a node is in the [Agent reference](/docs/reference/yaml/agent/) and [AgentConfig reference](/docs/reference/yaml/agent-config/).
