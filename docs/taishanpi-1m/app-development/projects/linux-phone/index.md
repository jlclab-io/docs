---
title: Linux phone project
sidebar_label: Linux phone project
description: A training-camp project that builds a small smartphone on the TaishanPi 1M, from build host setup to screen, touch, hardware and enclosure.
---

# Linux phone project

**Applies to:** vendor Linux SDK and Android 11 SDK · **Source:** [LCKFB wiki: Linux phone project materials](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/)

This project, called "fat little phone" (胖妞手机) on the LCKFB wiki, builds a simple smartphone on the JLCLab TaishanPi 1M. It is aimed at beginners and covers the basics of Linux development: common commands, SDK builds, device tree drivers, eDP and MIPI screen bring-up, character drivers, hardware circuit design and enclosure design. With these, small projects with a screen and GPIO are within reach.

Camp opening video (Bilibili, Chinese): [Training camp opening livestream replay, TaishanPi RK3566 Linux board](https://www.bilibili.com/video/BV1gF4m1u7n3/).

## Contents

1. [Build environment setup](./environment-setup.md)
2. [SDK build](./sdk-build.md)
3. [Common Linux and Git commands](./linux-commands.md)
4. [Linux device tree](./device-tree/index.md): [basics](./device-tree/index.md), [syntax](./device-tree/syntax.md)
5. [Screen selection and bring-up](./screen-bring-up/index.md): [eDP](./screen-bring-up/edp.md), [MIPI DSI](./screen-bring-up/mipi.md), [MIPI example](./screen-bring-up/mipi-panel-example.md)
6. [Touch driver](./touch-driver/index.md): [simulated driver](./touch-driver/write-a-driver.md), [GT9271 driver](./touch-driver/gt9271-driver.md)
7. [Phone project](./phone-project/index.md): [drivers](./phone-project/drivers.md), [touch and boot logo](./phone-project/touch.md), [Android customization](./phone-project/android.md), [enclosure and assembly](./phone-project/enclosure.md)

## System overview

The wiki's block diagram shows these parts:

| Part | Connection |
|---|---|
| TaishanPi 1M board | core of the phone |
| CSI camera | MIPI, to the board |
| 2.4 GHz antenna | to the board |
| Power module | power connection to the board; a 12 V 2 A adapter connects to it by a power cable |
| FPC cables | MIPI and touch (TP) between the board and the screen base board |
| Screen base board | carries the connections to the screen, audio module and battery |
| DSI screen | MIPI and touch, from the screen base board |
| Audio module | GH1.25 connector, from the screen base board |
| Lithium battery | power, to the screen base board |
