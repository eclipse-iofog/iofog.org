---
title: Quick start on remote hosts
description: Install an ioFog control plane and an Edgelet node on two Linux machines over SSH with iofogctl, then deploy a first application.
sidebar_position: 7
---

# Quick start on remote hosts

This quick start uses two Linux machines. iofogctl installs the control plane on the first one over SSH, and an Edgelet node on the second one. Then you deploy a small web server on the node.

## What you need

- Two Linux machines (amd64, arm64, arm or riscv64) that you can reach over SSH with a key. The SSH user needs `sudo` rights.
- The node machine must reach the control plane machine on these ports: TCP 51121 (Controller API), 45671 (Router) and 7422 (NATS leaf connections). [Deploy a control plane](/docs/use/deploy-a-control-plane/#ports) lists every port.
- iofogctl {{IOFOGCTL_VERSION}} on your workstation. See [Install iofogctl](/docs/get-started/install-iofogctl/).

In the files below, the control plane machine is `192.168.1.10` and the node machine is `192.168.1.20`. Replace them, the SSH user and the key file with your own.

## 1. Write the control plane file

Pick your own passwords: at least 12 characters, with one uppercase letter and one special character. Save this as `controlplane.yaml`:

```yaml title="controlplane.yaml"
apiVersion: iofog.org/v3
kind: ControlPlane
metadata:
  name: remote
spec:
  iofogUser:
    email: user@example.com
    password: QuickStartUser12!
  controller:
    publicUrl: http://192.168.1.10:51121
  auth:
    mode: embedded
    insecureAllowHttp: true
    bootstrap:
      username: admin
      password: QuickStart12!
  nats:
    enabled: true
  controllers:
    - name: ctrl-1
      host: 192.168.1.10
      ssh:
        user: ubuntu
        keyFile: ~/.ssh/id_rsa
      systemAgent: {}
```

iofogctl installs Edgelet on the control plane machine too. That Edgelet runs the Controller, Router and NATS.

`insecureAllowHttp: true` lets the control plane run on plain HTTP, which is fine for a trial. In production, use HTTPS. The [ControlPlane reference](/docs/reference/yaml/remote-control-plane/) lists the TLS fields.

## 2. Deploy the control plane

```bash
iofogctl deploy -f controlplane.yaml
iofogctl get controllers
```

The Controller shows `online` when it is ready.

## 3. Add an Edgelet node

Save this as `node.yaml`:

```yaml title="node.yaml"
apiVersion: iofog.org/v3
kind: Agent
metadata:
  name: edge-1
spec:
  host: 192.168.1.20
  ssh:
    user: ubuntu
    keyFile: ~/.ssh/id_rsa
  config:
    arch: amd64
```

```bash
iofogctl deploy -f node.yaml
iofogctl get agents
```

The node shows `RUNNING` when it is ready. It can show `UNKNOWN` for up to 30 seconds first.

## 4. Deploy your first application

Save this as `hello.yaml`:

```yaml title="hello.yaml"
apiVersion: iofog.org/v3
kind: Application
metadata:
  name: hello
spec:
  microservices:
    - name: web
      agent:
        name: edge-1
      images:
        registry: remote
        amd64: nginx:1.27-alpine
        arm64: nginx:1.27-alpine
      container:
        ports:
          - internal: 80
            external: 8080
            protocol: tcp
```

```bash
iofogctl deploy -f hello.yaml
iofogctl get microservices
```

When the microservice shows `RUNNING`, open the web server on the node:

```bash
curl http://192.168.1.20:8080
```

You get the nginx welcome page.

## 5. Open the EdgeOps Console

```bash
iofogctl view
```

Sign in as `admin` with your bootstrap password. The [EdgeOps Console guide](/docs/reference/edgeops-console/overview/) explains each screen.

## 6. Clean up

```bash
iofogctl delete all
```

This removes the application, the node and the control plane.

## Next steps

- Add more machines: [Add Edgelet nodes](/docs/use/add-edgelet-nodes/).
- Every field of the control plane file is in the [ControlPlane reference](/docs/reference/yaml/remote-control-plane/).
