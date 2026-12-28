---
title: TaishanPi 4M 概览
sidebar_label: 概览
description: JLCLab TaishanPi 4M（Rockchip RK3588）的规格和接口。
---

import {LcscModel} from '@site/src/components/Generated';
import {BoardHero} from '@site/src/components/BoardHome';

# TaishanPi 4M 概览 {#taishanpi-4m-overview}

JLCLab TaishanPi 4M（立创·泰山派 4M）是一块基于 Rockchip RK3588 的 120 x 85 mm 开发板。
LCKFB 提供 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像。

刚拿到板子，先看[快速上手](./getting-started/index.md)：包装里有什么、还要买什么、第一次上电、装哪个系统。然后：

- [原厂镜像](./getting-started/install-system.md)（Android、Debian、Ubuntu、Buildroot）
- [Armbian](./armbian/index.md)
- [Windows 11](./other-systems/windows.md)，以及它需要的 [UEFI 固件](./other-systems/uefi.md)
- [扩展接口](./hardware/index.md#expansion-connectors)（没有 40-pin 排针）和[调试串口](./getting-started/interfaces/serial-console.md)
- [故障排除](../troubleshooting.md)

<BoardHero
  photo={require('@site/static/img/boards/taishanpi-4m.webp').default}
  alt="TaishanPi 4M 正面"
  facts={[
    {label: 'SoC', value: 'Rockchip RK3588'},
    {label: 'CPU', value: '4 x Cortex-A76 + 4 x Cortex-A55'},
    {label: 'NPU', value: '最高 6 TOPS'},
    {label: '显示', value: '2 路 HDMI 输出、HDMI 输入、DisplayPort、eDP、2 路 MIPI DSI'},
    {label: '网络', value: '2 个千兆网口'},
    {label: '扩展', value: 'M.2 M-key、M.2 E-key、Mini PCIe'},
    {label: '供电', value: '12 V DC 电源口'},
  ]}
/>

:::tip 购买
LCSC 编号 [C56508640](https://www.lcsc.com/product-detail/C56508640.html)，型号 <LcscModel code="C56508640" />。其他型号和配件见[购买](./where-to-buy.md)。
:::

## 规格 {#specifications}

| | |
|---|---|
| SoC | Rockchip RK3588，8 nm |
| CPU | 4 x Cortex-A76 + 4 x Cortex-A55，最高 2.4 GHz |
| GPU | Arm Mali-G610 MP4 |
| NPU | 最高 6 TOPS；M.2 M-key 插槽可以插算力卡 |
| 视频编码 | H.264 和 H.265，最高 8K 30 fps；JPEG |
| 视频解码 | H.265 和 VP9 最高 8K 60 fps；H.264 最高 8K 30 fps；AV1 最高 4K 60 fps |
| 摄像头 ISP | 48 MP 15 fps |
| 内存 | LPDDR5，8 GB |
| 存储 | eMMC 64 GB；microSD 最大 512 GB；M.2 M-key 固态硬盘 |
| 供电 | DC 电源口，5.5 x 2.5 mm，12 V，至少 3 A |
| PCB | 12 层，120.0 x 85.0 mm |

## 接口 {#interfaces}

| 类别 | 接口 |
|---|---|
| 显示 | 2 路 HDMI 2.1 输出，最高 8K 60 Hz |
| | DisplayPort 1.4，走标有 OTG+DP 的 USB-C 口，最高 8K 30 Hz |
| | eDP（线序与 TaishanPi 1M 一致） |
| | 2 路 MIPI DSI，最高 2K 60 Hz，各带一个触摸接口 |
| 视频输入 | HDMI 2.0 输入，最高 4K 60 Hz |
| 摄像头 | 4 路 MIPI CSI，每路 4 lane |
| USB | 2 个 USB 3.0 Type-A（主机）、2 个 USB 2.0 Type-A（主机）、USB-C OTG |
| 网络 | 2 个千兆以太网口（10/100/1000 Mbit/s） |
| 扩展 | Mini PCIe：RTL8852BE 无线网卡、4G 模块、mSATA |
| | M.2 E-key：RTL8852BE 或 RTL8852CE 无线网卡 |
| | M.2 M-key，PCIe 3.0 x4，2280：固态硬盘或算力卡 |
| | SIM 卡座、microSD 卡槽 |
| | 2 路 CAN（GH1.25 5-pin）、2 路 ADC（GH1.25 3-pin，最高输入 1.8 V） |
| 音频 | 板载麦克风、3.5 mm 耳机口（输出和麦克风输入）、2 个喇叭接口 |
| 其他 | 调试串口、红外接收头、RTC 电池接口 |
| | 风扇接口，5 V 或 12 V（默认 5 V） |
| | 按键：复位、REC、MSK（MaskROM）、PWRON；电源指示灯和状态灯 |

包装内含：板子、跳线帽、散热风扇、散热硅胶垫、两根 GH1.25 5-pin 转杜邦线、三根 GH1.25 3-pin 转杜邦线。不含电源和 Wi-Fi 网卡。
