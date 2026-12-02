---
title: TaishanPi 1M FAQ
sidebar_label: FAQ
description: Common questions about the JLCLab TaishanPi 1M.
---

# TaishanPi 1M FAQ

## Where is the Ethernet port?

The JLCLab TaishanPi 1M has none on the board. Ethernet, USB 3.0 and SATA
come out on the 39-pin connector on the bottom and need an expansion
board ([interfaces](./index.md#interfaces)).

## Are the header pins 5 V tolerant?

No. LCKFB warns that the GPIO pins take at most 3 V. See the
[pinout](./hardware.md#40-pin-header).

## Serial console settings

1500000 baud, 8N1 ([hardware](./hardware.md#serial-console)).

## Recovering a board that no longer boots

Use MaskROM mode: short the two contact points near the micro HDMI port
while connecting power ([boot modes](./hardware.md#boot-modes-and-recovery)).

## The open-source PCB project cannot be saved

LCKFB locks the published project. Use "Save As" to copy it into your own
project folder, then edit the copy.

## Does Armbian support feature X?

Most features have no public test results yet. See
[test status](./armbian.md#test-status).
