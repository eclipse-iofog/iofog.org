---
title: Quick start on one machine
description: Run an ioFog control plane and an Edgelet node on one Linux, macOS or Windows machine with iofogctl, then deploy a first application.
sidebar_position: 5
---

# Quick start on one machine

This quick start runs a whole cluster on one machine: the Controller, Router, NATS and one Edgelet node. Then it deploys a small web server as your first application. It takes about 15 minutes.

Use it to try ioFog. For a production install, read [Deploy a control plane](/docs/use/deploy-a-control-plane/).

## What you need

| Your machine | Container engine | You also need |
| --- | --- | --- |
| Linux (amd64, arm64, arm or riscv64) | Edgelet's built-in engine | `sudo` access. Docker isn't needed. |
| macOS | Docker | macOS 13 or later, and [Docker Desktop](https://docs.docker.com/desktop/) with Docker Engine 27.3 or later, running |
| Windows | Docker | Docker Desktop with Linux containers, and iofogctl run from WSL2 |

You also need iofogctl {{IOFOGCTL_VERSION}}. See [Install iofogctl](/docs/get-started/install-iofogctl/).

## 1. Write the cluster file

A `LocalControlPlane` file describes the control plane and the Edgelet node that runs next to it. Edgelet runs the Controller, Router and NATS for you, so you deploy one file.

Replace `<your-host-ip>` with the IP address of your machine, and pick your own passwords. A password needs at least 12 characters, one uppercase letter and one special character.

On Linux, save this as `cluster.yaml`:

```yaml title="cluster.yaml (Linux)"
apiVersion: iofog.org/v3
kind: LocalControlPlane
metadata:
  name: local
spec:
  iofogUser:
    name: Quick
    surname: Start
    email: user@example.com
    password: QuickStartUser12!
  controller:
    publicUrl: http://<your-host-ip>:51121
    consoleUrl: http://<your-host-ip>
    package:
      image: ghcr.io/eclipse-iofog/controller:{{CONTROLLER_VERSION}}
  auth:
    mode: embedded
    insecureAllowHttp: true
    bootstrap:
      username: admin
      password: QuickStart12!
  nats:
    enabled: true
  systemAgent:
    package:
      version: {{EDGELET_VERSION}}
    config:
      arch: amd64
      deploymentType: native
      containerEngine: edgelet
      containerEngineUrl: unix:///run/edgelet/containerd.sock
```

Set `arch` to match your CPU: `amd64`, `arm64`, `arm` or `riscv64`.

On macOS or Windows, Edgelet runs as a container in Docker. Save this as `cluster.yaml`:

```yaml title="cluster.yaml (macOS and Windows)"
apiVersion: iofog.org/v3
kind: LocalControlPlane
metadata:
  name: local
spec:
  iofogUser:
    name: Quick
    surname: Start
    email: user@example.com
    password: QuickStartUser12!
  controller:
    publicUrl: http://<your-host-ip>:51121
    consoleUrl: http://<your-host-ip>
    package:
      image: ghcr.io/eclipse-iofog/controller:{{CONTROLLER_VERSION}}
  auth:
    mode: embedded
    insecureAllowHttp: true
    bootstrap:
      username: admin
      password: QuickStart12!
  nats:
    enabled: true
  systemAgent:
    package:
      container:
        image: ghcr.io/eclipse-iofog/edgelet:{{EDGELET_VERSION}}
    config:
      arch: amd64
      deploymentType: container
      containerEngine: docker
      containerEngineUrl: unix:///var/run/docker.sock
```

`insecureAllowHttp: true` lets the control plane run on plain HTTP. That's fine on your own machine. Don't use it in production. The [OIDC configuration](/docs/reference/controller/oidc-configuration/) page explains the sign-in settings.

## 2. Deploy the cluster

```bash
iofogctl deploy -f cluster.yaml
```

On Linux, iofogctl installs Edgelet as the `edgelet` system service, so it asks for your `sudo` password. Edgelet then pulls and starts the Controller, Router and NATS.

## 3. Check that it runs

```bash
iofogctl get all
```

You see one Controller named `local` and one Agent named `local`. The Agent is your Edgelet node. It takes the same name as the cluster.

```text
CONTROLLER   STATUS    AGE     UPTIME   ADDR      PORT
local        online    1m      1m       0.0.0.0   51121

AGENT        STATUS    AGE     UPTIME   ADDR           VERSION
local        RUNNING   50s     50s      192.168.1.10   {{EDGELET_VERSION}}
```

The node can show `UNKNOWN` for up to 30 seconds while it first reports to the Controller.

## 4. Open the EdgeOps Console

Open `http://<your-host-ip>` in a browser, or run:

```bash
iofogctl view
```

Sign in as `admin` with the bootstrap password from your file. The [EdgeOps Console guide](/docs/reference/edgeops-console/overview/) explains each screen.

## 5. Deploy your first application

An application is a named group of microservices. Each microservice is one container, placed on one Edgelet node. Save this as `hello.yaml`:

```yaml title="hello.yaml"
apiVersion: iofog.org/v3
kind: Application
metadata:
  name: hello
spec:
  microservices:
    - name: web
      agent:
        name: local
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

`registry: remote` pulls the image from a public registry. The port entry publishes port 80 of the container as port 8080 on the node.

Deploy it and watch it start:

```bash
iofogctl deploy -f hello.yaml
iofogctl get microservices
```

When the microservice shows `RUNNING`, open the web server:

```bash
curl http://<your-host-ip>:8080
```

You get the nginx welcome page. You can also see the application in the EdgeOps Console.

## 6. Clean up

Remove the application, or the whole cluster:

```bash
iofogctl delete application hello
iofogctl delete all
```

## Next steps

- Add a second machine with [Add Edgelet nodes](/docs/use/add-edgelet-nodes/).
- Learn more about applications in [Deploy an application](/docs/use/deploy-an-application/).
- Every field in the files above is in the [YAML reference](/docs/reference/yaml/local-control-plane/).
