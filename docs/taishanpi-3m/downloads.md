---
title: TaishanPi 3M downloads
sidebar_label: Downloads
description: Where to download the vendor's images and tools, Armbian and the community firmware for the JLCLab TaishanPi 3M.
---

import {LatestRelease} from '@site/src/components/Generated';

# TaishanPi 3M downloads

Download locations for the JLCLab TaishanPi 3M.

## Vendor images and tools {#lckfb-cloud-drive}

LCKFB keeps its images, SDKs and Windows tools for the TaishanPi 3M in a
Baidu cloud drive, linked from its
[download center](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/download-center.html):
[pan.baidu.com/s/5xLrI9RiJIfKl2pu1bmhSog](https://pan.baidu.com/s/5xLrI9RiJIfKl2pu1bmhSog).

The folder names are in Chinese. The guides on this site refer to these:

| Folder | Contents |
|---|---|
| `系统镜像/` | System images: `Android14/`, `Ubuntu24/`, `Debian12/`, `Buildroot/`, and the partition table files in `分区结构文件/` |
| `开发工具/` | Windows tools: the Rockchip USB driver, RKDevTool, SDDiskTool, ADB and others |

How to write the images: [Install a vendor image](./getting-started/install-system.md).
What the systems are: [LCKFB vendor images](./other-systems/vendor-images.md).
The SDK downloads are described on the
[Low-level development](./low-level-dev/buildroot-sdk.md) pages.

## Armbian {#armbian}

Armbian images for the board:
[armbian.com/lckfb-taishanpi-3m](https://www.armbian.com/lckfb-taishanpi-3m/).
See [Armbian](./armbian/index.md).

## Community firmware and tools {#community}

- UEFI firmware:
  [edk2-rk3576 releases](https://github.com/gahingwoo/edk2-rk3576/releases),
  latest <LatestRelease repo="edk2-rk3576" />
  ([UEFI firmware](./other-systems/uefi.md)).
- Maskrom Studio:
  [releases](https://github.com/gahingwoo/maskrom-studio/releases),
  latest <LatestRelease repo="maskrom-studio" />.
- Windows on Arm drivers:
  [woa-rockchip releases](https://github.com/gahingwoo/woa-rockchip/releases),
  latest <LatestRelease repo="woa-rockchip" />.

## Schematic and PCB {#schematic}

LCKFB publishes the schematic and PCB on OSHWHub
([Hardware](./hardware/index.md#schematic-and-pcb)).
