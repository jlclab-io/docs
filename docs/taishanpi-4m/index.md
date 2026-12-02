---
title: TaishanPi 4M overview
sidebar_label: Overview
description: JLCLab TaishanPi 4M (Rockchip RK3588) specifications and interfaces.
---

# TaishanPi 4M overview

:::tip Where to buy
See [Where to buy](./where-to-buy.md) for part numbers and shop links.
:::

The JLCLab TaishanPi 4M is a 120 x 85 mm board built around the Rockchip
RK3588, with two Gigabit Ethernet ports, two HDMI outputs, an HDMI input,
four MIPI CSI camera connectors, M.2 and mini PCIe slots. The board's
silkscreen reads "LCSC-Taishan PI 4M".

<img className="board-photo" src={require('@site/static/img/boards/taishanpi-4m.webp').default} alt="TaishanPi 4M board, top side" />

:::note Software
Armbian does not support this board yet ([Armbian](./armbian.md)). LCKFB
publishes Android 14, Debian 12 and Buildroot images for it.
:::

## Specifications

| | |
|---|---|
| SoC | Rockchip RK3588, 8 nm |
| CPU | 4x Cortex-A76 + 4x Cortex-A55, up to 2.4 GHz |
| GPU | Arm Mali-G610 MP4 |
| NPU | up to 6 TOPS; the M.2 M-key slot takes an accelerator card |
| Video encode | H.264 and H.265 up to 8K at 30 fps; JPEG |
| Video decode | H.265 and VP9 up to 8K at 60 fps; H.264 up to 8K at 30 fps; AV1 up to 4K at 60 fps |
| Camera ISP | 48 MP at 15 fps |
| RAM | LPDDR5, 8, 16 or 32 GB |
| Storage | eMMC 32, 64 or 128 GB; microSD up to 512 GB; M.2 M-key SSD |
| Power | DC jack, 5.5 x 2.5 mm, 12 V, at least 3 A |
| PCB | 12 layers, 120.0 x 85.0 mm |

LCKFB's product page leads with an 8 GB LPDDR5 + 64 GB eMMC configuration.

## Interfaces

| Group | Interface |
|---|---|
| Display | 2x HDMI 2.1 out, up to 8K at 60 Hz |
| | DisplayPort 1.4 on the USB-C port marked OTG+DP, up to 8K at 30 Hz |
| | eDP (same pin order as on the TaishanPi 1M) |
| | 2x MIPI DSI, up to 2K at 60 Hz, each with a touch connector |
| Video in | HDMI 2.0 in, up to 4K at 60 Hz |
| Camera | 4x MIPI CSI, 4 lanes each |
| USB | 2x USB 3.0 Type-A (host), 2x USB 2.0 Type-A (host), USB-C OTG |
| Network | 2x Gigabit Ethernet (10/100/1000 Mbit/s) |
| Expansion | Mini PCIe: RTL8852BE Wi-Fi card, 4G module, mSATA |
| | M.2 E-key: RTL8852BE or RTL8852CE Wi-Fi card |
| | M.2 M-key, PCIe 3.0 x4, 2280: SSD or accelerator card |
| | SIM card holder, microSD slot |
| | 2x CAN (GH1.25 5-pin), 2x ADC (GH1.25 3-pin, 1.8 V maximum input) |
| Audio | onboard microphone, 3.5 mm jack (out and microphone in), 2x speaker connectors |
| Other | debug UART, IR receiver, RTC battery connector |
| | fan connector, 5 V or 12 V (5 V by default) |
| | buttons: reset, REC, MSK (MaskROM), PWRON; power and status LEDs |

In the box: the board, a jumper cap, a cooling fan, a thermal pad, two
GH1.25 5-pin to Dupont cables and three GH1.25 3-pin to Dupont cables.
