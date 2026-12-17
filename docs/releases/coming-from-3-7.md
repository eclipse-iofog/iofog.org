---
title: Coming from ioFog 3.7
description: The names and fields that changed between ioFog 3.7 and 3.9.
sidebar_position: 3
---

# Coming from ioFog 3.7

If you ran ioFog 3.7, most ideas still hold: a Controller, nodes that connect to it, and applications in YAML. These names changed in 3.8 and 3.9.

| ioFog 3.7 | ioFog 3.9 |
| --- | --- |
| Agent (the Java agent on each node) | Edgelet. The YAML kind is still `Agent`. |
| ECN Viewer | EdgeOps Console, built into the Controller |
| Edge Compute Network (ECN) | Cluster |
| Keycloak for sign-in | Embedded sign-in by default, or your own OpenID Connect provider |
| `fogType` | `arch` |

There is no in-place upgrade from 3.7. [Upgrade](/docs/releases/upgrade/#from-37-or-older) has the steps.

## Renamed fields

| 3.7 field | 3.9 field |
| --- | --- |
| `dockerUrl` | `containerEngineUrl` |
| `dockerPruningFrequency` | `pruningFrequency` |
| `fogType` / `fogTypeId` | `arch` / `archId` |
| `viewerUrl` | `consoleUrl` |
| `VIEWER_*` environment variables | `CONSOLE_*` |
| `SSL_*` environment variables | `TLS_*` |

For the Edgelet command line, [Migration from the iofog-agent CLI](/docs/reference/edgelet/migration-from-iofog-agent-cli/) maps the old agent commands to the new ones.

The 3.7 docs stay online, unchanged, under [Older releases](/docs/older-releases/).
