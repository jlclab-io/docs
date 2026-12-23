---
title: 从 microSD 启动 TaishanPi 4M
sidebar_label: 从 microSD 启动
description: 用 SDDiskTool 把原厂镜像写进 microSD 卡，让 JLCLab TaishanPi 4M 从卡启动。
---

# 从 microSD 启动 {#boot-from-microsd}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[它的页面](../armbian/index.md#install) · **来源：** [LCKFB wiki：TF 卡启动](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/img-download/tf-card-launch.html)

把系统放在 microSD 卡上，试不同的镜像时就不用每次都烧写 JLCLab TaishanPi 4M 的 eMMC。

## 启动顺序 {#boot-order}

RK3588 先尝试 eMMC，再尝试 microSD 卡。eMMC 里有有效的启动镜像时，开发板直接从 eMMC 启动，不会去看卡。要从卡启动，先擦除 eMMC：让开发板进入 [Loader 模式](./maskrom.md)，在 RKDevTool 里用 **擦除所有**（[安装系统](./install-system.md)）。

## 制作启动卡 {#write-the-card}

1. 从 [TaishanPi 3M 下载中心](../../taishanpi-3m/downloads.md)的开发工具目录获取 Rockchip 的 SDDiskTool（不分板子）并解压。
2. 用读卡器把 microSD 卡接到电脑。
3. 运行 `SD_Firmware_Tool.exe`，它会自动识别卡。
4. 选中这张卡，勾选 **SD启动**，点 **固件** 选择镜像。必须是成品镜像（`update.img` 这种），不能是分散镜像。
5. 开始写入，等待完成。

## 启动 {#boot}

把卡插进开发板背面的 microSD 卡槽，确认 eMMC 已经擦除，然后上电。
