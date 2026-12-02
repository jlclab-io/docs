---
title: NVMe SSD and accelerator cards on the TaishanPi 4M
sidebar_label: NVMe and M.2 M-key
description: Use an NVMe SSD or an accelerator card in the M.2 M-key slot of the JLCLab TaishanPi 4M with the LCKFB images.
---

# NVMe and M.2 M-key

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, PCIe pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/pcie.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/pcie.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/pcie.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/pcie.html).

The M.2 M-key slot of the JLCLab TaishanPi 4M is PCIe 3.0 and takes 2280
NVMe SSDs or an accelerator card.

![NVMe SSD, M.2 2280, in the M-key slot](/img/taishanpi-4m/nvme.webp)

## Android 14

The SSD shows up in **Settings** under storage, usually as a USB drive.

## Buildroot

Find the disk, create a mount point and mount the partition there:

```bash
df -h
fdisk -l
mkdir -p /mnt/disk256
```

## Debian and Ubuntu

Click the disk on the desktop to mount it. The password for the user
`lckfb` is `lckfb`. On Ubuntu, LCKFB also mounts it from a terminal:

```bash
lsblk
mkdir -p /media/nvme0
mount /dev/nvme0n1p1 /media/nvme0
df -h
```

## Accelerator cards

An accelerator card goes into the same slot. Its driver has to be loaded by
hand before the card can be queried.
