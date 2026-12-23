---
title: mSATA SSD on the TaishanPi 4M
sidebar_label: mSATA SSD
description: Use an mSATA SSD in the mini PCIe slot of the JLCLab TaishanPi 4M with the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# mSATA SSD

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html), [LCKFB wiki: Buildroot PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html), [LCKFB wiki: Debian 12 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html), [LCKFB wiki: Ubuntu 24 PCIe](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html)

<InterfaceLocator board="4m" side="rear" n={25} label="Mini PCIe" />

The mini PCIe slot of the JLCLab TaishanPi 4M is mechanically compatible
with mSATA and takes an mSATA SSD.

![mSATA SSD in the mini PCIe slot](/img/taishanpi-4m/msata.webp)

Flash an image whose name contains `mSATA`. The slot is
shared with the 4G module; see
[device tree options](../../low-level-dev/device-tree-options.md#mini-pcie-4g-or-msata).

## Android 14

The SSD shows up in **Settings** under storage.

## Buildroot

```bash
ls /dev/sd*
mkdir /mnt/msata
mount /dev/sda2 /mnt/msata
df -h
```

Unmount before removing the SSD:

```bash
umount /mnt/msata
```

## Debian and Ubuntu

Click the disk on the desktop to mount it. The password for the user
`lckfb` is `lckfb`. On Ubuntu, LCKFB also mounts it from a terminal.
Mount the data partition, for example `/dev/sda2`, not the whole disk
`/dev/sda`:

```bash
lsblk
mkdir -p /media/<user>/mSATA
mount /dev/sda2 /media/<user>/mSATA
```
