---
title: TaishanPi 1M 资料下载
sidebar_label: 下载
description: LCKFB 发布 JLCLab TaishanPi 1M 镜像、SDK、工具和硬件文件的位置，以及社区 UEFI 固件的发布位置。
---

import {LatestRelease} from '@site/src/components/Generated';

# TaishanPi 1M 资料下载 {#taishanpi-1m-downloads}

JLCLab TaishanPi 1M 的 Armbian 镜像在
[armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/)（见[快速上手](./getting-started/quick-start.md)）。

其他资料 LCKFB 都放在一个百度网盘里，链接见它的
[资料下载中心](https://wiki.lckfb.com/zh-hans/tspi-rk3566/download-center.html)：
[pan.baidu.com/s/5m1jN3xFWAu_8qbUbidNeMw](https://pan.baidu.com/s/5m1jN3xFWAu_8qbUbidNeMw)。
本站各页面按网盘里的文件夹说明文件位置。

## 文件夹 {#folders}

| 文件夹 | 内容 |
|---|---|
| `第01章.【立创·泰山派】简介` | 板子介绍 |
| `第02章.【立创·泰山派】开源硬件` | 开源硬件工程：音频小板、开发板本身、PD 诱骗电源小板、CNC 外壳 A 版、39Pin HUB 2.0 以太网扩展板（见[开源硬件](./hardware/open-source-hardware.md)） |
| `第03章.【立创·泰山派】文档手册` | wiki 文档的附件（`【共建】文档附件`）。这里的 PDF 已不再更新，以 wiki 为准。 |
| `第04章.【立创·泰山派】参考资料` | 瑞芯微官方 PDF 手册（`【瑞芯微】官方资料`） |
| `第05章.【立创·泰山派】系统SDK` | Linux 和 Android SDK，见下文 |
| `第06章.【立创·泰山派】系统镜像` | 镜像：Ubuntu、Debian、Buildroot、Android（见[安装系统](./getting-started/install-system.md)） |
| `第07章.【立创·泰山派】开发工具` | 工具，见下文 |
| `第08章.【立创·泰山派】模块移植` | 模块移植 |
| `第09章.【立创·泰山派】项目案例` | 项目文件（见[项目案例](./app-development/projects/index.md)） |
| `第11章.【立创·泰山派】常见问题` | [常见问题](./faq.md)里用到的文件 |
| `第12章.【立创·泰山派】训练营活动` | 训练营资料 |

## SDK {#sdks}

在 `第05章.【立创·泰山派】系统SDK` 里（见 [SDK 编译](./low-level-dev/index.md)）：

| 文件夹 | 文件 | 用途 |
|---|---|---|
| `【SDK】Linux` | Linux SDK，repo 版本 | 见 [Linux SDK](./low-level-dev/linux-sdk.md) |
| | `tspi_linux_sdk_20230916.tar.gz` | Linux SDK，非 repo 版本 |
| | `Tspi_Linux_config.cfg` | 烧录工具的配置文件，导入后自动设定烧录地址 |
| | `buildroot_dl_4c7c9df616fb.tar.gz` | 编译 Buildroot 时用来替换的 `dl` 库 |
| | `buildroot_dl_4c7c9df616fb_md5sum.txt` | 它的 md5sum |
| `【SDK】Android` | `tspi_android_sdk_repo_20240202.tar.gz` | Android SDK，repo 版本 |
| | `tspi_android_sdk_repo_20240202_md5sum.txt` | 它的 md5sum |
| | `tspi_android_sdk_20230909.tar.gz` | Android SDK，非 repo 版本 |

## 工具 {#tools}

在 `第07章.【立创·泰山派】开发工具` 里（wiki 的列表以"……"结尾，实际还有更多文件）：

| 工具或文件 | 用途 |
|---|---|
| DriverAssitant | Rockchip USB 驱动 |
| `USB转串口驱动-CH340.zip` | CH340 串口驱动 |
| SDDiskTool | 制作 microSD 启动卡和升级卡 |
| scrcpy for Windows | Android 投屏（见 [scrcpy](./app-development/scrcpy.md)） |
| RKDevTool | 镜像烧录工具 |
| ADB platform tools | 见 [ADB](./app-development/adb.md) |
| MobaXterm | 终端软件（见[调试串口](./getting-started/interfaces/debug-uart.md)） |

## 社区固件和工具 {#community}

- UEFI 固件：[quartz64_uefi 发布页](https://github.com/gahingwoo/quartz64_uefi/releases)，最新版 <LatestRelease repo="quartz64_uefi" />（见 [UEFI 固件](./other-systems/uefi.md)）。
- Maskrom Studio，通过 USB 写入 Armbian、固件和 Windows：[发布页](https://github.com/gahingwoo/maskrom-studio/releases)，最新版 <LatestRelease repo="maskrom-studio" />。
- Windows 驱动：[woa-rockchip 发布页](https://github.com/gahingwoo/woa-rockchip/releases)，最新版 <LatestRelease repo="woa-rockchip" />。

## 其他文件 {#other-files}

- 开发板的硬件设计：[oshwhub 工程](https://oshwhub.com/li-chuang-kai-fa-ban/li-chuang-tai-shan-pai-kai-fa-ban)
  （见[开源硬件](./hardware/open-source-hardware.md)）。
- LCKFB 在 oshwhub 上的[全部开源项目](https://oshwhub.com/explore?filter=26b12f4862cc4aa8a7a6ff653d9de9ed&page=1)。
