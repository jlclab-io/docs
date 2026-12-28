---
title: TaishanPi 3M 上的 Armbian
sidebar_label: Armbian
description: JLCLab TaishanPi 3M 在 Armbian vendor 和 edge 内核下的功能情况、屏幕自动识别、EC20 4G 模块和已知限制。
---

import {ArmbianBoard, ArmbianImages, ArmbianMaintainer, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 3M 上的 Armbian {#armbian-on-the-taishanpi-3m}

自 2026 年 11 月起，Armbian 以社区支持板卡（community）的形式支持 JLCLab TaishanPi 3M。

<ArmbianMaintainer slug="lckfb-taishanpi-3m" line />

<ArmbianBoard slug="lckfb-taishanpi-3m" />

## 下载 {#download}

选一个喜欢的桌面。安装方法见[快速上手](../getting-started/quick-start.md)。

<ArmbianImages slug="lckfb-taishanpi-3m" />

## 硬件实测 {#what-works}

以下是 2026 年 11 月 Armbian 加入这块板时，在一块板上做的一次测试的结果：Debian trixie GNOME 镜像，
当时的 vendor 内核（Linux 6.1）和 edge 内核（Linux 7.3）。

| | vendor | edge |
|---|---|---|
| 以太网、Wi-Fi、蓝牙、USB、eMMC、microSD、RTC | 可用 | 可用 |
| HDMI | 可用 | 可用 |
| USB-C DisplayPort，与 DSI 屏同时使用 | 可用，最高 1080p | 可用，2560 x 1440 60 Hz |
| 10.1 寸 DSI 屏和触摸（[C41409463](../accessories.md#101-inch-mipi-dsi-touch-screen-800-x-1280)） | 可用 | 可用 |
| GPU（Panfrost） | 可用 | 可用 |
| 音频：耳机、板载麦克风 | 可用 | 可用 |
| 耳机麦克风 | 没有结果 | 不可用 |
| 风扇 | 可用 | 可用 |
| NPU | 没有结果 | 可用（Rocket 驱动） |
| EC20 4G：上网、通话、短信 | 可用 | 可用 |
| MIPI 摄像头（IMX415） | 可用 | 不可用：主线没有 RK3576 摄像头采集驱动 |

没有结果的：Ubuntu noble 和 resolute 镜像、另外两款屏幕、Mini PCIe 插槽里的 PCIe 和 SATA 卡、
耳机麦克风、vendor 下的 NPU，以及 EC20 的 GNSS。

edge 的结果来自手动拷入板级文件的镜像；当时还没烧录过全新构建的 edge 桌面镜像。

## Armbian 内核设备树状态 {#device-tree-status}

下表是对 Armbian 各内核为这块板提供的设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi-3m" />

<CompareWithOthers slug="lckfb-taishanpi-3m" />

## NPU {#npu}

edge 上通过 charsiu、vendor 上通过 Rockchip 的 RKNN 和 RKLLM 使用 NPU，见[使用 NPU](../app-development/npu.md)。

## 屏幕自动识别 {#screen-detection}

服务 `lckfb-tspi-3m-screen` 每次开机都会探测 I2C0 上的触摸芯片，并为接上的官方屏幕启用对应的 overlay：

| 检测到的触摸芯片 | Overlay |
|---|---|
| `0x5d` 上的 Goodix，配置为 1200 x 1920 | `dsi-1200x1920-10-1inch` |
| `0x5d` 上的 Goodix，其他分辨率 | `dsi-c41409463` |
| `0x38` 上的 Hynitron CST128 | `dsi-c42388916` |

检测结果与 `/boot/armbianEnv.txt` 中 `overlays=` 里的 `dsi-*` 项不一致时，服务会改写这一项并重启一次。
同一结果最多只重启一次，所以识别出错也不会造成反复重启。两个内核下 overlay 名称相同。

想自己指定 overlay：在 `/etc/default/lckfb-tspi-3m-screen` 里设 `SCREEN_AUTODETECT=no`，
再编辑 `/boot/armbianEnv.txt` 中的 `overlays=`。

DSI 排线请在断电状态下插拔。

通过 [UEFI 固件](../other-systems/uefi.md)启动时（设备树由固件提供），这个服务什么都不做
。

## EC20 4G 模块 {#ec20-4g-module}

vendor 内核下默认为 Mini PCIe 插槽中的 EC20 供电（overlay `ec20-4g`），edge 在设备树里完成同样的事。
插槽里插 PCIe 或 SATA 卡时，需要改用 `pcie` 或 `sata` overlay。

- **上网：** 通过镜像自带的 ModemManager。
- **通话：** 通话音频走模块的 USB 音频功能。用户服务 `lckfb-tspi-3m-call-audio`
  只在通话期间把它接到扬声器和麦克风。
- **短信和拨号：** GNOME 镜像自带 GNOME Calls 和 Chatty。

桌面镜像还会安装含中日韩字形的字体，所以这些文字的短信能正常显示。

只支持 VoLTE 的 SIM 卡，在解锁后大约半分钟内拨打电话会失败，要等模块完成 IMS 注册。

## 音频 {#audio}

镜像为两个内核分别提供了 ES8388 的 ALSA UCM 配置，并附带 WirePlumber 规则：
为四个声卡设备命名，并把板载编解码芯片设为默认输出。没有这些规则时，默认输出是 DisplayPort。

## 蓝牙 {#bluetooth}

vendor 内核下，AP6256 的蓝牙由 `tspi3m-bluetooth` 服务通过 `hciattach` 启动。edge 使用主线的串口设备驱动。

## 摄像头 {#camera}

vendor 内核的镜像会安装 `camera-engine-rkaiq-rk3576`（Rockchip 的 3A 服务），桌面镜像还会安装
`rk-pw-camera`，让桌面应用能用上 ISP。vendor 的 GNOME 镜像自带 GNOME Snapshot。

## 已知限制 {#known-limits}

以下是 Armbian 加入这块板时（2026 年 11 月）列出的限制；之后的反馈见 [Armbian 论坛](https://forum.armbian.com/)。

- vendor 内核下，使用 DSI 屏时 DisplayPort 最高只到 1080p。edge 没有这个限制。
- 3.1 寸屏在 edge 下没有触摸：CST128 触摸芯片的驱动没有启用。
- Ubuntu noble：WirePlumber 规则采用 0.5 格式，noble 的 WirePlumber 0.4.17 读不了。

## 配合 UEFI 固件 {#with-the-uefi-firmware}

TaishanPi 3M 上的 Armbian 也可以通过 [UEFI 固件](../other-systems/uefi.md)启动：既可以从固件的启动菜单启动
Armbian 自己的 U-Boot，也可以通过 GRUB 启动。屏幕服务和 edge 的音频配置在这两种启动方式下都能正常工作。
