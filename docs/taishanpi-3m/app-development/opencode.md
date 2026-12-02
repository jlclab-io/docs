---
title: Installing OpenCode on the TaishanPi 3M
sidebar_label: OpenCode
description: Install the OpenCode AI coding agent on the LCKFB Debian 12 image of the TaishanPi 3M and run a first test.
---

# Installing OpenCode on the TaishanPi 3M {#installing-opencode-on-the-taishanpi-3m}

**Applies to:** LCKFB vendor images (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: OpenCode](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/), [LCKFB wiki: OpenCode installation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/opencode/opencode-install.html)

[OpenCode](https://opencode.ai/zh) is an open source AI coding agent that works in the terminal. The LCKFB wiki installs it on the Debian 12 image of the JLCLab TaishanPi 3M.

Uses on the board that the wiki names:

- **Code and script generation:** describe the function in natural language and OpenCode writes the code.
- **Project deployment:** OpenCode handles the details of deploying a project to the board.
- **Board debugging:** OpenCode analyzes error logs, suggests fixes and can generate and run a fix.

OpenCode's own documentation: [opencode.ai/docs/zh-cn](https://opencode.ai/docs/zh-cn).

## Before you start {#before-you-start}

Write the Debian 12 image to the TaishanPi 3M first (see [Installing a system](../getting-started/install-system.md#full-image)).

:::warning
The TaishanPi 3M must be connected to the network before these steps.
:::

## Install {#install}

Use the official install script:

```bash
curl -fsSL https://opencode.ai/install | bash
```

After the installation, **restart the SSH session**, then check the installation:

```bash
opencode --version
```

## Open the OpenCode terminal interface {#open-the-opencode-terminal-interface}

:::warning
Use `opencode` over an **SSH connection** to the board, **not the serial console**. The serial console can have input problems that stop `opencode` from working.
:::

Start the interactive interface:

```bash
opencode
```

Type `exit` to leave the interactive interface.

## Test {#test}

The test uses one of the free models built into `opencode`. Type this in the `opencode` interface (the wiki's prompt, Chinese for "Introduce yourself"):

```text
介绍一下你自己
```

## Further use {#further-use}

The official documentation has detailed instructions for the code tasks OpenCode can do. The wiki points to this page for the terminal interface: [https://opencode.ac.cn/docs/tui/](https://opencode.ac.cn/docs/tui/).
