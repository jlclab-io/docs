---
title: 更新镜像中的 MiniLoaderAll.bin
sidebar_label: 更新 MiniLoaderAll.bin
description: 替换旧版 TaishanPi 1M update.img 中的 loader，使采用新 DDR 芯片的板子能在 MaskROM 模式下烧录。
---

# 更新镜像中的 MiniLoaderAll.bin {#update-miniloaderallbin-in-an-image}

适用于：LCKFB 厂商 `update.img` 镜像（Debian 和 Android），使用 Linux 电脑或 Windows 上的 RKDevTool。来源：LCKFB wiki [泰山派 MiniLoaderAll.bin 修改](https://wiki.lckfb.com/zh-hans/tspi-rk3566/question/miniLoader.html)。

## 背景 {#background}

由于 DDR 供应紧张，LCKFB 依据瑞芯微的 DDR 适配表，为 JLCLab TaishanPi 1M 适配了一款国产 DDR。用旧版 SDK 编译的镜像无法在 MaskROM 模式下烧录到使用这款 DDR 的板子。解决方法是把镜像中的 `MiniLoaderAll.bin` 换成新版。LCKFB 表示会尽快发布新版 SDK。

新版 loader：[百度网盘 MiniLoaderAll.bin](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI)

## Linux 上操作 {#on-linux}

把 SDK 中的固件打包工具复制到桌面：

```
rk35xx/tools/linux/Linux_Pack_Firmware
```

### 解包 {#unpack}

把要修改的镜像复制到下面的目录，并改名为 `update.img`：

```
~/Desktop/Linux_Pack_Firmware/rockdev
```

解包：

```
./unpack.sh
```

完成后当前目录会出现 `output` 文件夹，里面是镜像的全部组成文件。

### 替换 loader {#replace-the-loader}

把这个目录中的 `MiniLoaderAll.bin` 换成新版：

```
~/Desktop/Linux_Pack_Firmware/rockdev/output/Image
```

### 重新打包 {#repack}

回到 `output` 目录：

```
~/Desktop/Linux_Pack_Firmware/rockdev/output
```

打包镜像。RK356x 的芯片参数为 `-RK3568`，TaishanPi 1 系列也用 `-RK3568`。其他芯片系列只需修改这个参数。

```
../afptool -pack ./ update_tmp.img || pause
../rkImageMaker -RK3568 ./Image/MiniLoaderAll.bin update_tmp.img update.img -os_type:androidos || pause
```

新的 `update.img` 位于 `output` 目录。

## Windows 上操作 {#on-windows}

### 解包 {#unpack-1}

1. 在 RKDevTool 中打开“高级功能”页，点击“固件”旁的“...”导入镜像，再点击“解包”。
2. 解包结果写入 RKDevTool 所在目录的 `output` 文件夹，`output\Android` 和 `output\Android\Image` 中是解出的文件。

### 替换 loader {#replace-the-loader-1}

用新版 [MiniLoaderAll.bin](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI) 替换 `output\Android\MiniLoaderAll.bin`。

### 导入配置 {#load-the-configuration}

在“下载镜像”页导入配置文件，选择解出的 `parameter.txt`。它在 `output\Android` 中，部分版本在 `output\Android\Image` 中。不同系统的烧录地址不同，都写在 `parameter.txt` 里。

### Debian {#debian}

| 名字 | 路径 | 文件名 |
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

设置好路径后烧录，板子即可正常启动。

### Android {#android}

Android 的 `parameter.txt` 找不到部分镜像。LCKFB 建议改为导入[同一网盘分享](https://pan.baidu.com/s/1uL8HIA5rNC2eTLd_hQol_g?pwd=LJPI)中的 `安卓镜像.cfg`。

| 名字 | 路径 | 文件名 |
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

设置好路径后烧录，板子即可正常启动。
