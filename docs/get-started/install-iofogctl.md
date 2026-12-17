---
title: Install iofogctl
description: What iofogctl does, and how to install it on Linux, macOS or Windows.
sidebar_position: 4
---

# Install iofogctl

iofogctl is the ioFog command-line tool. It runs on your workstation. You use it to:

- Deploy a control plane on one machine, on Linux hosts over SSH, or on Kubernetes.
- Add, upgrade and remove Edgelet nodes.
- Apply YAML files for applications, models, secrets and every other resource, with `iofogctl deploy -f`.
- Read status and logs, and open a shell in a microservice or on a node.

One iofogctl can manage several clusters. It keeps its settings in `~/.iofog/v3`. Use the iofogctl version that matches your platform train, {{PLATFORM_TRAIN}}.

## Linux

The installer script adds the ioFog package repository. Then install the package:

```bash
wget -q -O - https://iofog.datasance.com/iofogctl_installer.sh | sudo bash
sudo apt install -y iofogctl   # Debian, Ubuntu
sudo yum install -y iofogctl   # RHEL, CentOS, Fedora
```

Release binaries are built for amd64, arm64, armv6 and armv7.

## macOS

iofogctl needs macOS 13 or later. Use Homebrew:

```bash
brew tap eclipse-iofog/iofogctl
brew install iofogctl
```

## Windows

Download `iofogctl_{{IOFOGCTL_VERSION}}_windows_amd64.exe` from the [iofogctl v{{IOFOGCTL_VERSION}} release](https://github.com/eclipse-iofog/iofogctl/releases/tag/v{{IOFOGCTL_VERSION}}). Rename it to `iofogctl.exe` and put it in a folder on your `PATH`.

If you run a control plane with Docker Desktop, run iofogctl from WSL2 and install it there with the Linux steps.

## Check the install

```bash
iofogctl version
```

The output shows the iofogctl version, {{IOFOGCTL_VERSION}}.

## Shell completion

Run `iofogctl completion bash`, or `zsh`, `fish` or `powershell`, and follow the instructions it prints.

## Next steps

- Run a cluster: [Quick start on one machine](/docs/get-started/quick-start-local/).
- Look up any command in the [iofogctl command reference](/docs/reference/cli/iofogctl/iofogctl/).
