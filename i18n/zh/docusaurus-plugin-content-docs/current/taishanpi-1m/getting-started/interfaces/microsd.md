---
title: TaishanPi 1M TF 卡
sidebar_label: TF 卡
description: 在原厂 Buildroot 和 Android 镜像上用 JLCLab TaishanPi 1M 的 TF 卡座存储文件。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# TF 卡 {#microsd-card}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="rear" n={14} label="microSD" />

JLCLab TaishanPi 1M 背面有一个 MicroSD（TF）卡座，可以存文件或做系统启动卡；本页讲存文件。用 TF 卡启动见[安装系统](../install-system.md)。

金属触点朝下（朝 PCB）对准卡槽插入，轻按到听见咔嗒一声锁定。取卡时再往里按一下，卡会弹出。

![插在板子背面卡座里的 microSD 卡](/img/taishanpi-1m/interfaces/microsd-inserted.webp)

## Buildroot {#buildroot}

插入和拔出时内核都会打印日志。查看设备名：

```
root@RK356X:/# dmesg | grep mmc
[ 6057.688498] mmc_host mmc1: Bus speed (slot 0) = 375000Hz (slot req 400000Hz, actual 375000HZ div = 0)
[ 6057.924089] mmc_host mmc1: Bus speed (slot 0) = 50000000Hz (slot req 50000000Hz, actual 50000000HZ div = 0)
[ 6057.924289] mmc1: new high speed SDHC card at address 59b4
[ 6057.928290] mmcblk1: mmc1:59b4 SMI   948 MiB
[ 6057.931342]  mmcblk1: p1
```

TF 卡为 `/dev/mmcblk1`。挂载：

```
root@RK356X:/# mkdir /media/sdcard
```

```
root@RK356X:/# mount /dev/mmcblk1p1 /media/sdcard
```

有多个分区时使用 `/dev/mmcblk1p2`、`/dev/mmcblk1p3` 等。之后即可通过 `/media/sdcard` 访问：

```
root@RK356X:/media/sdcard# mkdir www.lckfb.com
root@RK356X:/media/sdcard# ls
www.lckfb.com
root@RK356X:/media/sdcard#
```

写测试：

```
root@RK356X:/media/sdcard# dd if=/dev/zero of=/media/sdcard/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.481621 s, 218 MB/s
root@RK356X:/media/sdcard# ls
testtf.txt  www.lckfb.com
```

清缓存后做读测试：

```
root@RK356X:/media/sdcard# echo 3 > /proc/sys/vm/drop_caches
```

```
root@RK356X:/# dd if=/media/sdcard/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.142593 s, 735 MB/s
```

卸载：

```
root@RK356X:/# umount /media/sdcard
```

## Android {#android}

插卡后 Android 显示存储图标。在 `adb shell` 中测速。先在 `storage/` 下找到 TF 卡；不确定时在插卡前后各 `ls` 一次对比：

```
rk3566_tspi:/ # ls storage/
366E-1622  emulated  self
rk3566_tspi:/ # ls storage/366E-1622/
Alarms   Audiobooks  Documents  LOST.DIR  Music          Pictures  Ringtones
Android  DCIM        Download   Movies    Notifications  Podcasts
```

写测试（`366E-1622` 换成你的卡）：

```
rk3566_tspi:/ # dd if=/dev/zero of=/storage/366E-1622/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 9.667978 s, 10 M/s
```

先清缓存，否则读测试显示的是缓存速度。读测试：

```
rk3566_tspi:/ # echo 3 > /proc/sys/vm/drop_caches
rk3566_tspi:/ # dd if=/storage/366E-1622/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 5.593068 s, 18 M/s
```
