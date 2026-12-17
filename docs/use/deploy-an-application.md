---
title: Deploy an application
description: Applications and microservices in ioFog, how to deploy them with iofogctl, and what you can do with them once they run.
sidebar_position: 3
---

# Deploy an application

An **application** is a named group of microservices that you deploy and manage together. A **microservice** is one container, Linux or WebAssembly, on one Edgelet node. In iofogctl a microservice has the name `application/microservice`, for example `line-monitor/reader`.

## Write the application

This application has two microservices on two nodes. `reader` publishes a port on its node, and `writer` prints a line from an environment variable every 10 seconds.

```yaml title="line-monitor.yaml"
apiVersion: iofog.org/v3
kind: Application
metadata:
  name: line-monitor
spec:
  microservices:
    - name: reader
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
    - name: writer
      agent:
        name: edge-2
      images:
        registry: remote
        amd64: busybox:1.37
        arm64: busybox:1.37
      container:
        commands:
          - sh
          - -c
          - while true; do echo "line $LINE"; sleep 10; done
        env:
          - key: LINE
            value: "3"
```

- `agent.name` is the Edgelet node that runs the microservice.
- `images` lists one image per CPU architecture. `registry: remote` pulls from a public registry. To use a private registry, deploy a [Registry](/docs/reference/yaml/registry/) first and give its ID.
- `container` holds the runtime settings: ports, environment, commands, volumes, resource limits and more. The [Microservice reference](/docs/reference/yaml/microservice/) lists every field.

## Deploy it

```bash
iofogctl deploy -f line-monitor.yaml
iofogctl get microservices
iofogctl describe microservice line-monitor/writer
```

Each node pulls its image and starts the container. A microservice shows `RUNNING` when its container is up. If a new image can't be pulled, the running container stays up and `describe` shows the pull error.

## Change it

Edit the file and run `iofogctl deploy -f` again. The Controller works out what changed, and the nodes apply it. You can also deploy a single microservice with its own `kind: Microservice` document.

## Work with a running microservice

```bash
iofogctl logs microservice line-monitor/writer
iofogctl exec microservice line-monitor/writer
iofogctl move microservice line-monitor/writer edge-1
```

`logs` streams the container's output, `exec` opens a shell in it, and `move` places it on another node.

## Connect microservices

- **Services** give a microservice a stable address that other nodes reach through the Routers. See [Service](/docs/reference/yaml/service/).
- **NATS** carries publish/subscribe and request/reply messages between microservices. See [NATS account rules](/docs/reference/yaml/nats-account-rule/) and the [Go SDK](/docs/reference/go-sdk/).

## Delete it

```bash
iofogctl delete application line-monitor
```

Every field of an application is in the [Application reference](/docs/reference/yaml/application/).
