---
title: 在 TaishanPi 3M 上安装 1Panel
sidebar_label: 1Panel
description: 在 TaishanPi 3M 的 LCKFB Debian 12 镜像上安装 1Panel 服务器运维管理面板并登录。
---

# 在 TaishanPi 3M 上安装 1Panel {#installing-1panel-on-the-taishanpi-3m}

**适用于：** LCKFB 厂商镜像（Debian 12）。未在 Armbian 上公开测试。来源：[LCKFB wiki：1Panel](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/)、[LCKFB wiki：1Panel 安装](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/one-panel/one-panel-install.html)

[1Panel](https://1panel.cn/) 是一个开源的 Linux 服务器运维管理面板，提供 Web 管理界面。LCKFB wiki 在 JLCLab TaishanPi 3M 的 Debian 12 镜像上安装它。

1Panel 官方文档：[1panel.cn/docs/v2](https://1panel.cn/docs/v2/)。

## 准备 {#before-you-start}

先给 TaishanPi 3M 烧录 Debian 12 系统镜像（见[安装系统](../getting-started/install-system.md#full-image)）。

:::warning
操作之前，请确保 TaishanPi 3M 已经连上网络。
:::

## 2026-03-06 之前的镜像需要的设置 {#required-setting-for-older-images}

如果使用的是 `2026-03-06` 之前的 Debian 12 镜像，先运行两个命令：

```bash
sudo update-alternatives --set iptables /usr/sbin/iptables-legacy
sudo update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy
```

安装 1Panel 时会自动安装 [Docker](./docker.md)，而 Docker 需要用 `iptables` 进行网络管理，因此要把系统的 `iptables` 和 `ip6tables` 设置为 `legacy` 模式，以确保 1Panel 正常运行。

## 切换到 root {#switch-to-root}

安装 1Panel 需要 `root` 权限：

```bash
sudo su -
```

:::note
`root` 用户的默认密码是 `root`（如果之前没有修改过）。
:::

## 安装 1Panel {#install-1panel}

:::tip
推荐**通过 SSH 连接到开发板**进行安装，**不要使用串口终端**。串口终端可能存在输入问题，导致无法正常安装 1Panel。
:::

以 `root` 用户运行 1Panel 一键安装脚本，自动完成下载和安装：

```bash
bash -c "$(curl -sSL https://resource.fit2cloud.com/1panel/package/v2/quick_start.sh)"
```

安装过程：

```text
# 直接回车默认位置即可
设置 1Panel 安装目录 (默认为 /opt):

# 输入y同意安装
检测到未安装 Docker，是否安装 [y/n]: y

# 输入y同意配置docker镜像加速
是否要配置镜像加速 [y/n]: y

# 直接回车默认即可
设置 1Panel 端口 (默认是 18061):
[1Panel 2026-03-02 10:19:32 install Log]: 您设置的端口是:  18061

# 直接回车默认即可
设置 1Panel 安全入口 (默认是 961053b89f):
[1Panel 2026-03-02 10:19:33 install Log]: 您设置的面板安全入口是 961053b89f

# 直接回车默认即可
设置 1Panel 面板用户 (默认是 3eaa3a767d):
[1Panel 2026-03-02 10:19:35 install Log]: 您设置的面板用户是 3eaa3a767d

# 输入面板密码，建议设置一个比较复杂的密码，如果想随机就直接回车即可，安装完成之后会显示默认的密码
[1Panel 2026-03-02 10:19:35 install Log]: 设置 1Panel 面板密码，设置后按回车键继续 (默认是 d4c63a5336):

[1Panel 2026-03-02 10:20:12 install Log]: 正在配置 1Panel 服务
```

安装完成后，脚本会提示安装成功，并显示访问 1Panel 的地址和默认的账号密码。

## 访问 1Panel {#open-1panel}

访问地址和账号密码会在安装结束时显示。如果已经被清屏，可以用下面的命令重新查看：

```bash
sudo 1panel user-info
```

每次安装的访问地址都不同。wiki 的示例中访问地址为 `http://$LOCAL_IP:18061/961053b89f`。

- 将 `$LOCAL_IP` 替换为开发板的局域网 IP 地址（用 `ifconfig` 查看），在浏览器中打开即可进入 1Panel 登录页面。
- 登录时输入 `sudo 1panel user-info` 显示的账号和密码。

## 更多使用教程 {#further-use}

1Panel 的服务器管理用法请参考官方文档：[https://1panel.cn/docs/v2/](https://1panel.cn/docs/v2/)。
