---
title: 安装 LCKFB 厂商镜像
sidebar_label: 安装厂商镜像
description: 用 RKDevTool 把 LCKFB 厂商镜像（Android 14、Ubuntu 24、Debian 12、Buildroot）以完整镜像或分区镜像的方式写入 TaishanPi 3M 的 eMMC。
---

# 安装 LCKFB 厂商镜像 {#install-an-lckfb-vendor-image}

**适用于：** 原厂 Android 14、Ubuntu 24、Debian 12、Buildroot 镜像；Armbian 见[快速上手](./quick-start.md) · **来源：**[LCKFB wiki：成品镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/finished-image.html)、[LCKFB wiki：分散镜像烧录](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/img-download/distributed-image.html)

JLCLab TaishanPi 3M 的原厂镜像在 Windows 电脑上用瑞芯微的 RKDevTool 写入 eMMC，
走板上标有 OTG+DP 的 USB-C 口。镜像和工具都在原厂网盘里（见[下载](../downloads.md)）。
各个系统的介绍见 [LCKFB 厂商镜像](../other-systems/vendor-images.md)。

Linux 或 macOS 电脑可以改用 Maskrom Studio 写入成品镜像，见[**刷入 update.img**](../../troubleshooting.md#factory-system)。

如果要写入 Armbian 或 UEFI 固件，请看[快速上手](./quick-start.md)。

## 准备电脑 {#prepare-the-computer}

1. 在 LCKFB 网盘（见[下载](../downloads.md)）的 `开发工具` 目录下载瑞芯微 USB 驱动（DriverAssitant），解压后运行 `DriverInstall.exe`，安装瑞芯微 USB 驱动。
2. 在同一目录下载 RKDevTool 并解压。里面有工具本体 `RKDevTool.exe` 和一份中文使用文档（PDF）。

RKDevTool 有三个页面：

- **下载镜像**：烧录分区镜像。
- **升级固件**：烧录完整镜像。
- **高级功能**：擦除存储、解包 `.img` 镜像等，详见使用文档。

## 进入 Loader 模式 {#enter-loader-mode}

给板子供电，并把 OTG+DP 口接到电脑，然后：

1. 按住 `REC` 不放。
2. 按一下 `RST`（RESET）。
3. 等两秒后松开 `REC`。

板子进入 Loader 模式后，RKDevTool 就可以烧录镜像和使用高级功能。`REC` 按得太久会进入 MaskROM 模式，
一般在 MaskROM 模式下也能直接烧录（见 [MaskROM 与 Loader 模式](./maskrom.md)）。

## 完整镜像 {#full-image}

完整镜像（成品镜像）是一个包含整个系统的 `.img` 文件，例如 `update.img`。文件较大，但一步就能烧完。来源有两个：

- 网盘 `系统镜像` 目录里开箱即用的镜像。
- 自己编译厂商 SDK 生成的 `update.img`（见[底层开发](../low-level-dev/buildroot-sdk.md)）。

烧录步骤：

1. 进入 [Loader 模式](#enter-loader-mode)。
2. 建议执行：在 **高级功能** 页点击 **擦除所有**，等待完成。这一步不是必须的，但 LCKFB 推荐执行，以保证新镜像正确写入。
3. 在 **升级固件** 页点击 **固件**，选择 `.img` 文件。
4. 点击 **升级**，等待写入完成。
5. 接好屏幕，电源插到 PWR 口，系统就会启动。Debian 和 Ubuntu 第一次会自己先重启一次。
   用户名和密码见[这里](../other-systems/vendor-images.md#users-and-passwords)。

:::warning
擦除 eMMC 也会删掉上面的引导程序，例如 [UEFI 固件](../other-systems/uefi.md)。擦除后要紧接着写入镜像；eMMC 为空的板子只能进入 MaskROM 模式。
:::

## 分区镜像 {#partition-images}

完整系统也可以拆成每个分区一个镜像（分散镜像），例如 `u-boot.img`、`boot.img`、`recovery.img`、`dtbo.img`、`vbmeta.img`，
分别写入各自的分区。这在开发时很方便：只改了内核或 U-Boot，就只需要烧对应的分区。不同系统的分区不同，步骤一样。

1. 导入分区表，两种方式任选：
   - 在网盘 `系统镜像/分区结构文件` 目录下载对应系统的 `*.cfg` 文件：Ubuntu、Debian、Buildroot 用 `TaishanPi-3M-RK3576_Linux.cfg`，Android 用 `TaishanPi-3M-RK3576_Android.cfg`；
   - 使用 SDK 编译生成的文件：Ubuntu、Debian、Buildroot 是 `rockdev/config.cfg`，Android 是 `rockdev/Image-tspi_3m/config.cfg`。

   在 **下载镜像** 页导入 `config.cfg`，即可看到分区结构。这里 RKDevTool 可能把芯片显示为 RK3566，LCKFB 说明这是工具的显示 bug。
2. 只勾选要烧录的分区，例如烧内核就勾 `boot`。
3. 为每个勾选的分区选择镜像文件。
4. 进入 [Loader 模式](#enter-loader-mode)，开始烧录。执行完毕后，所选分区即已写入。

## 从 microSD 卡启动 {#microsd-card}

TaishanPi 3M 的 BootROM 先从 eMMC 启动，其次是 USB，从不从 microSD 卡启动（见[板子如何启动](./quick-start.md#how-the-board-boots)）。
不要为了让卡启动而擦除 eMMC：eMMC 为空时板子完全无法启动，只能从 [MaskROM 模式](./maskrom.md)重新烧写。
卡上的系统要通过 eMMC 上的引导程序来启动，例如 [UEFI 固件](../other-systems/uefi.md)。

卡槽在板子背面，与 SIM 卡槽合在一个卡座里：microSD 在上，SIM 在下。
