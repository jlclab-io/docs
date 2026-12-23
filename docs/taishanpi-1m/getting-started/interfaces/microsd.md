---
title: microSD card on the TaishanPi 1M
sidebar_label: microSD card
description: Use the microSD card slot of the JLCLab TaishanPi 1M for storage on the vendor Buildroot and Android images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# microSD card {#microsd-card}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={14} label="microSD" />

The microSD (TF) slot is on the back of the JLCLab TaishanPi 1M. It can hold files or a boot system; this page covers file storage. To boot from microSD, see [Install a system](../install-system.md).

Insert the card with the metal contacts facing down (toward the PCB), aligned with the slot, and press gently until it clicks and locks. To remove it, press it in again and it springs out.

![microSD card inserted in the slot on the back of the board](/img/taishanpi-1m/interfaces/microsd-inserted.webp)

## Buildroot {#buildroot}

The kernel logs a message when the card is inserted or removed. Find the device name:

```
root@RK356X:/# dmesg | grep mmc
[ 6057.688498] mmc_host mmc1: Bus speed (slot 0) = 375000Hz (slot req 400000Hz, actual 375000HZ div = 0)
[ 6057.924089] mmc_host mmc1: Bus speed (slot 0) = 50000000Hz (slot req 50000000Hz, actual 50000000HZ div = 0)
[ 6057.924289] mmc1: new high speed SDHC card at address 59b4
[ 6057.928290] mmcblk1: mmc1:59b4 SMI   948 MiB
[ 6057.931342]  mmcblk1: p1
```

The card is `/dev/mmcblk1`. Mount it:

```
root@RK356X:/# mkdir /media/sdcard
```

```
root@RK356X:/# mount /dev/mmcblk1p1 /media/sdcard
```

For other partitions use `/dev/mmcblk1p2`, `/dev/mmcblk1p3` and so on. The card is now at `/media/sdcard`:

```
root@RK356X:/media/sdcard# mkdir www.lckfb.com
root@RK356X:/media/sdcard# ls
www.lckfb.com
root@RK356X:/media/sdcard#
```

Write test:

```
root@RK356X:/media/sdcard# dd if=/dev/zero of=/media/sdcard/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.481621 s, 218 MB/s
root@RK356X:/media/sdcard# ls
testtf.txt  www.lckfb.com
```

Drop the caches, then read test:

```
root@RK356X:/media/sdcard# echo 3 > /proc/sys/vm/drop_caches
```

```
root@RK356X:/# dd if=/media/sdcard/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.142593 s, 735 MB/s
```

Unmount:

```
root@RK356X:/# umount /media/sdcard
```

## Android {#android}

Android shows a storage icon when the card is inserted. Speed test from `adb shell`. Find the card under `storage/` first; compare `ls` before and after inserting it if unsure:

```
rk3566_tspi:/ # ls storage/
366E-1622  emulated  self
rk3566_tspi:/ # ls storage/366E-1622/
Alarms   Audiobooks  Documents  LOST.DIR  Music          Pictures  Ringtones
Android  DCIM        Download   Movies    Notifications  Podcasts
```

Write test (replace `366E-1622` with your card):

```
rk3566_tspi:/ # dd if=/dev/zero of=/storage/366E-1622/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 9.667978 s, 10 M/s
```

Drop the caches first, or the read test shows cache speed. Read test:

```
rk3566_tspi:/ # echo 3 > /proc/sys/vm/drop_caches
rk3566_tspi:/ # dd if=/storage/366E-1622/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 5.593068 s, 18 M/s
```
