---
title: 在 TaishanPi 3M 上安装 Docker
sidebar_label: Docker
description: 在 TaishanPi 3M 的 LCKFB Debian 12 镜像上安装 Docker Engine，以及旧镜像需要的 iptables 设置。
---

# 在 TaishanPi 3M 上安装 Docker {#installing-docker-on-the-taishanpi-3m}

**适用于：** LCKFB Debian 12、Ubuntu 24 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：Docker](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/)、[LCKFB wiki：Docker 安装](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/docker/docker-install.html)

[Docker](https://www.docker.com/) 是一个容器化平台，可以把应用程序及其依赖打包到容器中，在任何支持 Docker 的环境里运行。LCKFB wiki 列出 JLCLab TaishanPi 3M 的 Debian 12 和 Ubuntu 24 镜像可以用来安装 Docker 运行环境。下面的安装步骤基于 Debian 12。

Docker 官方文档：[Install Docker Engine on Debian](https://docs.docker.com/engine/install/debian/)。

## 准备 {#before-you-start}

先给 TaishanPi 3M 烧录 Debian 12 系统镜像（见[安装系统](../getting-started/install-system.md#full-image)）。

:::warning
操作之前，请确保 TaishanPi 3M 已经连上网络。
:::

## 2026-03-06 之前的镜像需要的设置 {#required-setting-for-older-images}

如果使用的是 `2026-03-06` 之前的镜像，安装 Docker 之前需要先运行两个命令：

```bash
sudo update-alternatives --set iptables /usr/sbin/iptables-legacy
sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy
```

这两个命令将系统的 `iptables` 和 `ip6tables` 设置为 `legacy` 模式，以确保 Docker 能正常运行。

## 安装 Docker {#install-docker}

:::note 中国大陆镜像
在中国大陆安装 Docker 时可能因网络问题失败。一些镜像网站提供了 Docker 安装脚本，脚本中已配置中国大陆的软件源。下面是 wiki 给出的命令。
:::

运行以下任一命令：

```bash
# 方式一：阿里云镜像源安装Docker:
curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun

# 方式二：使用中国区AzureChinaCloud的镜像源安装Docker:
curl -fsSL https://get.docker.com | bash -s docker --mirror AzureChinaCloud
```

如果还是不行，wiki 建议使用轩辕镜像一键安装脚本：

```bash
bash <(curl -fsSL https://xuanyuan.cloud/docker.sh)
```

## 验证安装 {#check-the-installation}

```bash
docker --version
```

wiki 中开发板上的输出：

```text
lckfb@TaishanPi-3M:~$ docker --version
Docker version 29.2.1, build a5c7197
```

:::note
如需在中国大陆加速拉取镜像，之后需要自行添加 Docker 镜像加速源。
:::
