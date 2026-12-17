---
title: Release notes
description: What changed in ioFog 3.9 and 3.8, one line per feature, with links to the component changelogs.
sidebar_position: 1
---

# Release notes

One line per feature. Each component's `CHANGELOG.md` and GitHub release have the full list, including the security advisories each release fixes.

## 3.9

Current train: {{PLATFORM_TRAIN}}, with Edgelet {{EDGELET_VERSION}}, EdgeOps Console {{CONSOLE_VERSION}} and NATS {{NATS_VERSION}}. The [support matrix](/docs/releases/support-matrix/) lists every version.

### 3.9.6

- Security release: every component builds with Go 1.27.5 or patched npm packages. No new features.
- Every component repository publishes a software bill of materials at its root: `SBOM.md`, `sbom.cdx.json` (CycloneDX 1.6) and `sbom.spdx.json` (SPDX 2.3), kept current in CI.
- The Controller provisions `riscv64` and `arm` nodes.
- EdgeOps Console 1.2.0: a new look with a dark theme, and no fonts or scripts loaded from third-party sites.
- Edgelet 1.1.5 reads the Controller CA from a Windows path, and needs Docker 27.3 or later with `containerEngine: docker`.
- New minimums: the Go SDK needs Go 1.27.5; the iofogctl and Edgelet binaries for macOS need macOS 13.

### 3.9.5

- A NATS leaf can attach to other leaves, so a node can forward messages for the nodes behind it.
- A `microservice` or `agent` service can use a named Router as its bridge.
- With embedded sign-in, the Controller exchanges its sign-in codes over the local API port.

### 3.9.4

- A failed image pull no longer stops the running workload. The microservice status shows `imagePullStatus: failed` with the registry error, and Edgelet keeps retrying.
- Edgelet 1.1.4 fixes image, model and container pulls, crash recovery and startup DNS.

### 3.9.3

- `container.supplementalGroups` lets a non-root process join extra host groups, for example to use a device.
- `iofogctl exec` opens an interactive shell with a remote terminal.

### 3.9.0

- **AI models and knowledge.** `kind: Model` and `kind: Knowledge` pull model weights and datasets from OCI registries or Hugging Face and mount them into microservices.
- **Registries** declare `type: oci` or `type: hf`. `requiresCert`, `certificate` and `isSecure` are replaced by `ca` and `insecure`.
- **Container fields** on microservices: resource limits, security options, devices, tmpfs, CDI devices, working directory, entrypoint, ulimits and sysctls.

## 3.8

3.8.0 was a new start. There is no in-place upgrade from 3.7; see [Upgrade](/docs/releases/upgrade/).

- **Edgelet** replaces the Java agent on every node: the agent and its container runtime in one binary.
- **EdgeOps Console** replaces the old web console and ships inside the Controller image.
- **Embedded sign-in.** The Controller can run its own OpenID Connect sign-in.
- **Exec over WebSocket** into microservices and nodes.
- **Multi-architecture images.** A microservice lists one image per CPU architecture in `images`.

## Earlier releases

The release notes of 3.7 and older are in the [3.7 docs](pathname:///docs/3.7/getting-started/whats-new.html) and on each component's GitHub releases page.
