---
title: Audio on the TaishanPi 4M
sidebar_label: Audio
description: Headphone jack, onboard microphone and speaker connectors of the JLCLab TaishanPi 4M on the vendor images.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Audio

**Applies to:** vendor Android 14, Buildroot, Debian 12 and Ubuntu 24 images; for Armbian see its [test results](../../armbian/index.md#tested-on-hardware) · **Source:** [LCKFB wiki: Android 14 audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/audio.html), [LCKFB wiki: Buildroot audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/audio.html), [LCKFB wiki: Debian 12 audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/audio.html), [LCKFB wiki: Ubuntu 24 audio](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/audio.html)

<InterfaceLocator board="4m" side="front" n={[14, 15, 16]} label="Audio" />

The JLCLab TaishanPi 4M has:

- a 3.5 mm headphone jack, for headphones and a headset microphone;
- an onboard microphone;
- speaker connectors (MX1.25 2-pin), with 2.54 mm 2-pin pads on the
  bottom of the board.

![Bottom edge of the TaishanPi 4M with the audio parts marked](/img/taishanpi-4m/audio-connectors.webp)

Numbers as on the Hardware page: 14 onboard microphone (MIC), 15 3.5 mm
headphone jack (AUDIO), 16 speaker connectors ROUT and LOUT. A is the
AUTO/MAN jumper for the audio output control
([CAN and audio](../../low-level-dev/device-tree-options.md#can-and-audio)).

The codec is an ES8388 (sound card `rockchip-es8388`). All images enable
every audio interface.

The audio output control pin is shared with CAN1_RX; see
[CAN and audio](../../low-level-dev/device-tree-options.md#can-and-audio).

## Android 14

Use the preinstalled **Sound Recorder** app: plug in a headset, record,
play back. Unplug the headset to record from the onboard microphone.

## Buildroot, Debian and Ubuntu

List the sound cards:

```bash
# capture devices
arecord -l
# playback devices
aplay -l
```

On the vendor's images the ES8388 is card 1 (`hw:1,0`); card 0 is the HDMI
input and cards 2 and 3 are the two HDMI outputs.

Record from the headset microphone, stop with Ctrl+C, then play back:

```bash
arecord -D hw:1,0 -f cd -r 44100 -c 2 -V stereo headset_stereo.wav
aplay -D plughw:1,0 headset_stereo.wav
```

Unplug the headset to record from the onboard microphone:

```bash
arecord -D hw:1,0 -f cd -r 44100 -c 2 -V stereo board_stereo.wav
aplay -D plughw:1,0 board_stereo.wav
```

Speak within about 10 cm of the onboard microphone; from farther away the
sound has to be louder.
