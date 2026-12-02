---
title: TaishanPi 3M 概览
sidebar_label: 概览
description: JLCLab TaishanPi 3M（Rockchip RK3576）的规格、接口和入门入口。
---

import {BoardHero, QuickLinks} from '@site/src/components/BoardHome';
import {LatestRelease, ArmbianKernels} from '@site/src/components/Generated';

# TaishanPi 3M 概览 {#taishanpi-3m-overview}

JLCLab TaishanPi 3M 是一块基于 Rockchip RK3576 的单板计算机。销售型号为
"LCSC-TaishanPi-3M"，早期资料里也叫 LCKFB Taishan Pi 3M（立创·泰山派 3M）。

<BoardHero
  photo={require('@site/static/img/boards/taishanpi-3m.webp').default}
  alt="TaishanPi 3M 正面"
  facts={[
    {label: 'SoC', value: 'Rockchip RK3576'},
    {label: 'CPU', value: '4 x Cortex-A72 + 4 x Cortex-A53'},
    {label: 'NPU', value: '最高 6 TOPS'},
    {label: '内存', value: 'LPDDR5，2 到 16 GB'},
    {label: '显示', value: 'HDMI、USB-C DisplayPort、MIPI DSI'},
    {label: '网络', value: '千兆以太网、Wi-Fi 和蓝牙'},
    {label: 'Armbian', value: <>板卡 ID <code>lckfb-taishanpi-3m</code>，内核 <ArmbianKernels slug="lckfb-taishanpi-3m" /></>},
    {label: 'UEFI', value: <>edk2-rk3576 <LatestRelease repo="edk2-rk3576" /></>},
  ]}
/>

<QuickLinks
  tiles={[
    {title: '快速上手', to: './getting-started', text: '板子从哪里启动，以及运行 Armbian 的两种方式。'},
    {title: '硬件资料', to: './hardware', text: '40-pin 引脚、尺寸、原理图、启动模式。'},
    {title: 'Armbian', to: './armbian', text: 'vendor 和 edge 内核下各功能的情况。'},
    {title: 'UEFI 固件', to: './uefi', text: '安装固件、从固件启动 Armbian、Windows on Arm。'},
    {title: '配件', to: './accessories', text: '屏幕、摄像头、4G、Wi-Fi、电源和散热。'},
    {title: '购买', to: './where-to-buy', text: '立创商城编号和购买链接。'},
    {title: '常见问题', to: './faq', text: '常见问题与简短解答。'},
    {title: '帮助与联系', to: '../contact', text: '硬件、Armbian 或 UEFI 的问题去哪里问。'},
  ]}
/>

## 规格 {#specifications}

| | |
|---|---|
| SoC | Rockchip RK3576，8 nm |
| CPU | 4 x Cortex-A72 + 4 x Cortex-A53，最高 2.2 GHz |
| GPU | Arm Mali-G52 MC3；OpenGL ES 1.1/2.0/3.2、OpenCL 2.0、Vulkan 1.1 |
| NPU | 最高 6 TOPS |
| 视频解码 | 8K 30 fps H.265、VP9、AV1、AVS2；4K 60 fps H.264 |
| 摄像头 ISP | 16 MP，支持 HDR，三路摄像头接口共用 |
| 内存 | LPDDR5，2、4、8 或 16 GB |
| 存储 | eMMC；microSD 卡槽 |
| 供电 | USB-C（标有 PWR 的接口），5 V 3 A（官方电源适配器） |
| PMIC | Rockchip RK806S-5 |
| PCB | 10 层，85.0 x 57.0 mm |

## 接口 {#interfaces}

| 类别 | 接口 |
|---|---|
| 显示 | HDMI，最高 4K 120 Hz |
| | DisplayPort，走标有 OTG+DP 的 USB-C 口，最高 4K 120 Hz |
| | MIPI DSI，最高 2560 x 1600 60 Hz，带触摸屏接口 |
| 摄像头 | 3 路 MIPI CSI，每路 4 lane |
| USB | 1 个 USB 3.0 Type-A（主机） |
| | 3 个 USB 2.0 Type-A（主机） |
| | 1 个 USB-C OTG，同时用于烧录和 DisplayPort |
| 网络 | 千兆以太网（10/100/1000 Mbit/s） |
| | Wi-Fi 和蓝牙（AMPAK AP6256），外接天线座 |
| 扩展 | Mini PCIe 插槽，可插 PCIe 无线网卡、4G 模块或 mSATA |
| | microSD 与 SIM 二合一卡座 |
| | 40-pin 排针：GPIO、I2C、SPI、UART、PWM（[引脚定义](./hardware.md#40-pin-header)） |
| 音频 | ES8388 编解码芯片，板载麦克风，3.5 mm 耳机口（立体声输出和麦克风输入） |
| 其他 | 调试串口排针、RTC 电池接口、5 V 风扇接口 |
| | RESET 和 REC 按键；PWRON 和 MaskROM 焊盘；电源指示灯和状态灯 |

包装内含板子和一根 2.4 GHz 天线。

## 社区项目 {#community-projects}

以下项目不由 JLCLab 维护，相关问题请到各自的 issue 区反馈（[联系方式](../contact.md)）。

- [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576)：RK3576 板子的 UEFI 固件，
  支持这块板。最新版本：<LatestRelease repo="edk2-rk3576" />。
- [flash.gahingwoo.com](https://flash.gahingwoo.com/)：在浏览器里通过 USB 烧录 UEFI 固件的网页
  （WebUSB，需 Chrome 或 Edge）。
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio)：桌面应用，通过 USB
  把固件、Armbian 或 Windows 写到板子上。最新版本：<LatestRelease repo="maskrom-studio" />。
- [woa-rk3576](https://github.com/gahingwoo/woa-rk3576)：RK3576 板子的 Windows on Arm
  驱动和 WinPE 安装器。最新版本：<LatestRelease repo="woa-rk3576" />。
- [wddm-mali-g52](https://github.com/gahingwoo/wddm-mali-g52)：Mali-G52 的 Windows
  显示和 GPU 驱动。
- [woa-rk3576-npu](https://github.com/gahingwoo/woa-rk3576-npu)：Windows 下的 NPU 驱动，
  以及移植的大模型推理运行时。
