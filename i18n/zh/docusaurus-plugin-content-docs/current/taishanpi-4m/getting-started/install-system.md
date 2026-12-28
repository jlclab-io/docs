---
title: 给 TaishanPi 4M 安装系统
sidebar_label: 安装系统
description: 用 RKDevTool 把 LCKFB 成品镜像或分区镜像烧进 JLCLab TaishanPi 4M 的 eMMC。
---

# 安装系统 {#install-a-system}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[它的页面](../armbian/index.md) · **来源：** [LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/finished-image.html)、[LCKFB wiki：分散镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/distributed-image.html)

LCKFB 给 JLCLab TaishanPi 4M 的镜像有两种形式：

- **成品镜像**（`update.img`）：一个文件就是完整的系统。体积大，但一步就能烧完。
- **分散镜像**（`u-boot.img`、`boot.img`、`recovery.img`、`dtbo.img`、`vbmeta.img` 等）：每个分区一个文件。开发时只想更新某一部分（比如内核）就很方便。

两种都在 Windows 上用 RKDevTool，通过标有 OTG 的 USB-C 口烧录。
Linux 或 macOS 电脑可以改用 Maskrom Studio 写入成品镜像，见[**刷入 update.img**](../../troubleshooting.md#factory-system)。

## 安装 Rockchip 驱动 {#install-the-rockchip-driver}

Rockchip 的 USB 驱动安装程序 DriverAssistant 不分板子。LCKFB 把它放在 [TaishanPi 3M 下载中心](../../taishanpi-3m/downloads.md)的开发工具目录里。解压后运行 `DriverInstall.exe`。

## 获取 RKDevTool {#get-rkdevtool}

从[下载中心](../downloads.md)的开发工具目录下载 RKDevTool 压缩包并解压，里面有 `RKDevTool.exe` 和这个工具的 PDF 使用文档。

RKDevTool 有三个页面：

| 页面 | 用途 |
|---|---|
| 下载镜像 | 烧录分散镜像 |
| 升级固件 | 烧录成品镜像 |
| 高级功能 | 擦除存储、解包 `.img` 等功能（见 PDF 文档） |

## 烧录成品镜像 {#flash-a-complete-image}

1. 准备镜像：下载中心里现成的镜像，或者自己用 SDK 编译出的 `update.img`
   （[Android SDK](../low-level-dev/android-sdk.md)、[Linux SDK](../low-level-dev/linux-sdk.md)）。
2. 让开发板进入 [Loader 模式](./maskrom.md)。
3. 建议：在 **高级功能** 里点 **擦除所有**，等擦除成功。这一步不是必须的，但能避免 eMMC 上旧数据带来的问题。
4. 在 **升级固件** 里点 **固件**，选中 `.img` 文件。
5. 点 **升级**，等待下载完成。
6. 显示器接到 HDMI 输出口，系统就会启动。没有的话，看[故障排除](../../troubleshooting.md#does-not-start)。
   用户名和密码见[这里](../other-systems/index.md#logging-in)。

## 烧录分散镜像 {#flash-partition-images}

下面以只烧内核为例，其他分区做法相同。Android 和 Linux 系统的分区结构不一样。

1. 导入分区结构：在 **下载镜像** 页面的列表里右键，导入自己编译 SDK 生成的 `.cfg` 文件：Linux 系统是 `rockdev/config.cfg`，Android 是 `rockdev/Image-tspi_4m/config.cfg`。

   工具里可能显示 RK3566。LCKFB 说明这是显示上的 bug，不影响使用。
2. 勾选要烧的分区，为每个分区选择镜像文件。
3. 让开发板进入 [Loader 模式](./maskrom.md)，点 **执行**。

## 另见 {#see-also}

- [从 microSD 启动](./boot-from-microsd.md)。
- [下载](../downloads.md)。
