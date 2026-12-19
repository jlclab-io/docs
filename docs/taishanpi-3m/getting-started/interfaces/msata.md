---
title: mSATA SSD
sidebar_label: mSATA SSD
description: Use an mSATA SSD in the mini PCIe slot of the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# mSATA SSD

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 mSATA](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/msata.html), [LCKFB wiki: Ubuntu 24 mSATA](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/msata.html), [LCKFB wiki: Debian 12 mSATA](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/msata.html), [LCKFB wiki: Buildroot mSATA](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/msata.html)

<InterfaceLocator board="3m" side="rear" n={19} label="Mini PCIe slot" />

mSATA is a small form of the SATA interface, used in laptops and embedded devices. The mini PCIe slot of the JLCLab TaishanPi 3M is physically compatible with mSATA, so an mSATA SSD fits in it and adds storage.

## Choose an image {#choose-an-image}

Use an image with `msata` in its name. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Fit the SSD {#fit-the-ssd}

![The mini PCIe slot that takes the mSATA SSD, and the fixing screw](/img/taishanpi-3m/interfaces/msata-fit.webp)

Insert the mSATA SSD into the mini PCIe slot on the underside of the board and fix it with the screw.

## Android 14 {#android-14}

Open the Settings app and check the storage information to confirm that the system detected the SSD.

:::note
Android usually shows the mSATA SSD as a USB drive.
:::

## Ubuntu 24 {#ubuntu-24}

The password of the user `lckfb` is `lckfb`. There are two ways to use the SSD.

**From the desktop:** a new volume icon appears on the desktop. Double-click it and enter the password `lckfb` to mount it. The default mount point is `/media/lckfb/<device name>`; the file manager also reaches it there.

**From a terminal:** find the SSD by its size:

```bash
lsblk
```

Create a mount point and mount the SSD:

:::note
Mount the partition that holds the data, for example `/dev/sda2`, not the whole device `/dev/sda`.
:::

```bash
sudo mkdir -p /media/lckfb/mSATA
sudo mount /dev/sda2 /media/lckfb/mSATA
```

The files are now under the mount point. The whole session on the vendor image:

```text
lckfb@localhost:~$ lsblk
NAME         MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda            8:0    0 238.5G  0 disk
├─sda1         8:1    0    16M  0 part
└─sda2         8:2    0 238.5G  0 part
mmcblk0      179:0    0  57.8G  0 disk
...
lckfb@localhost:~$ sudo mkdir -p /media/lckfb/mSATA
lckfb@localhost:~$ sudo mount /dev/sda2 /media/lckfb/mSATA
lckfb@localhost:~$ ls -la /media/lckfb/mSATA/
```

## Debian 12 {#debian-12}

Mounting from the desktop asks for a password. Use either user:

- user `linaro`, password `linaro`
- user `lckfb`, password `lckfb`

After mounting, check in the file manager that the SSD is detected and usable.

## Buildroot {#buildroot}

Check that the system detected the SSD:

```bash
ls /dev/sd*
```

`/dev/sda` is the SSD and `/dev/sda1` its first partition. Create a mount point and mount the first partition:

```bash
mkdir /mnt/msata
mount /dev/sda1 /mnt/msata
```

Check the mount:

```bash
df -h
```

```text
root@rk3576-buildroot:/# df -h
Filesystem      Size  Used Avail Use% Mounted on
/dev/root        57G  782M   53G   2% /
...
/dev/sda1       120G  768K  120G   1% /mnt/msata
```

:::warning
Unmount the partition before removing the SSD:

```bash
umount /mnt/msata
```
:::
