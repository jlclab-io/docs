---
title: Troubleshooting
sidebar_label: Troubleshooting
description: Known faults of the JLCLab TaishanPi 1M, 3M and 4M and what to do about them, from a board the computer does not see to going back to the factory system.
---

import {LatestRelease} from '@site/src/components/Generated';

# Troubleshooting

**Applies to:** the JLCLab TaishanPi 1M, 3M and 4M, with the systems named in each row

More answers are in the FAQ of each board: [1M](./taishanpi-1m/faq.md),
[3M](./taishanpi-3m/faq.md), [4M](./taishanpi-4m/faq.md). For messages of
the Maskrom Studio app, see
[its own page](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md).

## The computer does not see the board {#board-not-seen}

The board must be in MaskROM or Loader mode, with a dark screen. A board that
runs its system is not seen. This is what the computer then shows:

| Your computer | Where to look | Driver |
|---|---|---|
| Windows | Device Manager: **Rockusb Device** | Rockchip's, see below. There is none for Windows on Arm: use another computer |
| Mac | System Information, **USB**: a device with the vendor ID `0x2207`. If macOS asks whether the accessory may connect, click **Allow** | none |
| Linux | `lsusb` prints a line with `2207:` | none, but a udev rule for some packages |
| Virtual machine (Parallels, VirtualBox, VMware) | In the virtual machine, as above | Give the USB device to the virtual machine. The board comes back as a new device during a write and has to be given again. Easier: use the tool on the computer itself |

