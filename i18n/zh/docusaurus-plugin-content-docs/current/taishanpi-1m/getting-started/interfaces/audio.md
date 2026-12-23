---
title: TaishanPi 1M 音频
sidebar_label: 音频
description: JLCLab TaishanPi 1M 的咪头和喇叭接口，以及在原厂 Buildroot 镜像上录音和放音。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 音频 {#audio}

**适用于：** 原厂 Buildroot 和 Android 镜像；Armbian 见[实测结果](../../armbian/index.md#test-status) · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={5} label="音频" />

JLCLab TaishanPi 1M 正面的 GH1.25 4P 座和背面的 2.54 mm 焊盘引出了咪头和喇叭接口。

- 音频由 RK809 实现，它集成了扬声器功放、耳机输出和 I2S。扬声器功放是立体声 Class-D，5 V 供电下可向 8 Ω BTL 负载输出 1.3 W，带过流保护。功率小，只够基本发声；要好音质请用扩展板配更好的功放。
- GH1.25 4P 座：1 脚 MIC1P（咪头正极），2 脚咪头 GND，3、4 脚接喇叭。

![咪头和喇叭模块通过 4P 线接到 GH1.25 音频座；座子信号为 MIC1P、GND、SPK_OUTP、SPK_OUTN](/img/taishanpi-1m/interfaces/audio-mic-speaker.webp)

用音频扩展模块测试前注意：

- 使用 HDMI 固件时，插着 HDMI 可能导致 GH1.25 外置音频无声：原有方案在插入 HDMI 后音频走 HDMI，不走外置功放。wiki 作者已改为同时输出到 HDMI 和外置功放；仍有问题时拔掉 HDMI 再测。
- 接了 LCKFB 多媒体扩展板时，确保耳机没有插入（看桌面右上角的耳机图标）。插入耳机后音频不走外置输出。

## Buildroot、Ubuntu 和 Debian {#buildroot-ubuntu-and-debian}

wiki 要求烧录原厂 Buildroot、Ubuntu 或 Debian 固件（网盘：`第06章.【立创·泰山派】系统镜像`，见[资料下载](../../downloads.md)），并在 Buildroot 上演示测试。

录音，Ctrl+C 停止：

```
root@RK356X:/# arecord -c 1 -r 44100 -f S16_LE /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
^CAborted by signal Interrupt...
```

- `-c 1`：单声道。
- `-r 44100`：采样率 44100 Hz（CD 音质）。
- `-f S16_LE`：16 位有符号小端采样。
- `/tmp/record.wav`：输出文件。

用喇叭播放刚才的录音，Ctrl+C 停止：

```
root@RK356X:/# aplay /tmp/record.wav
```

## Android {#android}

使用 eDP 或 MIPI 固件测试。wiki 中 Android 的录音和放音步骤尚未写好。
