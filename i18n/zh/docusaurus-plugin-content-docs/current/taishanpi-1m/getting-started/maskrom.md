---
title: TaishanPi 1M 的 MaskROM 和 Loader 模式
sidebar_label: MaskROM 和 Loader 模式
description: 让 JLCLab TaishanPi 1M 进入 Loader 或 MaskROM 模式，通过 USB-C 烧录固件，或救活无法启动的板子。
---

# MaskROM 和 Loader 模式 {#maskrom-and-loader-mode}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：镜像烧录教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)、[常见问题](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)

JLCLab TaishanPi 1M 可以在两种模式下通过 USB-C 口接收固件。两种模式都需要在 PC 上安装 Rockchip
USB 驱动和烧录工具，见[安装系统](./install-system.md)。

## Loader 模式 {#loader-mode}

eMMC 上的引导程序还能用时，平常升级用这个模式。

1. 用支持数据传输的 USB-C 线把板子接到 PC。
2. 按住 REC 键，按一下 RST 再松开，REC 继续按住。
3. 烧录工具提示发现 LOADER 设备后松开 REC。

## MaskROM 模式 {#maskrom-mode}

引导程序损坏时用来救砖。

1. 拔掉 USB-C 线，让板子断电。
2. 用镊子短接 micro HDMI 接口旁标着 GND 和 MSK 的两个触点。
3. 保持短接，重新插上 USB-C 线。
4. 烧录工具提示发现 MASKROM 设备后松开，然后按 Loader 模式的步骤烧录镜像。

![micro HDMI 接口旁的 MaskROM 触点 GND 和 MSK](/img/taishanpi-1m/getting-started/maskrom-pads.webp)

## 从 microSD 启动 {#booting-from-microsd}

LCKFB 的资料说明了不带 eMMC 的版本可以从 microSD 卡启动，也可以用 microSD 升级卡把镜像写进 eMMC，
见[安装系统](./install-system.md#microsd-card)。TODO(source needed)：带 eMMC 版本的启动顺序。

## 下载失败时 {#when-the-download-fails}

LCKFB 的常见问题列出了下载 Boot 失败的两种常见原因：

- 自己换过 DDR 或 eMMC：焊接不良，或者型号不在支持列表里。
- 烧过自己编译的镜像之后就烧不进去了：用 microSD 做一张升级卡给 eMMC 更新固件
  （见[安装系统](./install-system.md#update-the-emmc-from-a-microsd-card)）。

LCKFB 给部分板子换用了另一款 DDR。用旧版 SDK 编译的镜像在 MaskROM 模式下会烧录失败，
解决办法是换上新版 `MiniLoaderAll.bin` 重新打包镜像，见[更新 MiniLoaderAll.bin](../low-level-dev/miniloader-update.md)。
