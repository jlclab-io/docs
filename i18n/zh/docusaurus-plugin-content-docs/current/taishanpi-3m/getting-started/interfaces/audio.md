---
title: 音频
sidebar_label: 音频
description: 在 LCKFB 厂商镜像下用 TaishanPi 3M 的耳机接口和板载麦克风录音和播放。
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# 音频

**适用于：** LCKFB Debian 12、Ubuntu 24、Buildroot、Android 14 镜像；Armbian 见其[实测结果](../../armbian/index.md#what-works) · **来源：**[LCKFB wiki：Android14 系统音频功能使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/audio.html)、[LCKFB wiki：Ubuntu24 系统音频功能使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/audio.html)、[LCKFB wiki：Debian12 系统音频功能使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/audio.html)、[LCKFB wiki：Buildroot 系统音频功能使用](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/audio.html)

<InterfaceLocator board="3m" side="front" n={[8, 10]} label="麦克风和 3.5 mm 耳机口" />

JLCLab TaishanPi 3M 有两个音频接口：

- 3.5mm 耳机接口，支持耳机和麦克风
- 板载麦克风（`MIC`）

位置见[硬件资料](../../hardware/index.md#front-and-rear-views)（编号 8 和 10）。

## 选择镜像 {#choose-an-image}

基本上所有厂商镜像默认音频接口全开，任选一个即可。在网盘（见[下载](../../downloads.md)）的 `系统镜像/` 目录下对应系统的文件夹中下载。wiki 使用的镜像如下：

| 系统 | 目录 | 镜像 |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

按[成品镜像烧录](../install-system.md#full-image)烧录镜像。

## Android 14 {#android-14}

Android 系统默认安装了 `录音机` 应用。

### 耳机 {#android-headset}

1. 将 3.5mm 耳机插入耳机接口。
2. 打开 `录音机` 应用，开始录音。
3. 对着耳机的麦克风说话，然后停止录音。
4. 播放录音，耳机里可以听到刚才录下的声音。

### 板载麦克风 {#android-onboard-microphone}

1. 拔掉耳机。
2. 打开 `录音机` 应用，对着板载麦克风说话录音，录完后保存。
3. 重新插入耳机，播放刚才的录音，可以听到板载麦克风录下的声音。

## Debian 12、Ubuntu 24 和 Buildroot {#debian-12-ubuntu-24-and-buildroot}

### 耳机 {#linux-headset}

将 3.5mm 耳机插入耳机接口，开始录音：

```bash
arecord -D hw:0,0 -f cd -r 44100 -c 2 -V stereo headset_stereo.wav
```

对着耳机的麦克风说话，按 `Ctrl+C` 停止录音。播放录音：

```bash
aplay -D plughw:0,0 headset_stereo.wav
```

耳机里可以听到刚才录下的声音。

### 板载麦克风 {#linux-onboard-microphone}

拔掉耳机，开始录音：

```bash
arecord -D hw:0,0 -f cd -r 44100 -c 2 -V stereo board_stereo.wav
```

对着板载麦克风说话，按 `Ctrl+C` 停止录音。重新插入耳机，播放录音：

```bash
aplay -D plughw:0,0 board_stereo.wav
```

耳机里可以听到板载麦克风录下的声音。
