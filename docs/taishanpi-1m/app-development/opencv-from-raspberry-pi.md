---
title: Raspberry Pi OS and OpenCV
sidebar_label: Raspberry Pi OS and OpenCV
description: Flash a community port of Raspberry Pi OS to the TaishanPi 1M and install OpenCV on it.
---

# Raspberry Pi OS and OpenCV

Applies to: a community port of Raspberry Pi OS to the JLCLab TaishanPi 1M, flashed from a Linux PC (Ubuntu 22.04 in the wiki). Not tested on Armbian. From the LCKFB wiki: [Porting Raspberry Pi system to run OpenCV](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-porting-raspberrypi-to-opencv.html).

Contributed to the LCKFB wiki by 春初陳陳, with files and method from the Bilibili uploader 搞linux的旺仔.

The PC must run Linux (a virtual machine works).

## Download

Baidu cloud drive: [https://pan.baidu.com/s/1cgUFYpFr3KWQicozyP-d1g?pwd=97eq](https://pan.baidu.com/s/1cgUFYpFr3KWQicozyP-d1g?pwd=97eq), extraction code `97eq`.

## Unpack the files {#unpack-the-files}

```
tar -zxvf jlc-rk3566-raspi.tar.gz
```

The archive holds an `image` folder with all files needed for flashing and a `kernel` folder with the source. `image` contains five files, among them `upgrade_tool`, `rootfs.img`, `boot.img` and a README. The README lists three commands; the way to start `upgrade_tool` may differ on your system:

- `sudo ./upgrade_tool pl` shows the partitions; note the start LBA of `rootfs` (`0x00058000` in the wiki).
- `sudo ./upgrade_tool wl 0x00058000 rootfs.img` writes the Raspberry Pi root file system.
- `sudo ./upgrade_tool DI -b boot.img` writes the kernel.

## Flash {#flash}

Connect the TaishanPi 1M to the PC with a USB cable and run `sudo ./upgrade_tool pl`. If it prints:

**No found any rockusb device,please plug device in!**

the board is not in loader mode. Hold REC, press and release RST, then release REC. Run the command again until it lists the partitions:

```
NO LBA Size Name
01 0x00004000 0x00002000 uboot
02 0x00006000 0x00002000 misc
03 0x00008000 0x00020000 boot
04 0x00028000 0x00020000 recovery
05 0x00048000 0x00010000 backup
06 0x00058000 0x00c00000 rootfs
07 0x00c58000 0x00040000 oem
08 0x00c98000 0x01086fc0 userdata
```

Then write the root file system and the kernel:

- `sudo ./upgrade_tool wl 0x00058000 rootfs.img`
- `sudo ./upgrade_tool DI -b boot.img`

When flashing is done, restart the board; Raspberry Pi OS starts its setup.

:::warning
During the Raspberry Pi OS setup, do not connect to the network and do not update.
:::

## Enable SSH, VNC and the serial port {#enable-ssh-vnc-and-serial-port}

With a monitor connected, open a terminal on the board and run `sudo raspi-config`. Under Interface Options, enable SSH, VNC and Serial Port. For Serial Port, answer No on the first screen and Yes on the second.

The board can then be used over SSH and VNC. The VNC server in this version is not licensed; a license must be obtained separately.

## Install OpenCV {#install-opencv}

Over SSH or VNC, in a terminal on the board:

- `sudo apt-get install aptitude`
- `sudo apt-get install python3-pip`
- Run `python3` to check the Python version, then leave it with `Ctrl+Z`.
- `sudo apt-get install python3-opencv`

Check the version: run `python3`, enter `import cv2`, then `cv2.__version__`. The wiki shows 4.5.1.

## Notes

- For a USB camera, find its number with `ls -al /dev/ | grep video`. In the wiki it is 9, so the camera opens with `cap = cv2.VideoCapture(9)`.
- The serial port for applications is `/dev/ttyS3` (UART3, TX and RX on pins 8 and 10 of the 40-pin header). UART1 is used for the debug console.
- Do not flash with Rockchip's Windows flashing tool; it reports that the package cannot be used.
