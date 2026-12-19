---
title: Installing Docker on the TaishanPi 3M
sidebar_label: Docker
description: Install the Docker engine on the vendor Debian 12 image of the TaishanPi 3M, with the iptables setting older images need.
---

# Installing Docker on the TaishanPi 3M {#installing-docker-on-the-taishanpi-3m}

**Applies to:** vendor Debian 12 and Ubuntu 24 images, not tested on Armbian · **Source:** [LCKFB wiki: Docker](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/), [LCKFB wiki: Docker installation](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/docker-install.html)

[Docker](https://www.docker.com/) is a container platform: an application and its dependencies are packed into a container that runs wherever Docker runs. The LCKFB wiki lists the Debian 12 and Ubuntu 24 images of the JLCLab TaishanPi 3M as the base for a Docker runtime. The installation below was written for Debian 12.

Docker's own instructions: [Install Docker Engine on Debian](https://docs.docker.com/engine/install/debian/).

## Before you start {#before-you-start}

Write the Debian 12 image to the TaishanPi 3M first (see [Installing a system](../getting-started/install-system.md#full-image)).

:::warning
The TaishanPi 3M must be connected to the network before these steps.
:::

## Required setting for images before 2026-03-06 {#required-setting-for-older-images}

On an image dated before `2026-03-06`, run these two commands before installing Docker:

```bash
sudo update-alternatives --set iptables /usr/sbin/iptables-legacy
sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy
```

They switch `iptables` and `ip6tables` to `legacy` mode so that Docker works.

## Install Docker {#install-docker}

:::note Mirrors for mainland China
In mainland China the installation can fail because of network problems. Several mirror sites offer the Docker install script with a mainland China package mirror already set. The commands below are the ones the wiki gives.
:::

Run one of these:

```bash
# Option 1: install Docker from the Alibaba Cloud mirror
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun

# Option 2: install Docker from the AzureChinaCloud mirror
curl -fsSL https://get.docker.com | bash -s docker --mirror AzureChinaCloud
```

If neither works, the wiki suggests the Xuanyuan mirror install script:

```bash
bash <(curl -fsSL https://xuanyuan.cloud/docker.sh)
```

## Check the installation {#check-the-installation}

```bash
docker --version
```

Output on the wiki's board:

```text
lckfb@TaishanPi-3M:~$ docker --version
Docker version 29.2.1, build a5c7197
```

:::note
To pull images faster from mainland China, add a Docker registry mirror yourself afterwards.
:::
