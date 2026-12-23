---
id: glossary
title: Words used on these pages
sidebar_label: Words used here
description: What eMMC, image, boot loader, MaskROM, UEFI, overlay and the other words on this site mean, in one sentence each.
---

# Words used on these pages

| Word | Meaning |
|---|---|
| eMMC | The storage chip soldered onto the board, like the disk in a PC. |
| microSD card, TF card | Two names for the same small memory card. |
| 2+16, 1+0, 0+0 | GB of RAM, then GB of eMMC. `1+0` has no eMMC, `0+0` has no RAM either. |
| Image | One file that holds a whole system. It is written with a tool, not copied into a folder. |
| Write, flash | Put an image onto the eMMC or a card. It replaces what was there. |
| Vendor image | A system published by LCKFB: Android, Debian, Ubuntu or Buildroot. |
| Armbian | A Debian or Ubuntu system for many boards, made by the Armbian community. |
| Boot loader, U-Boot | The small program that starts first and loads the system. Armbian brings its own U-Boot. |
| UEFI firmware | Another boot loader. It gives the board a setup screen and a boot menu like a PC. Windows needs it. |
| MaskROM mode | The board waits for a computer on USB. It is built into the chip, so it works whatever is on the eMMC. The screen stays dark. |
| Loader mode | Almost the same, but run by the boot loader on the eMMC. Without a working vendor boot loader, use MaskROM mode. |
| RKDevTool | Rockchip's Windows program that writes vendor images over USB. |
| Maskrom Studio | A community desktop app that writes Armbian, the UEFI firmware and Windows over USB. |
| Kernel: vendor, current, edge | The core of a Linux system. `vendor` is Rockchip's, `current` and `edge` are the standard Linux kernel, `edge` the newer one. |
| Device tree, overlay | The list of hardware the kernel reads at the start. An overlay adds one part to it, such as a screen. |
| HDMI, DSI, eDP | Ways to connect a screen. HDMI takes any monitor. DSI and eDP take bare panels on a flat ribbon cable. |
| NPU | The part of the chip that runs AI models. |
| Serial console | A text connection through three wires. It shows what the board does from the first second, without a screen. |
| Data cable | A USB cable that carries data. Some USB-C cables only charge, and a computer then sees nothing. |
