---
title: Deploy a control plane
description: Pick where the ioFog control plane runs, open the ports, and deploy it with iofogctl or Helm.
sidebar_position: 1
---

# Deploy a control plane

The control plane is the Controller with its Router and NATS hub. You deploy it once per cluster, then add Edgelet nodes to it. To try ioFog first, use the [quick start on one machine](/docs/get-started/quick-start-local/).

## Pick where it runs

| Control plane | Use it when | YAML kind |
| --- | --- | --- |
| On one machine | You try ioFog or develop on your own machine | [`LocalControlPlane`](/docs/reference/yaml/local-control-plane/) |
| On Linux hosts | You run the Controller on one or more servers that iofogctl reaches over SSH | [`ControlPlane`](/docs/reference/yaml/remote-control-plane/) |
| On Kubernetes | You already run Kubernetes and want the operator to manage the Controller, Router and NATS | [`KubernetesControlPlane`](/docs/reference/yaml/kubernetes-control-plane/), or the [Helm chart](/docs/reference/operator/helm/) |

Edgelet nodes always run on hosts, whichever you pick.

## Steps

1. **Choose sign-in.** The control plane signs users in itself by default (`auth.mode: embedded`), so you don't need your own identity provider. To use one, see [External OIDC client setup](/docs/reference/controller/external-oidc-client-setup/) and [External OIDC providers](/docs/reference/controller/external-oidc-providers/).
2. **Open the network.** Allow the ports below.
3. **Prepare the hosts.** For hosts, set up SSH keys and passwordless `sudo` for the SSH user. For Kubernetes, make sure the cluster can give Services an external address.
4. **Deploy.** Write the YAML file for your kind and run `iofogctl deploy -f <file>`. The three quick starts show a working file for each kind.
5. **Add Edgelet nodes.** See [Add Edgelet nodes](/docs/use/add-edgelet-nodes/).

## Ports

These are the default inbound ports. You can change each one in the control plane YAML.

| Component | Port | Who connects |
| --- | --- | --- |
| Controller | TCP 51121 | The Controller API. Edgelet nodes and iofogctl connect here. |
| Controller | TCP 8008 | The EdgeOps Console. On Kubernetes, the Service exposes it on port 80. |
| Router | TCP 5671 | Messaging port |
| Router | TCP 45671 | Edge Routers on Edgelet nodes connect here |
| Router | TCP 55671 | Interior Routers connect to each other here |
| NATS | TCP 4222 | Client port. Internal only. |
| NATS | TCP 7422 | Leaf connections from Edgelet nodes |
| NATS | TCP 6222 | Cluster connections between NATS servers |
| NATS | TCP 8883 | MQTT |
| NATS | TCP 8222 | Monitoring. Internal only. |
| SSH | TCP 22 | iofogctl installs the Controller and Edgelet on hosts over SSH |

The Router ports and the NATS cluster, leaf and MQTT ports use TLS by default. Don't expose the NATS client and monitoring ports to the internet.

## Production settings

- **Database.** The Controller uses SQLite by default. For production or several Controllers, use MySQL or PostgreSQL. See [Controller configuration](/docs/reference/controller/controller-config/).
- **TLS.** Turn off `insecureAllowHttp` and give the Controller a certificate. See [Certificates and PKI](/docs/reference/controller/pki/), and for Kubernetes [Securing the cluster](/docs/reference/operator/securing-cluster/).
- **Access.** Give each person the least role they need. See the [RBAC reference](/docs/reference/controller/rbac-reference/).
