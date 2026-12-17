---
title: Upgrade
description: Upgrade an ioFog cluster in place from 3.8 or any 3.9 release, and move from 3.7 or older with a new install.
sidebar_position: 2
---

# Upgrade

ioFog {{PLATFORM_TRAIN}} upgrades in place from every earlier 3.9 release and from 3.8.0. You keep the same Controller database; the Controller adds the columns it needs at startup.

| You are on | What to do |
| --- | --- |
| 3.9.0 to 3.9.5 | Bump the image tags, as below. |
| 3.8.0 | Bump the image tags, then make the 3.9 changes in [From 3.8.0](#from-380). |
| 3.7 or older | No in-place upgrade. Install 3.9 new and move your applications. See [From 3.7 or older](#from-37-or-older). |

## Before you start

1. Read the [release notes](/docs/releases/release-notes/).
2. Save your control plane YAML, node YAML and application YAML.
3. Plan a maintenance window. Upgrade the control plane first, then the Edgelet nodes.

## Steps

1. **Upgrade iofogctl** on your workstation to {{IOFOGCTL_VERSION}}.
2. **Bump the versions** in your control plane YAML: Controller `{{CONTROLLER_VERSION}}`, Router `{{ROUTER_VERSION}}`, NATS `{{NATS_VERSION}}`, and the Edgelet version in `systemAgent`, `{{EDGELET_VERSION}}`. Or remove the tags and let iofogctl fill in the images of its release.
3. **Apply the control plane YAML:**

   ```bash
   iofogctl deploy -f controlplane.yaml
   ```

   On Kubernetes, upgrade the operator or the Helm chart to {{OPERATOR_VERSION}} first, then apply your `KubernetesControlPlane` file.

4. **Upgrade the Edgelet nodes** to {{EDGELET_VERSION}} once the control plane is healthy:

   ```bash
   iofogctl upgrade agent edge-1 --semver v{{EDGELET_VERSION}}
   ```

   Or, on the node itself:

   ```bash
   sudo sh /usr/share/edgelet/install.sh --upgrade --version=v{{EDGELET_VERSION}}
   ```

5. **Check** the result:

   ```bash
   iofogctl describe controlplane
   iofogctl get agents
   ```

If a NATS leaf relied on an implicit allow for `$MQTT.>`, add an explicit MQTT permission before you roll a NATS image from 2.15.2 on.

## From 3.8.0

3.9 changed a few fields:

- Registries: `requiresCert`, `certificate` and `isSecure` are gone. Use `type` (`oci` or `hf`), and optional `ca` and `insecure`.
- Agents: `deviceScanFrequency`, `bluetoothEnabled` and `abstractedHardwareEnabled` are gone. Use `edgeGuardFrequency` for attestation.
- Deploy `Model` and `Knowledge` resources before a microservice binds them. The new container fields are optional.

## From 3.7 or older

3.8.0 replaced the Java agent with Edgelet and changed the Controller database, so there is no in-place upgrade from 3.7 or older.

1. Export the application YAML you want to keep from the old Controller.
2. Install a new 3.9 control plane. The [quick starts](/docs/get-started/what-is-iofog/#where-to-start) and [Deploy a control plane](/docs/use/deploy-a-control-plane/) show how.
3. Install Edgelet on every node. Don't reuse the Java agent. See [Add Edgelet nodes](/docs/use/add-edgelet-nodes/).
4. Rename the changed fields in your application YAML, as listed in [Coming from ioFog 3.7](/docs/releases/coming-from-3-7/), and deploy it on the new Controller.

## Roll back

Redeploy the previous control plane tags, then downgrade the nodes with `iofogctl upgrade agent NAME --semver <previous Edgelet version>`. Test a rollback in a lab cluster first.
