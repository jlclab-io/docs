---
title: Audio on the TaishanPi 1M
sidebar_label: Audio
description: The microphone and speaker connector of the JLCLab TaishanPi 1M and recording and playback on the vendor Buildroot image.
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';

# Audio {#audio}

**Applies to:** vendor Buildroot and Android images; for Armbian see its [test results](../../armbian/index.md#test-status) · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

<InterfaceLocator board="1m" side="front" n={5} label="Audio" />

A 4-pin GH1.25 connector on the front of the JLCLab TaishanPi 1M, and 2.54 mm pads on the back, carry the microphone and speaker.

- Audio is handled by the RK809, which integrates a speaker amplifier, headphone output and I2S. The speaker amplifier is a stereo Class-D type that delivers 1.3 W into an 8 Ω BTL load from 5 V, with overcurrent protection. It is meant for basic sound; for better quality use an expansion board with a separate amplifier.
- GH1.25 4-pin connector: pin 1 MIC1P (microphone positive), pin 2 microphone GND, pins 3 and 4 speaker.

![Microphone and speaker module connected to the GH1.25 audio connector with a 4-pin cable; the connector signals are MIC1P, GND, SPK_OUTP and SPK_OUTN](/img/taishanpi-1m/interfaces/audio-mic-speaker.webp)

Before testing with the audio expansion module:

- With an HDMI image, the GH1.25 audio connector may stay silent while HDMI is plugged in: the stock audio routing sends sound to HDMI instead of the external amplifier when HDMI is connected. The wiki author changed the system to output to both; if it still fails, unplug HDMI and test again.
- With the LCKFB multimedia expansion board, make sure no headphones are plugged in (check the headphone icon at the top right of the desktop). With headphones in, audio does not go to the external output.

## Buildroot, Ubuntu and Debian {#buildroot-ubuntu-and-debian}

The wiki asks for a vendor Buildroot, Ubuntu or Debian image (cloud drive: `第06章.【立创·泰山派】系统镜像`, see [Downloads](../../downloads.md)) and shows the test on Buildroot.

Record, Ctrl+C to stop:

```
root@RK356X:/# arecord -c 1 -r 44100 -f S16_LE /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
^CAborted by signal Interrupt...
```

- `-c 1`: one channel.
- `-r 44100`: 44100 samples per second (CD quality).
- `-f S16_LE`: signed 16-bit little-endian samples.
- `/tmp/record.wav`: the output file.

Play the recording through the speaker; Ctrl+C stops it:

```
root@RK356X:/# aplay /tmp/record.wav
```

## Android {#android}

Test with an eDP or MIPI image. The wiki's Android recording and playback steps are not written yet.
