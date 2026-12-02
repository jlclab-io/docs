---
title: Installing 1Panel on the TaishanPi 3M
sidebar_label: 1Panel
description: Install the 1Panel web server management panel on the LCKFB Debian 12 image of the TaishanPi 3M and log in to it.
---

# Installing 1Panel on the TaishanPi 3M {#installing-1panel-on-the-taishanpi-3m}

**Applies to:** LCKFB vendor images (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: 1Panel](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/), [LCKFB wiki: 1Panel installation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/one-panel-install.html)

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

The script asks several questions; it prints them in Chinese. The wiki's answers, with the prompts translated in the comments:

```text
# Installation directory: press Enter for the default (/opt)
设置 1Panel 安装目录 (默认为 /opt):

# Docker not installed, install it? Answer y
检测到未安装 Docker，是否安装 [y/n]: y

# Configure a registry mirror for Docker? Answer y
是否要配置镜像加速 [y/n]: y

# Panel port: press Enter for the default
设置 1Panel 端口 (默认是 18061):
[1Panel 2026-03-02 10:19:32 install Log]: 您设置的端口是:  18061

# Panel security entrance: press Enter for the default
设置 1Panel 安全入口 (默认是 961053b89f):
[1Panel 2026-03-02 10:19:33 install Log]: 您设置的面板安全入口是 961053b89f

# Panel user: press Enter for the default
设置 1Panel 面板用户 (默认是 3eaa3a767d):
[1Panel 2026-03-02 10:19:35 install Log]: 您设置的面板用户是 3eaa3a767d

# Panel password: set a strong password, or press Enter for a random one (shown after the installation)
[1Panel 2026-03-02 10:19:35 install Log]: 设置 1Panel 面板密码，设置后按回车键继续 (默认是 d4c63a5336):

[1Panel 2026-03-02 10:20:12 install Log]: 正在配置 1Panel 服务
```

When the installation finishes, the script reports success and shows the panel address and the default account and password.

## Open 1Panel {#open-1panel}

The address and the account are shown at the end of the installation. If they were cleared from the screen, show them again with:

```bash
sudo 1panel user-info
```

The address is different on every installation. In the wiki's example it is `http://$LOCAL_IP:18061/961053b89f`.

- Replace `$LOCAL_IP` with the LAN IP address of the board (shown by `ifconfig`) and open the address in a browser to reach the 1Panel login page.
- Log in with the account and password shown by `sudo 1panel user-info`.

## Further use {#further-use}

For server management with 1Panel, see the official documentation: [https://1panel.cn/docs/v2/](https://1panel.cn/docs/v2/).
