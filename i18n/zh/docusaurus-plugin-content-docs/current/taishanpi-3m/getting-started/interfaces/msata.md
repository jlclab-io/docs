---
title: mSATA 固态硬盘
sidebar_label: mSATA 固态硬盘
description: 在 LCKFB 厂商镜像下使用插在 TaishanPi 3M Mini PCIe 接口上的 mSATA 固态硬盘。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# mSATA 固态硬盘

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 mSATA 硬盘使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/msata.html)、[LCKFB wiki：Ubuntu24 mSATA 硬盘使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/msata.html)、[LCKFB wiki：Debian12 mSATA 硬盘使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/msata.html)、[LCKFB wiki：Buildroot mSATA 硬盘使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/msata.html)

<InterfaceLocator board="3m" side="rear" n={19} label="Mini PCIe 插槽" />

mSATA 是小型化的 SATA 接口，常用于笔记本电脑和嵌入式设备。JLCLab TaishanPi 3M 的 Mini PCIe 接口与 mSATA 物理兼容，可以插入 mSATA 固态硬盘扩展存储。

## 选择镜像 {#choose-an-image}

选择文件名中带有 `msata` 的镜像。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按照[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## 安装硬盘 {#fit-the-ssd}

![安装 mSATA 固态硬盘的 mini PCIe 插槽和固定螺丝](/img/taishanpi-3m/interfaces/msata-fit.webp)

把 mSATA 固态硬盘插入板子背面的 Mini PCIe 接口，并用螺丝固定。

## Android 14 {#android-14}

进入系统后，在“设置”应用中查看存储信息，确认系统已识别固态硬盘。

:::note
mSATA 通常会被识别为 U 盘存储设备。
:::

## Ubuntu 24 {#ubuntu-24}

用户 `lckfb` 的密码是 `lckfb`。有两种方式使用固态硬盘。

**在桌面上：** 桌面会出现新增的磁盘图标，双击后输入密码 `lckfb` 授权挂载。默认挂载地址是 `/media/lckfb/<设备名字>`，也可以在文件管理器中进入该目录。

**在终端中：** 按容量找到固态硬盘：

```bash
lsblk
```

创建挂载目录并挂载：

:::note
要挂载固态硬盘上实际存放数据的分区，例如 `/dev/sda2`，而不是整个设备 `/dev/sda`。
:::

```bash
sudo mkdir -p /media/lckfb/mSATA
sudo mount /dev/sda2 /media/lckfb/mSATA
```

进入挂载目录即可访问其中的文件。在 LCKFB 镜像上的完整操作过程：

```text
lckfb@localhost:~$ lsblk
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda            8:0    0 238.5G  0 disk
├─sda1         8:1    0    16M  0 part
└─sda2         8:2    0 238.5G  0 part
mmcblk0      179:0    0  57.8G  0 disk
...
lckfb@localhost:~$ sudo mkdir -p /media/lckfb/mSATA
lckfb@localhost:~$ sudo mount /dev/sda2 /media/lckfb/mSATA
lckfb@localhost:~$ ls -la /media/lckfb/mSATA/
```

## Debian 12 {#debian-12}

在桌面挂载时需要输入授权密码，以下任选其一：

- 用户 `linaro`，密码 `linaro`
- 用户 `lckfb`，密码 `lckfb`

挂载后可以在文件管理器中确认固态硬盘已被识别并能正常使用。

## Buildroot {#buildroot}

查看系统是否识别到固态硬盘：

```bash
ls /dev/sd*
```

`/dev/sda` 是固态硬盘，`/dev/sda1` 是它的第一个分区。创建挂载点并挂载第一个分区：

```bash
mkdir /mnt/msata
mount /dev/sda1 /mnt/msata
```

查看挂载情况：

```bash
df -h
```

```text
root@rk3576-buildroot:/# df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        57G  782M   53G   2% /
...
/dev/sda1       120G  768K  120G   1% /mnt/msata
```

:::warning
使用完毕后，先卸载分区再拔出固态硬盘：

```bash
umount /mnt/msata
```
:::
