---
title: Power input on the TaishanPi 1M
sidebar_label: Power input
description: Power the JLCLab TaishanPi 1M from USB-C or the 12 V external connector, and handle the board safely.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Power input {#power-input}

**Applies to:** any system · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={[3, 4]} label="Power input" />

The JLCLab TaishanPi 1M takes power from its USB-C port or from an external power connector.

:::warning
If USB-C is connected to a PC, do not also connect the external power connector. The board has protection circuits, but LCKFB advises against it to avoid damaging the PC.
:::

## USB-C {#usb-c}

USB-C carries both power and USB data (flashing, ADB). A PC USB port often cannot supply enough power once more board resources are in use; if the board keeps failing to reach the system, use a USB-C power adapter instead. An eDP screen needs the external power connector, not USB-C alone.

## External power {#external-power}

- The external supply connects to a GH1.25 2-pin connector, also brought out on 2.54 mm pads. Do not reverse the polarity.
- Use a 12 V adapter.
- The backlight of an eDP screen is powered directly from this connector. The LCKFB eDP screen accepts 7 V to 21 V backlight voltage, and the board's 5 V converter accepts 5 V to 18 V input, so LCKFB chose 12 V. With another eDP screen, follow its maker's supply requirements and stay within 5 V to 18 V and the screen's range. See [eDP](./edp.md).

## Boot indication {#boot-indication}

With working hardware, the power LED lights when power is applied, then the work LED next to the USB port blinks in alternating colors. A connected screen shows the LCKFB logo while the board boots.

![TaishanPi 1M after power-on: the power LED and the work LED are lit](/img/taishanpi-1m/interfaces/power-on-leds.webp)

## Handling precautions {#handling-precautions}

- Disconnect power before plugging or unplugging connectors.
- Hold the board by its edges to reduce the risk of ESD damage.
- Align connectors before inserting them. The GH1.25 connectors latch: press the latch to remove them, do not pull on the wires.
- The Micro HDMI port and the supplied adapter board are fragile. Do not force them; the pads can tear off.
- The RK3566 gets noticeably hot under heavy load. Keep it ventilated; add a heatsink or fan if needed.
- The packaging box is metal. Even with the foam insert it may conduct, so never power the board inside the box.
