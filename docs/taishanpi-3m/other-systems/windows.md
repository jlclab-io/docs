---
title: Install Windows on the TaishanPi 3M
sidebar_label: Install Windows
description: Windows 11 23H2 on the eMMC of the JLCLab TaishanPi 3M with Maskrom Studio, step by step, from the ISO to the first desktop.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';
import {LatestRelease, WindowsStatus} from '@site/src/components/Generated';

# Install Windows on the TaishanPi 3M

**Applies to:** Windows 11 23H2 for ARM64 on the eMMC of the JLCLab TaishanPi 3M

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio), an app on your
computer, writes Windows to the board over a USB cable. Then the board installs
it by itself. Plan about an hour. You need no USB stick.

:::warning
This erases everything on the eMMC, the vendor's system included. It can be
[written again](../../troubleshooting.md#factory-system).
:::

## What you need

- A computer with Windows (x64), macOS or Linux.
- A USB-C cable that carries data, and the board's power supply.
- An HDMI monitor or the DSI screen, and a USB keyboard and mouse for the board.
- A Windows 11 **23H2** ISO for **ARM64**
  ([where to get one](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows-image.md)),
  and your own licence. Take 23H2 or older: 24H2 and later cannot run on this
  chip. An ISO for normal PCs (x64) does not work either.
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.4.1
  or later ([how to install it](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
  A Windows PC also needs
  [Rockchip's USB driver](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#windows).

:::note Driver package 0.8.2 or later
With driver package 0.8.1 the first setup can stop at a white page. The app
downloads the newest release, now <LatestRelease repo="woa-rockchip" />. Start
once that is 0.8.2 or later.
:::

## 1. Write Windows from the computer

<InterfaceLocator board="3m" side="front" n={[9, 12, 13, 14]} label="REC, PWR, OTG+DP, HDMI" />

1. Take microSD cards and USB sticks out of the board. Connect the screen,
   keyboard and mouse.
2. Open Maskrom Studio and choose the **TaishanPi 3M**.
3. Choose **Install Windows**.
4. Click **Choose the Windows file** and pick the ISO. The app says "ready to
   install". The other settings can stay as they are.
5. Connect the port marked `OTG+DP` to the computer and put the board in
   [MaskROM mode](../getting-started/maskrom.md). The line at the top of the
   app turns green.
6. Tick the box that you understand what is erased, click **Start**, then
   **Erase and write**.
7. Wait. Over USB 2 this takes about 9 minutes. Leave both cables in until the
   app says it is done.

## 2. Let the board install

The board restarts and installs Windows by itself. This takes 20 to 40 minutes,
and it restarts on the way. **Do not cut the power**, and do not press any keys.

If the install stops, the screen shows the reason. Restart the board to try
again.

## 3. First setup

1. Choose the language and create an account. It works without a network.
2. The desktop shows, with "Test Mode" in the corner. That is normal: leave it
   on, the drivers need it.
3. Wait a minute or two. **Charsiu Desktop**, a chat app that runs AI models on
   the board's NPU, then appears by itself. You need not install it.

You are done. Something else on the screen?
[Troubleshooting, Windows](../../troubleshooting.md#windows).

## Good to know

- The `REC` key is the power button under Windows.
- The folder **RK3576 Tools** on the desktop has a self-test and collects
  diagnostics when something fails.
- Any eMMC from 28 GB fits.
- Windows and Armbian on one eMMC:
  [how](./uefi.md#windows-and-armbian-on-one-emmc).
- With a USB stick instead of the app:
  [install guide](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/INSTALL.md).
- What has run on which board:
  [test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).

## What works under Windows

The TaishanPi 3M column of the woa-rockchip status table:

<WindowsStatus />
