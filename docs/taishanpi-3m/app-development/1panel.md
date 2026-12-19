---
title: Installing 1Panel on the TaishanPi 3M
sidebar_label: 1Panel
description: Install the 1Panel web server management panel on the vendor Debian 12 image of the TaishanPi 3M and log in to it.
---

# Installing 1Panel on the TaishanPi 3M {#installing-1panel-on-the-taishanpi-3m}

**Applies to:** vendor Debian 12 image, not tested on Armbian · **Source:** [LCKFB wiki: 1Panel](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/), [LCKFB wiki: 1Panel installation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/one-panel-install.html)

[1Panel](https://1panel.cn/) is an open source Linux server management panel with a web interface. The LCKFB wiki installs it on the Debian 12 image of the JLCLab TaishanPi 3M.

1Panel's own documentation: [1panel.cn/docs/v2](https://1panel.cn/docs/v2/).

## Before you start {#before-you-start}

Write the Debian 12 image to the TaishanPi 3M first (see [Installing a system](../getting-started/install-system.md#full-image)).

:::warning
The TaishanPi 3M must be connected to the network before these steps.
:::

## Required setting for images before 2026-03-06 {#required-setting-for-older-images}

On a Debian 12 image dated before `2026-03-06`, run these two commands first:

```bash
sudo update-alternatives --set iptables /usr/sbin/iptables-legacy
sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy
```

The 1Panel installer also installs [Docker](./docker.md), and Docker manages the network with `iptables`. The commands switch `iptables` and `ip6tables` to `legacy` mode so that 1Panel works.

## Switch to root {#switch-to-root}

The installation needs `root` rights:

```bash
sudo su -
```

:::note
The default password of the `root` user is `root`, unless it was changed.
:::

## Install 1Panel {#install-1panel}

:::tip
Install over an **SSH connection** to the board, **not the serial console**. The serial console can have input problems that break the installation.
:::

As `root`, run the 1Panel install script, which downloads and installs 1Panel:

```bash
bash -c "$(curl -sSL https://resource.fit2cloud.com/1panel/package/v2/quick_start.sh)"
```

The script asks several questions (in Chinese). The wiki answers them as follows:

1. Installation directory: press Enter for the default, `/opt`.
2. Docker is not installed, install it: `y`.
3. Configure a registry mirror for Docker: `y`.
4. Panel port: press Enter for the default.
5. Panel security entrance: press Enter for the default.
6. Panel user: press Enter for the default.
7. Panel password: set a strong password, or press Enter for a random one.

When the installation finishes, the script reports success and shows the panel address and the default account and password.

## Open 1Panel {#open-1panel}

The address and the account are shown at the end of the installation. If they were cleared from the screen, show them again with:

```bash
sudo 1panel user-info
```

The address is different on every installation.

- Replace `$LOCAL_IP` with the LAN IP address of the board (shown by `ifconfig`) and open the address in a browser to reach the 1Panel login page.
- Log in with the account and password shown by `sudo 1panel user-info`.

## Further use {#further-use}

For server management with 1Panel, see the official documentation: [https://1panel.cn/docs/v2/](https://1panel.cn/docs/v2/).
