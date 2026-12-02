---
title: Android image
sidebar_label: Android
description: Power, first boot and debug connections for the LCKFB Android 11 image on the TaishanPi 1M.
---

# Android image {#android-image}

Applies to: the LCKFB vendor Android image. From the LCKFB wiki: [Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html).

The LCKFB Android image is standard Android 11. This guide covers only the hardware side of the JLCLab TaishanPi 1M: the on-board resources, how to use them, and precautions that decide whether the board works. It is split into four pages:

- This page: preparation, flashing, power and debug connections.
- [System status](./system-status.md): memory, DDR and CPU frequency, temperatures, storage.
- [On-board peripherals](./peripherals.md): LED, buttons, USB host, Wi-Fi and Bluetooth, displays, display panel parameters, audio, camera, microSD, 4G, RTC.
- [40-pin header](./gpio-header.md): GPIO, UART, infrared, I2C, SPI and PWM tests.

## What you need {#what-you-need}

- A Windows 10 PC (the wiki was written on one; other systems were not tested by LCKFB).
- [ADB](../../app-development/adb.md) and a serial terminal on the PC (see [Debug UART](../../getting-started/interfaces/debug-uart.md)).
- The Android image written to the board.
- Optional, for the 40-pin header tests: a logic analyzer and a multimeter.

## Handling precautions {#handling-precautions}

- Use a power supply that meets the board's voltage and current needs. A PC USB port has limited current; with a screen attached the board may not boot.
- Disconnect power before plugging or unplugging connectors.
- Hold the board by its edges to reduce the risk of ESD damage.
- Align connectors before inserting them. The GH1.25 connectors latch: press the latch to remove them, do not pull on the wires.
- The Micro HDMI port and the supplied adapter board are fragile. Do not force them; the pads can tear off.
- The RK3566 gets noticeably hot under heavy load. Keep it ventilated; add a heatsink or fan if needed.
- The packaging box is metal. Even with the foam insert it may conduct, so never power the board inside the box.

## Flash the image {#flash-the-image}

The Android images are in the LCKFB cloud drive ([Downloads](../../downloads.md)) under `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android`. To write one, see [Install a system](../../getting-started/install-system.md). Android does not boot from a microSD card; use the eMMC.

## Power the board {#power-the-board}

The board takes power from USB-C or from an external power connector.

:::warning
If USB-C is connected to a PC, do not also connect the external power connector. The board has protection circuits, but LCKFB advises against it to avoid damaging the PC.
:::

### USB-C {#usb-c}

- Power adapter: 5 V, 2.5 A recommended.
- PC USB port: USB-C carries both power and USB data (flashing, ADB). A PC port usually supplies about 500 mA, which is easily too little when more board resources are in use. If the board keeps failing to reach the system, try a power adapter.
- An eDP screen needs power through the GH1.25 power connector and the power adapter board, not USB-C.

### External power {#external-power}

- The external supply connects to a GH1.25 2-pin connector, also brought out on 2.54 mm pads. Do not reverse the polarity.
- Adapter: 12 V, 2 A.
- The backlight of the eDP screen is powered directly from this GH1.25 connector. The LCKFB eDP screen accepts 7 V to 21 V backlight voltage, and the board's 5 V converter accepts 5 V to 18 V input, so LCKFB chose 12 V. With another eDP screen, follow its maker's supply requirements and stay within 5 V to 18 V and the screen's range.

### Boot {#boot}

With working hardware, the power LED lights when power is applied, then the work LED next to the USB port blinks in alternating colors. The screen shows the LCKFB logo and the board boots into the system.

## Debug connections {#debug-connections}

Two debug paths are common: the serial console and ADB over USB. ADB also works over the network; this guide covers USB only.

### Serial console {#serial-console}

- You need a USB to TTL adapter such as a CH340.
- The RK3566 debug port, UART2_RX_M0 and UART2_TX_M0, is brought out on a GH1.25 4-pin connector and on 2.54 mm pads. Connect only TX, RX and GND: board TX to adapter RX, board RX to adapter TX, GND to GND.

  ![USB to TTL adapter wired to the debug UART of the TaishanPi 1M](/img/taishanpi-1m/other-systems/buildroot-1.webp)

- Serial settings: 1500000 baud, 8 data bits, 1 stop bit, no parity.
- Once connected, press Enter a few times to get a shell. You can run Linux commands there.

### ADB {#adb}

1. Connect USB-C to the PC and make sure the board has booted.
2. ADB debugging is on by default in the LCKFB Android image. When ADB is connected, the Android notification shade shows an ADB notification, and Device Manager on the PC shows the ADB device.
3. In a Windows command prompt, run `adb shell`. See [ADB](../../app-development/adb.md) for more.
