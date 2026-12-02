---
title: Update MiniLoaderAll.bin in an image
sidebar_label: Update MiniLoaderAll.bin
description: Replace the loader in an older TaishanPi 1M update.img so that boards with newer DDR chips can be flashed in MaskROM mode.
---

# Update MiniLoaderAll.bin in an image

Applies to: LCKFB vendor `update.img` images (Debian and Android), with a Linux PC or RKDevTool on Windows. From the LCKFB wiki: [TaishanPi MiniLoaderAll.bin update](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html).

## Background

Because of the DDR shortage, LCKFB qualified a Chinese-made DDR chip for the JLCLab TaishanPi 1M from Rockchip's DDR support list. Images built with the older SDK cannot be flashed to boards with this DDR in MaskROM mode. The fix is to replace `MiniLoaderAll.bin` in the image with the new one. LCKFB said a new SDK would follow.

New loader: [MiniLoaderAll.bin on Baidu Netdisk](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI)

## On Linux

Copy the firmware pack tool from the SDK to the desktop:

```
rk35xx/tools/linux/Linux_Pack_Firmware
```

### Unpack

Copy the image to be changed into this folder and rename it to `update.img`:

```
~/Desktop/Linux_Pack_Firmware/rockdev
```

Unpack it:

```
./unpack.sh
```

This creates an `output` folder with all parts of the image.

### Replace the loader

Replace `MiniLoaderAll.bin` in this folder with the new one:

```
~/Desktop/Linux_Pack_Firmware/rockdev/output/Image
```

### Repack

Go back to the `output` folder:

```
~/Desktop/Linux_Pack_Firmware/rockdev/output
```

Pack the image. For RK356x the chip option is `-RK3568`; the TaishanPi 1 series also uses `-RK3568`. Other chip series change only this option.

```
../afptool -pack ./ update_tmp.img || pause
../rkImageMaker -RK3568 ./Image/MiniLoaderAll.bin update_tmp.img update.img -os_type:androidos || pause
```

The new `update.img` is in the `output` folder.

## On Windows

### Unpack

1. In RKDevTool, open the Advanced Function (高级功能) tab, click "..." next to Firmware (固件) to load the image, then click Unpack (解包).
2. The parts are written to the `output` folder in RKDevTool's own directory. `output\Android` and `output\Android\Image` hold the unpacked files.

### Replace the loader

Replace `output\Android\MiniLoaderAll.bin` with the new [MiniLoaderAll.bin](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI).

### Load the configuration

On the Download Image (下载镜像) tab, import a configuration file and select the `parameter.txt` you unpacked. It is in `output\Android`; in some versions in `output\Android\Image`. The flash addresses differ between systems and are given in `parameter.txt`.

### Debian

| Name | Folder | File |
|---|---|---|
| Loader | output -> Android | MiniLoaderAll.bin |
| parameter | output -> Android | parameter.txt |
| uboot | output -> Android -> image | uboot.img |
| misc | output -> Android -> image | misc.img |
| boot | output -> Android -> image | boot.img |
| recovery | output -> Android -> image | recovery.img |
| packup | output -> Android | package |
| rootfs | output -> Android -> image | rootfs.img |
| oem | output -> Android -> image | oem.img |
| userdata | output -> Android -> image | userdata.img |

Set the paths and flash; the board then boots normally.

### Android

For Android, `parameter.txt` does not cover every image. LCKFB recommends importing the Android configuration file (`安卓镜像.cfg`) from the [same Baidu Netdisk share](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI) instead.

| Name | Folder | File |
|---|---|---|
| Loader | output -> Android | MiniLoaderAll.bin |
| parameter | output -> Android | parameter.txt |
| uboot | output -> Android -> image | uboot.img |
| misc | output -> Android -> image | misc.img |
| dtbo | output -> Android -> image | dtbo.img |
| vbmeta | output -> Android -> image | vbmeta.img |
| boot | output -> Android -> image | boot.img |
| recovery | output -> Android -> image | recovery.img |
| packup | output -> Android | package |
| baseparameter | output -> Android -> image | baseparameter.img |
| super | output -> Android -> image | super.img |

Set the paths and flash; the board then boots normally.
