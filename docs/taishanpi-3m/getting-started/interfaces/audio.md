---
title: Audio
sidebar_label: Audio
description: Record and play back with the headphone jack and the onboard microphone of the TaishanPi 3M under the LCKFB vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Audio

**Applies to:** vendor Debian 12, Ubuntu 24, Buildroot and Android 14 images; for Armbian see its [test results](../../armbian/index.md#what-works) · **Source:** [LCKFB wiki: Android 14 audio](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/android14-usage/audio.html), [LCKFB wiki: Ubuntu 24 audio](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/ubuntu24-usage/audio.html), [LCKFB wiki: Debian 12 audio](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/debian12-usage/audio.html), [LCKFB wiki: Buildroot audio](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-usage/buildroot-usage/audio.html)

<InterfaceLocator board="3m" side="front" n={[8, 10]} label="Microphone and 3.5 mm jack" />

The JLCLab TaishanPi 3M has two audio interfaces:

- a 3.5 mm headphone jack, for headphones and a headset microphone
- an onboard microphone (`MIC`)

Their positions are on [Hardware](../../hardware/index.md#front-and-rear-views) (numbers 8 and 10).

## Choose an image {#choose-an-image}

Almost every vendor image has the audio interfaces enabled by default, so any image works. Download it from the cloud drive (see [Downloads](../../downloads.md)), in the folder of the system under `系统镜像/` (system images). The wiki uses these images:

| System | Folder | Image |
|---|---|---|
| Android 14 | `系统镜像/Android14/` | `android14_hdmi_dp_ap6256_msata_update.img` |
| Ubuntu 24 | `系统镜像/Ubuntu24/` | `TaishanPi-3M-RK3576_Ubuntu24-Xubuntu_AP6256-mSATA.img` |
| Debian 12 | `系统镜像/Debian12/` | `TaishanPi-3M-RK3576_Debian12-Xfce_AP6256-mSATA.img` |
| Buildroot | `系统镜像/Buildroot/` | `TaishanPi-3M-RK3576_Buildroot_AP6256-mSATA.img` |

Flash the image as described in [Full image](../install-system.md#full-image).

## Android 14 {#android-14}

Android has a sound recorder app installed by default.

### Headset {#android-headset}

1. Plug a 3.5 mm headset into the headphone jack.
2. Open the sound recorder app and start recording.
3. Speak into the headset microphone, then stop the recording.
4. Play the recording back: the headphones play what was recorded.

### Onboard microphone {#android-onboard-microphone}

1. Unplug the headset.
2. Open the sound recorder app, record while speaking toward the onboard microphone, and save the recording.
3. Plug the headset back in and play the recording: it holds the sound picked up by the onboard microphone.

## Debian 12, Ubuntu 24 and Buildroot {#debian-12-ubuntu-24-and-buildroot}

### Headset {#linux-headset}

Plug a 3.5 mm headset into the headphone jack and start recording:

```bash
arecord -D hw:0,0 -f cd -r 44100 -c 2 -V stereo headset_stereo.wav
```

Speak into the headset microphone, then press `Ctrl+C` to stop recording. Play the recording back:

```bash
aplay -D plughw:0,0 headset_stereo.wav
```

The headphones play what was recorded.

### Onboard microphone {#linux-onboard-microphone}

Unplug the headset and start recording:

```bash
arecord -D hw:0,0 -f cd -r 44100 -c 2 -V stereo board_stereo.wav
```

Speak toward the onboard microphone, then press `Ctrl+C` to stop recording. Plug the headset back in and play the recording:

```bash
aplay -D plughw:0,0 board_stereo.wav
```

The headphones play the sound picked up by the onboard microphone.
