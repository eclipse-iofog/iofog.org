---
title: Quick start on Kubernetes
description: Deploy an ioFog control plane on Kubernetes with iofogctl, add an Edgelet node and deploy a first application.
sidebar_position: 6
---

# Quick start on Kubernetes

This quick start deploys the control plane on a Kubernetes cluster with iofogctl. iofogctl installs the ioFog operator in a namespace, and the operator runs the Controller, Router and NATS there. Then you add one Linux machine as an Edgelet node. Last, you deploy a small web server on it.

ioFog doesn't run your microservices on Kubernetes worker nodes. They run on Edgelet nodes, which sit outside the cluster and connect out to it.

You can also install the control plane with the operator's Helm chart. See the [Helm chart reference](/docs/reference/operator/helm/).

## What you need

- A Kubernetes cluster, version 1.22 or later, that can give a Service an external IP address (`type: LoadBalancer`).
- [kubectl](https://kubernetes.io/docs/tasks/tools/), set up for that cluster.
- One Linux machine for the Edgelet node, which you can reach over SSH with a key and which can reach the cluster's load balancers. The SSH user needs `sudo` rights.
- iofogctl {{IOFOGCTL_VERSION}} on your workstation. See [Install iofogctl](/docs/get-started/install-iofogctl/).

## 1. Write the control plane file

A `KubernetesControlPlane` file describes the control plane. iofogctl fills in the images for its own release.

Pick your own passwords. A password needs at least 12 characters, one uppercase letter and one special character. Save this as `controlplane.yaml`:

```yaml title="controlplane.yaml"
apiVersion: iofog.org/v3
kind: KubernetesControlPlane
metadata:
  name: iofog
  namespace: iofog
spec:
  config: ~/.kube/config
  iofogUser:
    name: Quick
    surname: Start
    email: user@example.com
    password: QuickStartUser12!
  auth:
    mode: embedded
    insecureAllowHttp: true
    bootstrap:
      username: admin
      password: QuickStart12!
  replicas:
    controller: 1
    nats: 2
  services:
    controller:
      type: LoadBalancer
    router:
      type: LoadBalancer
    nats:
      type: LoadBalancer
    natsServer:
      type: ClusterIP
  nats:
    enabled: true
    jetStream:
      storageSize: 10Gi
```

`spec.config` is the path of your kubeconfig. The Controller, Router and NATS each get a load balancer, so the Edgelet node can reach them from outside the cluster. NATS needs at least two replicas.

`insecureAllowHttp: true` lets the Controller API run on plain HTTP. That's fine for a first try. Don't use it in production: [Securing the cluster](/docs/reference/operator/securing-cluster/) explains how to secure the API.

## 2. Deploy the control plane

```bash
iofogctl create namespace iofog
iofogctl deploy -f controlplane.yaml -n iofog
```

The iofogctl namespace is also the Kubernetes namespace. iofogctl installs the operator there, creates the `ControlPlane` resource and waits until the Controller API answers. Then it signs in with the bootstrap user and creates your user, `user@example.com`. This takes a few minutes while the load balancers get their addresses.

Check that it runs:

```bash
iofogctl get controllers -n iofog
kubectl -n iofog get pods
```

The Controller shows `online`. You see the operator, Controller, Router and two NATS pods running.

## 3. Add an Edgelet node

Save this as `node.yaml`. Replace the host, SSH user and key file with your own, and set `arch` to match the machine's CPU: `amd64`, `arm64`, `arm` or `riscv64`.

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
iofogctl deploy -f node.yaml -n iofog
iofogctl get agents -n iofog
```

iofogctl installs Edgelet on the machine over SSH and registers it with the Controller. The node shows `RUNNING` when it is ready. It can show `UNKNOWN` for up to 30 seconds first.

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
iofogctl deploy -f hello.yaml -n iofog
iofogctl get microservices -n iofog
```

When the microservice shows `RUNNING`, open the web server on the node:

```bash
curl http://192.168.1.20:8080
```

You get the nginx welcome page.

## 5. Open the EdgeOps Console

```bash
iofogctl view -n iofog
```

Sign in as `user@example.com` with the password from your file. The [EdgeOps Console guide](/docs/reference/edgeops-console/overview/) explains each screen.

## 6. Clean up

```bash
iofogctl delete all -n iofog
iofogctl delete namespace iofog
```

`delete all` tears down everything in the namespace: the application, the Edgelet node and the control plane.

## Next steps

- Learn how the operator runs the control plane: [How it works](/docs/reference/operator/how-it-works/).
- Every field of the control plane file is in [KubernetesControlPlane](/docs/reference/yaml/kubernetes-control-plane/), and every field of the node file in [Agent](/docs/reference/yaml/agent/).
