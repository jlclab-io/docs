---
title: Windows 11 on RK3588 (TaishanPi 4M)
sidebar_label: Windows 11
description: "Run Windows 11 on the Rockchip RK3588: what works on the JLCLab TaishanPi 4M with its Mali-G610 GPU, which versions fit, how to install it and how to update the drivers."
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';
import {LatestRelease, ReleaseDoc, WindowsStatus} from '@site/src/components/Generated';

# Windows 11 on RK3588 (TaishanPi 4M)

**Applies to:** Windows 11 for ARM64 on the eMMC of the JLCLab TaishanPi 4M

The JLCLab TaishanPi 4M, a board with the Rockchip RK3588, runs Windows 11 for
ARM64. Community drivers cover its Mali-G610 GPU, two HDMI outputs, the DSI
touch screen, Ethernet, sound and more. An app on your computer writes Windows
to the board over USB, and the board installs it by itself.

## What works and what does not {#what-works}

The TaishanPi 4M column of the woa-rockchip status table. "yes" means that it
was seen working on this board:

<WindowsStatus board="4m" />

### Programs and games {#programs}

These run:

- Programs that need Direct3D 10, or Direct3D 11 with feature level 10_1 or
  lower.
- Programs that need OpenGL up to 3.1, and WebGL in Edge and Chrome.
- Video in Edge and Chrome, decoded by the chip: H.264, HEVC, VP9 and AV1.
- Programs for ordinary PCs (x64 and x86). Windows translates them, which costs
  speed.

These do not run:

- Programs that need Direct3D 11 with feature level 11_0 or higher, Direct3D 12,
  or OpenGL 3.2 or later. Most current games are among them.
- Programs that need Vulkan. It is off by default and meant for tests.

More: [3D and which programs run](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/3d.md).

### NPU {#npu}

