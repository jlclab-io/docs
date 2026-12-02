---
title: TaishanPi 1M 概览
sidebar_label: 概览
description: JLCLab TaishanPi 1M（Rockchip RK3566）的规格、接口和入门入口。
---

import {BoardHero, QuickLinks} from '@site/src/components/BoardHome';
import {ArmbianKernels} from '@site/src/components/Generated';

# TaishanPi 1M 概览 {#taishanpi-1m-overview}

JLCLab TaishanPi 1M（立创·泰山派）是一块基于 Rockchip RK3566 的 70 x 45 mm 小板，
带 40-pin 排针，背面还有一个 39-pin 扩展接口。LCKFB 的英文页面称它为
"LCSC Taishan-RK3566-Linux Dev Board"。

<BoardHero
  photo={require('@site/static/img/boards/taishanpi-1m.webp').default}
  alt="TaishanPi 1M"
  facts={[
    {label: 'SoC', value: 'Rockchip RK3566'},
    {label: 'CPU', value: '4 x Cortex-A55，最高 1.8 GHz'},
    {label: 'NPU', value: '最高 1 TOPS'},
    {label: '内存', value: 'LPDDR4/4X，1 到 8 GB'},
    {label: '显示', value: 'micro HDMI、eDP、MIPI DSI'},
    {label: '尺寸', value: '70 x 45 mm'},
    {label: 'Armbian', value: <>板卡 ID <code>lckfb-taishanpi</code>，内核 <ArmbianKernels slug="lckfb-taishanpi" /></>},
  ]}
/>

<QuickLinks
  tiles={[
    {title: '快速上手', to: './getting-started', text: '把 Armbian 写进 microSD 卡并启动。'},
    {title: '硬件资料', to: './hardware', text: '40-pin 引脚、尺寸、原理图、启动模式。'},
    {title: 'Armbian', to: './armbian', text: '内核分支和公开的测试情况。'},
    {title: '配件', to: './accessories', text: '屏幕、摄像头和扩展板。'},
    {title: '购买', to: './where-to-buy', text: '各版本的立创商城编号。'},
    {title: '常见问题', to: './faq', text: '常见问题与简短解答。'},
    {title: '帮助与联系', to: '../contact', text: '硬件或 Armbian 的问题去哪里问。'},
  ]}
/>

## 规格 {#specifications}

| | |
|---|---|
| SoC | Rockchip RK3566，22 nm |
| CPU | 4 x Cortex-A55，最高 1.8 GHz |
| GPU | Arm Mali-G52 2EE；OpenGL ES 1.1/2.0/3.2、OpenCL 2.0、Vulkan 1.1 |
| NPU | 最高 1 TOPS |
| 视频 | 解码 4K 60 fps H.265、H.264、VP9；编码 1080p 60 fps H.265、H.264 |
| 摄像头 ISP | 8 MP，支持 HDR |
| 内存 | LPDDR4/4X，1、2、4 或 8 GB |
| 存储 | eMMC 8、16、32、64 或 128 GB，也有不带 eMMC 的版本；microSD 最大 512 GB |
| 供电 | USB-C，5 V 3 A |
| PMIC | Rockchip RK809-5 |
| 板子尺寸 | 70.0 x 45.0 mm |

## 接口 {#interfaces}

| 类别 | 接口 |
|---|---|
| 显示 | micro HDMI，最高 4K 60 Hz 或 1080p 120 Hz |
| | eDP，最高 2560 x 1600 60 Hz |
| | MIPI DSI，最高 1080p 60 Hz，带触摸屏接口 |
| 摄像头 | MIPI CSI，4 lane，30-pin 接口 |
| USB | USB 2.0 Type-A |
| 无线 | 2.4 GHz Wi-Fi 和蓝牙模块，天线座 |
| 扩展 | 40-pin 排针：GPIO、I2C、SPI、UART、PWM（[引脚定义](./hardware.md#40-pin-header)） |
| | 背面 39-pin 接口：USB 2.0/3.0、100/1000 以太网、SATA、音频、SIM、Mini PCIe |
| 音频 | 喇叭接口（1.3 W，由 RK809-5 驱动）和麦克风接口 |
| 其他 | 调试串口、microSD 卡槽、RGB 指示灯 |
| | RK809 复位（电源）键、系统复位键、Recovery 键；MaskROM 触点 |

以太网、USB 3.0 等 39-pin 上的信号，需要在背面接扩展板才能用。
