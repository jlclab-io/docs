---
title: OpenClaw on the TaishanPi 3M
sidebar_label: Overview
description: What the LCKFB wiki provides for running the OpenClaw AI assistant framework on the TaishanPi 3M, and the order of the setup pages.
---

# OpenClaw on the TaishanPi 3M {#openclaw-on-the-taishanpi-3m}

**Applies to:** vendor Debian 12 and Ubuntu 24 images, not tested on Armbian · **Source:** [LCKFB wiki: OpenClaw](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/), [LCKFB wiki: OpenClaw documentation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/openclaw/openclaw-docs.html)

OpenClaw is an open source personal AI assistant framework. A message sent to it through a chat platform is analyzed by a large language model, OpenClaw carries out the matching action and replies on the same platform. It can run shell commands, read and write local files and run scripts on the machine it runs on, here the JLCLab TaishanPi 3M.

OpenClaw resources:

- Website: [https://openclaw.ai](https://openclaw.ai)
- GitHub repository: [https://github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)
- Documentation (Chinese): [https://docs.openclaw.ai/zh-CN](https://docs.openclaw.ai/zh-CN)
- Skills repository (ClawHub): [https://clawhub.ai](https://clawhub.ai)

## What the wiki provides {#what-the-wiki-provides}

The wiki uses the stock vendor image plus a manual installation:

1. Download a Debian 12 or Ubuntu 24 `.img` image from the system images folder `系统镜像/` (see [Downloads](../../downloads.md)).
2. Write it to the board as a full image (see [Installing a system](../../getting-started/install-system.md#full-image)).
3. Install OpenClaw with [Manual installation](./manual-installation.md).

## Setup pages {#setup-pages}

The configuration after the installation cannot be skipped. The basic configuration is a model API and a chat channel:

| Step | Page |
|---|---|
| 1 | [Manual installation](./manual-installation.md) |
| 2 | [Model API configuration](./model-api.md) (example: MiniMax) |
| 3 | [Feishu channel configuration](./feishu-channel.md) |
| Later | [Updating OpenClaw](./update.md) |

For everything beyond these pages, the wiki refers to the official OpenClaw documentation: [https://docs.openclaw.ai/zh-CN](https://docs.openclaw.ai/zh-CN) (the Chinese edition).
