---
title: TaishanPi 4M hardware
sidebar_label: Hardware information
description: Connector locations, dimensions and schematic status of the JLCLab TaishanPi 4M.
---

import {BoardView} from '@site/src/components/BoardCallouts';
import {tspi4mFront, tspi4mRear} from '@site/src/data/callouts';

# TaishanPi 4M hardware

## Front and rear views

<BoardView id="front" src={require('@site/static/img/hardware/taishanpi-4m-front.webp').default} alt="TaishanPi 4M, top side, with numbered interfaces" points={tspi4mFront}>

| No. | Interface | Notes |
|---|---|---|
| 1 | 2x Gigabit Ethernet (RJ45) | |
| 2 | 2x HDMI output (TX1, TX0) | |
| 3 | HDMI input (RX) | |
| 4 | 2x USB 3.0 Type-A | |
| 5 | 2x USB 2.0 Type-A | |
| 6 | MIPI DSI screen and touch connector 0 | |
| 7 | 2x MIPI CSI camera connectors | |
| 8 | M.2 E-key slot | Wi-Fi card |
| 9 | Fan connector | |
| 10 | MIPI DSI screen and touch connector 1 | |
| 11 | 2x MIPI CSI camera connectors | |
| 12 | RTC battery connector | |
| 13 | 4 buttons | Reset, REC, MSK, PWRON |
| 14 | Onboard microphone | |
| 15 | 3.5 mm headphone jack | |
| 16 | 2x speaker connectors | |
| 17 | IR receiver | |
| 18 | Debug UART connector | |
| 19 | 2 LEDs | |
| 20 | USB-C OTG and DisplayPort (OTG+DP) | |
| 21 | DC 12 V power input | |

</BoardView>

<BoardView id="rear" src={require('@site/static/img/hardware/taishanpi-4m-rear.webp').default} alt="TaishanPi 4M, bottom side, with numbered interfaces" points={tspi4mRear}>

| No. | Interface | Notes |
|---|---|---|
| 22 | microSD card holder | |
| 23 | eDP screen connector | |
| 24 | M.2 M-key slot | PCIe 3.0 x4, 2280 SSD or accelerator card |
| 25 | Mini PCIe slot | |
| 26 | 2x CAN connectors | |
| 27 | 2x ADC connectors | |
| 28 | SIM card holder | |
| 29 | Speaker pads, 2.54 mm | |

</BoardView>

## Dimensions

120.0 x 85.0 mm.

## Expansion connectors

The vendor's specification table lists no 40-pin header for this board. The
LCKFB wiki has an expansion IO page (I2C-IO) for the 4M, marked "to be
updated".

| Connector | Type | Notes |
|---|---|---|
| CAN x2 | GH1.25, 5-pin | |
| ADC x2 | GH1.25, 3-pin | 1.8 V maximum input |

CAN1_RX shares a pin with the audio output control. Using CAN needs a
device tree change and the AUTO/MAN jumper near the audio connectors in the
AUTO position ([CAN and audio](../low-level-dev/device-tree-options.md#can-and-audio)).

## Schematic and PCB

LCKFB publishes the schematic and PCB as an open-source project on OSHWHub:
[oshwhub.com/li-chuang-kai-fa-ban/project_milnigbx](https://oshwhub.com/li-chuang-kai-fa-ban/project_milnigbx).

## Serial console

The debug UART is the three-pin connector on the bottom edge of the top
side (item 18), at 1500000 baud. The silkscreen reads R, T, G (RX, TX,
GND) from left to right
([Serial console](../getting-started/interfaces/serial-console.md)).

## Boot modes and recovery

The board has REC and MSK buttons for Rockchip's Loader and MaskROM modes.
For Loader mode, connect the USB-C port marked OTG to the PC, hold REC,
press RST once and release REC after about two seconds. Holding REC longer
enters MaskROM mode ([Loader and MaskROM mode](../getting-started/maskrom.md)).

The RK3588 boots from the eMMC before the microSD card
([Boot from microSD](../getting-started/boot-from-microsd.md)).

The MSK button enters MaskROM mode directly. Use it when Loader mode does not
work, for example with the UEFI firmware or Armbian on the eMMC
([steps](../getting-started/maskrom.md#maskrom-mode)).

## Memory and eMMC on the 0+0 variant

The 0+0 variant comes without LPDDR and eMMC chips, to be fitted by the
buyer. The TaishanPi 4M takes LPDDR5 chips in the 315-ball package and
eMMC 5.1 chips. LCKFB advises choosing parts that Rockchip lists as
supported, from Rockchip's approved vendor lists for DDR and eMMC
(`Rockchip_DDR_Approved_Vendor_List_ver*.pdf` and
`Rockchip_EMMC_Approved_Vendor_List_Ver*.pdf`). Ask your distributor for
them, or take them from the `AVL` folder of the Rockchip documents in the
[download center](../downloads.md).

In the RK3588 column of the list, look for:

- LPDDR: type LPDDR5, the capacity you need (in Gbit; divide by 8 for
  GB: 64 Gbit is 8 GB), 315 balls, and a usable status.
- eMMC: version 5.1, the capacity you need (`Byte Size`), and a usable
  status.

| Status | Meaning | Usable |
|---|---|---|
| `√` | fully tested by Rockchip and shipped in volume | yes |
| `T/A` | tested, no problems found, not yet proven in volume | yes |
| `S/A` | LPDDR list: tested and shipped in small volume. eMMC list: passed reliability tests, platform tests still needed, not advised for mass production without further checks | yes |
| `D/A` | eMMC list only: datasheet only, no sample tested; test samples first | yes |
| `N/A` | not applicable | no |
| Empty | not evaluated | no |

Source: LCKFB wiki,
[LPDDR and eMMC note](https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-emmc-explain.html),
[LPDDR selection](https://wiki.lckfb.com/zh-hans/tspi-series/lpddr-selection.html),
[eMMC selection](https://wiki.lckfb.com/zh-hans/tspi-series/emmc-selection.html).
