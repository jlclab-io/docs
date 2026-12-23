---
title: TaishanPi 4M 的音频
sidebar_label: 音频
description: 原厂镜像上 JLCLab TaishanPi 4M 的耳机口、板载麦克风和喇叭接口。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 音频 {#audio}

**适用于：** 原厂 Android 14、Buildroot、Debian 12 和 Ubuntu 24 镜像；Armbian 见[实测结果](../../armbian/index.md#tested-on-hardware) · **来源：** [LCKFB wiki：Android 14 音频使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/audio.html)、[LCKFB wiki：Buildroot 音频使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/audio.html)、[LCKFB wiki：Debian 12 音频使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/audio.html)、[LCKFB wiki：Ubuntu 24 音频使用](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/audio.html)

<InterfaceLocator board="4m" side="front" n={[14, 15, 16]} label="音频" />

JLCLab TaishanPi 4M 上有：

- 3.5 mm 耳机口，支持耳机和耳麦麦克风；
- 板载麦克风；
- 喇叭接口（MX1.25 2P），板子背面留有 2.54 mm 2P 焊盘。

![TaishanPi 4M 正面下边沿，标出音频相关部件](/img/taishanpi-4m/audio-connectors.webp)

编号与硬件页一致：14 是板载麦克风（MIC），15 是 3.5 mm 耳机口（AUDIO），16 是喇叭接口 ROUT 和 LOUT。A 是音频输出控制的 AUTO/MAN 跳线帽（[CAN 与音频](../../low-level-dev/device-tree-options.md#can-and-audio)）。

音频编解码芯片是 ES8388（声卡 `rockchip-es8388`）。所有镜像都打开了全部音频接口。

音频输出控制脚和 CAN1_RX 复用，见 [CAN 与音频](../../low-level-dev/device-tree-options.md#can-and-audio)。

## Android 14 {#android-14}

用预装的 **录音机** 应用：插上耳机，录音后回放。拔掉耳机后录的是板载麦克风。

## Buildroot、Debian 和 Ubuntu {#buildroot-debian-and-ubuntu}

列出声卡：

```bash
# 查看录音设备
arecord -l
# 查看播放设备
aplay -l
```

原厂镜像上 ES8388 是 1 号声卡（`hw:1,0`）；0 号是 HDMI 输入，2 号和 3 号是两个 HDMI 输出。

用耳机麦克风录音，按 Ctrl+C 停止，然后回放：

```bash
arecord -D hw:1,0 -f cd -r 44100 -c 2 -V stereo headset_stereo.wav
aplay -D plughw:1,0 headset_stereo.wav
```

拔掉耳机，用板载麦克风录音：

```bash
arecord -D hw:1,0 -f cd -r 44100 -c 2 -V stereo board_stereo.wav
aplay -D plughw:1,0 board_stereo.wav
```

用板载麦克风时，说话距离要在 10 cm 以内；更远的话声音要更大。
