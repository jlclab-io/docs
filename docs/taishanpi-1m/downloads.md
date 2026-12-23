---
title: TaishanPi 1M downloads
sidebar_label: Downloads
description: Where LCKFB publishes the images, SDKs, tools and hardware files for the JLCLab TaishanPi 1M, and where the community UEFI firmware is released.
---

import {LatestRelease} from '@site/src/components/Generated';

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

| Folder | Tool or file | Purpose |
|---|---|---|
| `【SDK】Linux` | Linux SDK, repo version | see [Linux SDK](./low-level-dev/linux-sdk.md) |
| | `tspi_linux_sdk_20230916.tar.gz` | Linux SDK, non-repo version |
| | `Tspi_Linux_config.cfg` | configuration for the flashing tool; sets the write addresses when imported |
| | `buildroot_dl_4c7c9df616fb.tar.gz` | replacement `dl` directory for Buildroot builds |
| | `buildroot_dl_4c7c9df616fb_md5sum.txt` | its md5sum |
| `【SDK】Android` | `tspi_android_sdk_repo_20240202.tar.gz` | Android SDK, repo version |
| | `tspi_android_sdk_repo_20240202_md5sum.txt` | its md5sum |
| | `tspi_android_sdk_20230909.tar.gz` | Android SDK, non-repo version |

## Tools

In `第07章.【立创·泰山派】开发工具` (the wiki's list ends with "...", so the
folder holds more):

| Tool or file | Purpose |
|---|---|
| DriverAssitant | Rockchip USB driver |
| `USB转串口驱动-CH340.zip` | CH340 USB-serial driver |
| SDDiskTool | makes microSD boot and update cards |
| scrcpy for Windows | screen mirroring for Android ([scrcpy](./app-development/scrcpy.md)) |
| RKDevTool | image flashing tool |
| ADB platform tools | [ADB](./app-development/adb.md) |
| MobaXterm | terminal ([debug UART](./getting-started/interfaces/debug-uart.md)) |

## Community firmware and tools {#community}

- UEFI firmware:
  [quartz64_uefi releases](https://github.com/gahingwoo/quartz64_uefi/releases),
  latest <LatestRelease repo="quartz64_uefi" />
  ([UEFI firmware](./other-systems/uefi.md)).
- Maskrom Studio, writes Armbian, the firmware and Windows over USB:
  [releases](https://github.com/gahingwoo/maskrom-studio/releases),
  latest <LatestRelease repo="maskrom-studio" />.
- Windows drivers:
  [woa-rockchip releases](https://github.com/gahingwoo/woa-rockchip/releases),
  latest <LatestRelease repo="woa-rockchip" />.

## Other files

- Hardware design of the board:
  [oshwhub.com project](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)
  ([open-source hardware](./hardware/open-source-hardware.md)).
- The vendor's [list of all its open-source projects](https://oshwhub.com/explore?filter=26b12f4862cc4aa8a7a6ff653d9de9ed&page=1)
  on oshwhub.
