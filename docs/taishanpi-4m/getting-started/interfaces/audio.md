---
title: Audio on the TaishanPi 4M
sidebar_label: Audio
description: Headphone jack, onboard microphone and speaker connectors of the JLCLab TaishanPi 4M on the LCKFB images.
---

# Audio

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, audio pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/audio.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/audio.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/audio.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/audio.html).

The JLCLab TaishanPi 4M has:

- a 3.5 mm headphone jack, for headphones and a headset microphone;
- an onboard microphone;
- speaker connectors (MX1.25 2-pin), with 2.54 mm 2-pin pads on the
  bottom of the board.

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

On LCKFB's images the ES8388 is card 1 (`hw:1,0`); card 0 is the HDMI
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