- [charsiu](https://github.com/gahingwoo/charsiu) runs language models on the
  NPU. Qwen3 0.6B (Q4) answers with 20.1 tokens a second at 1 GHz.
- With Windows 11 24H2 or later, Task Manager shows the load of the NPU.
- Other AI programs do not use the NPU, Copilot included.
- One program at a time can use it with Windows 11 24H2 or later. A second
  `charsiu` waits.

How to chat with a model:
[NPU and AI programs](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/npu.md).

## Which Windows 11 version {#versions}

The RK3588 runs Windows 11 24H2 and later. You need an ISO for **ARM64**. An ISO
for ordinary PCs (x64) does not work.

| Version | On the TaishanPi 4M |
|---|---|
| 26H2 (build 26300) | Most results in the table above come from it |
| 24H2 (build 26100) | Runs. Use driver package 0.9.0 or later: the Wi-Fi driver of older ones causes a blue screen |
| 23H2 (build 22631) | Installs, with limits: the USB 2.0 ports do not work, and a keyboard or mouse works only in the **lower blue** USB port |
| Windows 10 | Does not run |

Maskrom Studio takes 23H2, 24H2, 25H2 and 26H2. It recommends 23H2, which fits
every board it knows. On this board 24H2 or later gives you all USB-A ports. You
can also [upgrade from 23H2](#upgrade).

## Install, step by step {#install}

:::warning
This erases everything on the eMMC, the vendor's system included. It can be
[written again](../../troubleshooting.md#factory-system).
:::

### What you need {#what-you-need}

- A computer with **Linux or macOS**
  ([which computer for which job](../../boards.md#which-computer)).
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.5.1
  or later
  ([how to install it](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md)).
- A Windows 11 ISO for ARM64
  ([where to get one](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/windows.md#get-a-windows-image))
  and your own licence.
- A USB-C cable that carries data, and the board's 12 V supply.
- A monitor, a USB keyboard and a mouse for the board.
- A network cable to your router. Windows then downloads the files that Wi-Fi
  and Bluetooth need.

### 1. Prepare the board {#prepare}

1. Take microSD cards, USB sticks and an NVMe drive out of the board. Windows'
   own NVMe driver freezes this board. The drive can go in
   [afterwards](#nvme).
2. Connect the monitor, keyboard, mouse and network cable. Switch the monitor on
   before the board.
3. [Install the UEFI firmware](./uefi.md#install-the-firmware). Windows needs
   it, and you do this only once.

### 2. Write Windows from the computer {#write}

<InterfaceLocator board="4m" side="front" n={[13, 20]} label="Buttons, OTG" />

1. In Maskrom Studio choose the TaishanPi 4M, then **Install Windows**.
2. Click **Choose the Windows file** and pick the ISO. The page says "ready to
   install". The other settings can stay as they are.
3. Put the board in [MaskROM mode](../getting-started/maskrom.md#maskrom-mode).
   The line in the app turns green.
4. Tick the box, click **Start**, then **Erase and write**. Leave the cable in
   until the app says it is done.

### 3. Let the board install {#let-the-board-install}

The board restarts and installs Windows by itself. This takes 20 to 40 minutes.
**Do not cut the power.** If the install stops, the screen shows the reason.
Restart the board to try again.

### 4. First setup {#first-setup}

Choose the language and create an account. It works without a network. You are
done when the desktop shows. "Test Mode" in its corner is normal: the drivers
need it.

Something else on the screen?
[Troubleshooting, Windows](../../troubleshooting.md#windows). What has run on
which board:
[test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).

## Upgrade from 23H2 {#upgrade}

1. The board has no TPM, so allow the upgrade once. Open a Command Prompt as
   administrator and run:

   ```bat
   reg add HKLM\SYSTEM\Setup\MoSetup /v AllowUpgradesWithUnsupportedTPMOrCPU /t REG_DWORD /d 1 /f
   ```

2. Open an official 26H2 ISO for ARM64 and run its `setup.exe`.
3. Install the driver package once more, [by hand](#drivers-by-hand). 26H2 uses
   other drivers for the NPU and the USB 2.0 ports.

## Update the drivers {#update-the-drivers}

1. Connect a network cable.
2. Open **Rockchip Tools** on the desktop. Maskrom Studio installs it with
   Windows. Not there?
   [Download it](https://github.com/gahingwoo/rockchip-tools/releases).
3. On the page **Updates** click **Update all**.
4. Restart. The new drivers start with the restart. Until then do not turn
   devices off or on in Device Manager.

Rockchip Tools also shows when there is new firmware. Write that from your
computer: in Maskrom Studio choose **UEFI firmware, keep the partition table**.
Your systems and settings stay.

### By hand {#drivers-by-hand}

Download `rockchip-drivers-arm64-<version>.zip` from the
[driver releases](https://github.com/gahingwoo/woa-rockchip/releases) and unpack
it. In that folder, in a Command Prompt opened as administrator:

```bat
install.cmd /online tspi4m
shutdown /r /t 0
```

## Settings worth knowing {#settings}

To open the firmware setup, press Esc or F2 while the logo is on the screen. The
options are under *Device Manager*, *Rockchip Platform Configuration*, *ACPI /
Device Tree*. Not sure? Leave the default.

| Option | Change it when |
|---|---|
| NPU Clock | The board gets hot during AI work: 750 MHz runs cooler than 1 GHz |
| CPU Frequency Scaling | You want lower CPU clocks when the board is idle |
| Video decoder, Video encoder | On since firmware v1.1-tspi4m.3. With older firmware turn them on |
| eMMC HS200 in Windows | You want an eMMC about three times as fast. Back it up first. If Windows does not start, turn this off |
| Hardware watchdog | The board has to restart by itself about 3 minutes after Windows hangs |
| Windows graphics driver | Windows shows no picture because of the graphics driver: turn it off, start Windows and update the driver |

Every option:
<ReleaseDoc repo="edk2-rk3588" file="docs/settings-guide.md">settings guide</ReleaseDoc>.

In Windows:

- Keep hibernation and Fast Startup off: `powercfg /h off`, as administrator.
- Leave test signing on and Secure Boot off. Otherwise the drivers do not load.

### Add an NVMe drive {#nvme}

Windows goes onto the eMMC. An NVMe drive can hold your files.

1. Install driver package 0.9.0 or later, without the drive in the board.
2. Shut Windows down and disconnect the power.
3. Fit the drive and power on. Set up a new drive once in Windows' Disk
   Management.

## Downloads {#downloads}

| What | Newest release |
|---|---|
| Windows drivers, woa-rockchip | <LatestRelease repo="woa-rockchip" /> |
| UEFI firmware, edk2-rk3588 | <LatestRelease repo="edk2-rk3588" /> |
| Maskrom Studio, for your computer | <LatestRelease repo="maskrom-studio" /> |
| Rockchip Tools, for Windows on the board | <LatestRelease repo="rockchip-tools" /> |

The release notes list the known problems of each version.
