---
title: TaishanPi 1M downloads
sidebar_label: Downloads
description: Where LCKFB publishes the images, SDKs, tools and hardware files for the JLCLab TaishanPi 1M.
---

# TaishanPi 1M downloads

Armbian images for the JLCLab TaishanPi 1M are on
[armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/)
([quick start](./getting-started/quick-start.md)).

LCKFB keeps everything else in one Baidu cloud drive, linked from its
[download center](https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html):
[pan.baidu.com/s/5m1jN3xFWAu_8qbUbidNeMw](https://pan.baidu.com/s/5m1jN3xFWAu_8qbUbidNeMw).
Pages on this site name files by their folder in that drive; the folder
names are Chinese and are given as they are.

## Folders

| Folder | Contents |
|---|---|
| `第01章.【立创·泰山派】简介` | The board's introduction |
| `第02章.【立创·泰山派】开源硬件` | Open-source hardware projects: audio board, the board itself, USB PD trigger power board, CNC case version A, 39-pin HUB 2.0 Ethernet expansion board ([open-source hardware](./hardware/open-source-hardware.md)) |
| `第03章.【立创·泰山派】文档手册` | Attachments of the wiki's documentation pages (`【共建】文档附件`). The PDFs in this folder are no longer updated; the wiki is current. |
| `第04章.【立创·泰山派】参考资料` | Rockchip's official PDF manuals (`【瑞芯微】官方资料`) |
| `第05章.【立创·泰山派】系统SDK` | Linux and Android SDKs, below |
| `第06章.【立创·泰山派】系统镜像` | Images: Ubuntu, Debian, Buildroot, Android ([installing a system](./getting-started/install-system.md)) |
| `第07章.【立创·泰山派】开发工具` | Tools, below |
| `第08章.【立创·泰山派】模块移植` | Module porting |
| `第09章.【立创·泰山派】项目案例` | Project files ([projects](./app-development/projects/index.md)) |
| `第11章.【立创·泰山派】常见问题` | Files used by the [FAQ](./faq.md) |
| `第12章.【立创·泰山派】训练营活动` | Training camp material |

## SDKs

In `第05章.【立创·泰山派】系统SDK`
([building the SDKs](./low-level-dev/index.md)):

| Folder | File | Purpose |
|---|---|---|
| `【SDK】Linux` | `tspi_linux_sdk_repo_20240131.tar.gz` | Linux SDK, repo version |
| | `tspi_linux_sdk_repo_20240131_md5sum.txt` | its md5sum |
| | `tspi_linux_sdk_20230916.tar.gz` | Linux SDK, non-repo version |
| | `Tspi_Linux_config.cfg` | configuration for the flashing tool; sets the write addresses when imported |
| | `buildroot_dl_4c7c9df616fb.tar.gz` | replacement `dl` directory for Buildroot builds |
| | `buildroot_dl_4c7c9df616fb_md5sum.txt` | its md5sum |
| `【SDK】Android` | `tspi_android_sdk_repo_20240202.tar.gz` | Android SDK, repo version |
| | `tspi_android_sdk_repo_20240202_md5sum.txt` | its md5sum |
| | `tspi_android_sdk_20230909.tar.gz` | Android SDK, non-repo version |

The wiki's download center lists the files above; its [Linux SDK page](./low-level-dev/linux-sdk.md) names a newer repo package, `tspi_linux_sdk_repo_20261116.tar.gz`. Check the drive for the current file.

## Tools

In `第07章.【立创·泰山派】开发工具` (the wiki's list ends with "...", so the
folder holds more):

| File | Purpose |
|---|---|
| `DriverAssitant_v5.11.zip` | Rockchip USB driver |
| `USB转串口驱动-CH340.zip` | CH340 USB-serial driver |
| `SDDiskTool_v1.7.zip` | makes microSD boot and update cards |
| `scrcpy-win64-v2.3.1.zip` | screen mirroring for Android ([scrcpy](./app-development/scrcpy.md)) |
| `RKDevTool_Release_v2.92.zip` | image flashing tool |
| `platform-tools_r33.0.3-linux.zip` | ADB ([ADB](./app-development/adb.md)) |
| `MobaXterm_Portable_v20.3.zip` | terminal ([debug UART](./getting-started/interfaces/debug-uart.md)) |

## Other files

- Hardware design of the board:
  [oshwhub.com project](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)
  ([open-source hardware](./hardware/open-source-hardware.md)).
- LCKFB's [list of all its open-source projects](https://oshwhub.com/explore?filter=26b12f4862cc4aa8a7a6ff653d9de9ed&page=1)
  on oshwhub.
