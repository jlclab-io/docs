---
title: TaishanPi 1M 的 MaskROM 和 Loader 模式
sidebar_label: MaskROM 和 Loader 模式
description: 让 JLCLab TaishanPi 1M 进入 Loader 或 MaskROM 模式，通过 USB-C 烧录固件，或救活无法启动的板子。
---

# MaskROM 和 Loader 模式 {#maskrom-and-loader-mode}

**适用于：** 任何系统 · **来源：** [LCKFB wiki：镜像烧录教程](https://wiki.lckfb.com/zh-hans/tspi-rk3566/img-download/img-download.html)、[常见问题](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/)

JLCLab TaishanPi 1M 可以在两种模式下通过 USB-C 口接收固件，两种模式下屏幕都是黑的。

| | 电脑上要有 |
|---|---|
| Windows 电脑，写原厂镜像 | 瑞芯微 USB 驱动和 RKDevTool（[安装系统](./install-system.md)） |
| Linux 或 macOS，写 Armbian、UEFI 固件、Windows 或[原厂镜像](../../troubleshooting.md#factory-system) | Maskrom Studio，不用装驱动（[快速上手](./quick-start.md#armbian-on-the-emmc)） |

拿不准用哪种，就用 MaskROM 模式，它总能进。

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
4. 电脑上的工具提示发现 MASKROM 设备（USB ID `2207:350a`）后松开，然后写入镜像。

没有反应就拔掉线再来一次：要先短接，再插线。线要能传数据，并且直接插在电脑上
（见[故障排除](../../troubleshooting.md#board-not-seen)）。

板上已经有 [UEFI 固件](../other-systems/uefi.md)时不用镊子，在 Boot Manager 里选 **Reset to MaskROM** 就行。

![micro HDMI 接口旁的 MaskROM 触点 GND 和 MSK](/img/taishanpi-1m/getting-started/maskrom-pads.webp)

## 从 microSD 启动 {#booting-from-microsd}

原厂资料说明了不带 eMMC 的版本可以从 microSD 卡启动，也可以用 microSD 升级卡把镜像写进 eMMC，
见[安装系统](./install-system.md#microsd-card)。带 eMMC 的版本先从 eMMC 启动，再轮到卡。

## 下载失败时 {#when-the-download-fails}

原厂常见问题列出了下载 Boot 失败的两种常见原因：

- 自己换过 DDR 或 eMMC：焊接不良，或者型号不在支持列表里。
- 烧过自己编译的镜像之后就烧不进去了：用 microSD 做一张升级卡给 eMMC 更新固件
  （见[安装系统](./install-system.md#update-the-emmc-from-a-microsd-card)）。

LCKFB 给部分板子换用了另一款 DDR。用旧版 SDK 编译的镜像在 MaskROM 模式下会烧录失败，
解决办法是换上新版 `MiniLoaderAll.bin` 重新打包镜像，见[更新 MiniLoaderAll.bin](../low-level-dev/miniloader-update.md)。