| Sign | Cause | What to do |
|---|---|---|
| No device at all, and the board shows a picture | It started its system | Enter MaskROM mode again: [1M](./taishanpi-1m/getting-started/maskrom.md), [3M](./taishanpi-3m/getting-started/maskrom.md), [4M](./taishanpi-4m/getting-started/maskrom.md) |
| No device at all, no picture | Wrong port, a charge-only cable, or a USB hub | Use a data cable, straight into the computer, on the right port: 1M its USB-C port, 3M `OTG+DP` (`PWR` is power only), 4M `OTG` |
| Windows shows an unknown device | Rockchip's USB driver is missing | Run `DriverInstall.exe` of DriverAssistant ([1M](./taishanpi-1m/getting-started/install-system.md#install-the-driver), [3M](./taishanpi-3m/getting-started/install-system.md#prepare-the-computer), [4M](./taishanpi-4m/getting-started/install-system.md#install-the-rockchip-driver)), then connect the board again |
| RKDevTool or Maskrom Studio does not see the board after Zadig was used | Zadig replaced Rockchip's driver with WinUSB | [Remove WinUSB, install Rockchip's driver](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#remove-a-winusb-driver) |
| Linux: seen only as root | No udev rule | [Add it](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/install.md#linux) |

In MaskROM mode the USB ID is `2207:350a` on the 1M, `2207:350e` on the 3M
and `2207:350b` on the 4M.

## The board shows nothing, or does not start {#does-not-start}

Check in this order:

1. Is a LED on? If not, it has no power: see the first row of the table.
2. Is the screen on, set to the right input, and its cable in an **output**? On
   the 4M use TX0 or TX1.
3. Unplug the power. Take out microSD cards and USB sticks. Connect the screen
   first, then the power, and wait two minutes.
4. Still dark? Put the board in MaskROM mode ([1M](./taishanpi-1m/getting-started/maskrom.md),
   [3M](./taishanpi-3m/getting-started/maskrom.md), [4M](./taishanpi-4m/getting-started/maskrom.md#maskrom-mode)).
   If the [computer sees it](#board-not-seen), the board is alive: write a
   system again.

| Sign | Cause | What to do |
|---|---|---|
| No LED lights at all | No power | Another supply, cable and socket. 3M: use the `PWR` port. 4M: it needs the 12 V plug, not USB-C |
| Nothing starts after a write that failed | The eMMC is only partly written | Write it again in MaskROM mode, which always works: it is in the chip |
| 3M: nothing starts after the eMMC was erased, even with a microSD card in | The 3M never boots from the card | Write a system or the UEFI firmware to the eMMC ([how the board boots](./taishanpi-3m/getting-started/quick-start.md#how-the-board-boots)) |
| 1M and 4M: the microSD card is ignored | The eMMC comes first | Write the system to the eMMC; on the 4M you can also [erase the eMMC first](./taishanpi-4m/getting-started/boot-from-microsd.md#boot-order) |
| The board restarts once at the first start of Armbian | It has found a DSI screen | Normal, wait |
| The board restarts at random | Often the power supply | Unplug other devices and try a supply that holds its voltage: 5 V / 3 A on the 1M and 3M, 12 V / 3 A on the 4M |

## No picture {#no-picture}

| Sign | Cause | What to do |
|---|---|---|
| Dark screen in MaskROM or Loader mode | Normal | Look at the tool on the computer |
| 4M: HDMI stays dark | The cable is in the HDMI input | Use TX0 or TX1 ([photo](./taishanpi-4m/getting-started/interfaces/hdmi-out.md)) |
| 3M with the UEFI firmware and a DSI screen: HDMI stays dark | The firmware uses the DSI screen when one is connected | Use that screen, or power off and unplug its ribbon |
| DSI screen: light, but no picture | The ribbon is loose | Power off and seat the ribbon again at both ends |
| Vendor image: the DSI screen stays dark | The image or its overlay is for other hardware | Choose the screen: [3M](./taishanpi-3m/getting-started/interfaces/mipi-dsi.md), [4M](./taishanpi-4m/other-systems/index.md#image-variants) |
| 4M, vendor image: one of several outputs stays dark | Each display path serves one output | [Display paths](./taishanpi-4m/low-level-dev/display-config.md#display-paths) |
| 3M with a UEFI firmware before 0.6.3: black, with only a small keyboard sign | HDMI was plugged in while the firmware started | Press RESET and leave the cable in. Then [update the firmware](./taishanpi-3m/other-systems/uefi.md#updates) |
| 3M: no picture after a change in the firmware's display settings | A setting the monitor cannot show | Press F9 during the boot countdown: it resets all UEFI settings |

## Network, Wi-Fi and Bluetooth {#network}

| Sign | Cause | What to do |
|---|---|---|
| 1M: no Ethernet port | It is on the expansion board | [Interfaces](./taishanpi-1m/index.md#interfaces) |
| 1M and 3M: weak or no Wi-Fi and Bluetooth | The antenna is missing | Fit it: [1M](./taishanpi-1m/getting-started/interfaces/wifi-bluetooth.md), [3M](./taishanpi-3m/getting-started/interfaces/wifi-bluetooth.md#fit-the-antenna) |
| 3M, vendor image: no Wi-Fi | The image is for other hardware | Use an image with `ap6256` in its name ([list](./taishanpi-3m/getting-started/interfaces/wifi-bluetooth.md#choose-an-image)) |
| 4M: no Wi-Fi or Bluetooth | The board has none of its own | Fit a [Wi-Fi card](./taishanpi-4m/getting-started/interfaces/wifi-bluetooth.md) |

## The UEFI firmware shows no list of systems {#no-list}

For the TaishanPi 3M with the [UEFI firmware](./taishanpi-3m/other-systems/uefi.md#default-system-and-the-boot-list).

| Sign | Cause | What to do |
|---|---|---|
| No list, although two systems are installed | A card or USB stick with a Windows installer is in the board | Take it out. Firmware 0.6.3 and later shows the list with an installer in the board too |
| | Windows setup has not finished | Finish it |
| | The list is turned off | Setup, **Boot Settings**, **Boot Style**: Quick start |
| | The firmware is older than 0.6.0 | Update it with [Keep the partitions](./taishanpi-3m/other-systems/uefi.md#updates) |
| **Armbian (U-Boot)** is missing | Armbian was not found at power-on | Put the card in before you switch the board on |

## Windows on Arm {#windows}

| Sign | Cause | What to do |
|---|---|---|
| The first setup stays on a white page | A fault in driver package 0.8.1. It is fixed in 0.8.2 | [Install Windows](./taishanpi-3m/other-systems/windows.md) again with 0.8.2 or later. The app takes the newest package, now <LatestRelease repo="woa-rockchip" /> |
| The installer refuses the ISO | It is for PCs (x64), or too new for the chip | Use an **ARM64** ISO of Windows 11 23H2 (build 22631): it fits all three boards. The 3M cannot run 24H2 or later, the 1M can run up to 25H2. [What each board takes](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md#which-windows-image) |
| Not enough space on the eMMC | The ISO holds many editions | Use an image with one edition |
| 3M: Charsiu Desktop is missing on the first desktop | It is still being installed | Wait a minute or two |
| 3M: Windows shuts down when you press `REC` | The key is the power button under Windows | Normal. What it does is set in Windows' power options |
| "Test Mode" on the desktop | The drivers are test-signed | Normal. Leave test signing on, or the drivers no longer load |
| No Wi-Fi or Bluetooth at the first start | Their firmware files are not there yet | Connect a network cable, sign in, wait a few minutes and restart. More: [network, Wi-Fi, Bluetooth](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md#windows-network-wi-fi-bluetooth) |
| 4M: Windows freezes at the start with an NVMe drive fitted | Microsoft's NVMe driver does not work on it | Take the drive out ([details](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/troubleshooting.md#nvme)) |
| 1M: the board restarts again and again | It gets too hot | Fit a heatsink and set **CPU Clock** to 1416 MHz in the firmware setup |
| 1M: a keyboard or mouse in the USB-A port does nothing | The port takes only high-speed devices under Windows | Connect it through a USB 2.0 hub |
| 4M: a keyboard or mouse does nothing | On 23H2 only one port takes them | Use the lower blue USB port ([status table](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi4m-windows.md#status)) |

## Back to the factory system {#factory-system}

This erases everything on the eMMC, the UEFI firmware included.

1. Download the vendor image: [1M](./taishanpi-1m/downloads.md),
   [3M](./taishanpi-3m/downloads.md), [4M](./taishanpi-4m/downloads.md).
2. Put the board in MaskROM mode. It works whatever is on the eMMC; Loader
   mode needs a working vendor boot loader.
3. Write the image. On a Windows PC, with RKDevTool:
   [1M](./taishanpi-1m/getting-started/install-system.md#write-the-image),
   [3M](./taishanpi-3m/getting-started/install-system.md#full-image),
   [4M](./taishanpi-4m/getting-started/install-system.md#flash-a-complete-image).
   On Linux or macOS, with Maskrom Studio 0.5.1 or later: choose the board, then
   [**Write an update.img**](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/factory.md).
   For the 1M and 4M switch to **Advanced** mode first. It takes the vendor's
   complete image or one you built yourself. What has run on which board:
   [test record](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested).
4. Power off, connect the screen and the normal power supply, and switch on.
   The vendor's system starts.

## Save a log {#save-a-log}

| From | How |
|---|---|
| Maskrom Studio | **Save full log** on the page of the failed job |
| Windows on the board | Desktop, **RK3576 Tools** (RK3566 Tools on the 1M), **Collect diagnostics** |
| The UEFI firmware, 3M and 4M | Put a FAT USB stick in the board and press Ctrl+Alt+F11: it writes a folder `uefi-debug` |
| Any system, from the first second | The serial console, 1500000 baud, 8N1: [1M](./taishanpi-1m/getting-started/interfaces/debug-uart.md), [3M](./taishanpi-3m/getting-started/interfaces/debug-serial.md), [4M](./taishanpi-4m/getting-started/interfaces/serial-console.md) |
| Linux | `sudo dmesg > dmesg.txt` |

Read a log before you post it: it can hold network names and addresses.
Where to ask: [Help and contact](./contact.md). Words you do not know:
[Words used on these pages](./glossary.md).
