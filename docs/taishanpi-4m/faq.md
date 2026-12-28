---
title: TaishanPi 4M FAQ
sidebar_label: FAQ
description: Common questions about the JLCLab TaishanPi 4M and the vendor images.
---

# TaishanPi 4M FAQ

Faults and what to do: [Troubleshooting](../troubleshooting.md).

The answers below come from notes on the LCKFB wiki pages linked in each
answer.

## Can DisplayPort and ADB be used at the same time?

No. Both use the USB-C port marked OTG+DP
([DisplayPort](./getting-started/interfaces/displayport.md)).

## The board ignores my microSD card

The RK3588 boots from the eMMC first. Erase the eMMC with RKDevTool before
booting from a card ([Boot from microSD](./getting-started/boot-from-microsd.md)).

## HDMI and DP show black borders

A MIPI or eDP screen limits the resolution of the other outputs. Use an
image without the panel, or switch the panel off in the device tree
([Display configuration](./low-level-dev/display-config.md)).

## One output stays dark

Each display path (vp0 to vp3) serves one output at a time; the output may
have lost its path to another one
([Display paths](./low-level-dev/display-config.md#display-paths)).

## Can both Ethernet ports use the same IP address?

No ([Ethernet](./getting-started/interfaces/ethernet.md)).

## The camera does not open

Power the board off, reseat the camera cable and try again
([Cameras](./getting-started/interfaces/camera.md)).

## The mini PCIe Wi-Fi card or 4G module is not found

The mini PCIe slot needs a matching image and works either as PCIe or as
mSATA ([Device tree options](./low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata)).
M.2 E-key Wi-Fi cards work with every image.

## Android shows my NVMe SSD as a USB drive

That is how Android lists it ([NVMe](./getting-started/interfaces/nvme.md)).

## RKDevTool shows RK3566 in the partition list

LCKFB says this is a display bug in the tool and does not matter
([Install a system](./getting-started/install-system.md#flash-partition-images)).

## CAN does not work

CAN1_RX shares a pin with the audio output control. Enable CAN in the
device tree and set the AUTO/MAN jumper to AUTO
([CAN and audio](./low-level-dev/device-tree-options.md#can-and-audio)).

## What comes with the 0+0 variant?

No LPDDR5 and no eMMC. LCKFB sells it without technical support,
after-sales service or returns
([Where to buy](./where-to-buy.md#the-00-variant)).

## Does Armbian run on it?

Yes: [how to install it and what works](./armbian/index.md).

## Does Windows run on it?

Yes, Windows 11 for ARM64: [what works and how to install it](./other-systems/windows.md).
