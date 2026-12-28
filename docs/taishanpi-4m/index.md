---
title: TaishanPi 4M overview
sidebar_label: Overview
description: JLCLab TaishanPi 4M (Rockchip RK3588) specifications and interfaces.
---

import {LcscModel} from '@site/src/components/Generated';
import {BoardHero} from '@site/src/components/BoardHome';

# TaishanPi 4M overview

The JLCLab TaishanPi 4M is a 120 x 85 mm board built around the Rockchip
RK3588. LCKFB publishes Android 14, Buildroot, Debian 12 and Ubuntu 24
images for it.

New board? Start with [Getting started](./getting-started/index.md): what is
in the box, what to buy, the first power-on, and which system to take. Then:

- [Vendor images](./getting-started/install-system.md) (Android, Debian, Ubuntu, Buildroot)
- [Armbian](./armbian/index.md)
- [Windows 11](./other-systems/windows.md), and the [UEFI firmware](./other-systems/uefi.md) it needs
- [Expansion connectors](./hardware/index.md#expansion-connectors) (there is no 40-pin header) and [debug serial port](./getting-started/interfaces/serial-console.md)
- [Troubleshooting](../troubleshooting.md)

<BoardHero
  photo={require('@site/static/img/boards/taishanpi-4m.webp').default}
  alt="TaishanPi 4M board, top side"
  facts={[
    {label: 'SoC', value: 'Rockchip RK3588'},
    {label: 'CPU', value: '4x Cortex-A76 + 4x Cortex-A55'},
    {label: 'NPU', value: 'up to 6 TOPS'},
    {label: 'Display', value: '2x HDMI out, HDMI in, DisplayPort, eDP, 2x MIPI DSI'},
    {label: 'Network', value: '2x Gigabit Ethernet'},
    {label: 'Expansion', value: 'M.2 M-key, M.2 E-key, mini PCIe'},
    {label: 'Power', value: '12 V DC jack'},
  ]}
/>

:::tip Where to buy
LCSC part [C56508640](https://www.lcsc.com/product-detail/C56508640.html), <LcscModel code="C56508640" />. Other variant and accessories: [Where to buy](./where-to-buy.md).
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
| RAM | LPDDR5, 8 GB |
| Storage | eMMC 64 GB; microSD up to 512 GB; M.2 M-key SSD |
| Power | DC jack, 5.5 x 2.5 mm, 12 V, at least 3 A |
| PCB | 12 layers, 120.0 x 85.0 mm |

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
GH1.25 5-pin to Dupont cables and three GH1.25 3-pin to Dupont cables. No
power supply and no Wi-Fi card.
