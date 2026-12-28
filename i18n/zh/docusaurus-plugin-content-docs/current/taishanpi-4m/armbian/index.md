---
title: TaishanPi 4M 上的 Armbian
sidebar_label: Armbian
description: 在 JLCLab TaishanPi 4M 上安装 Armbian、哪些功能在板子上测过，以及屏幕怎么识别。
---

import {ArmbianAvailability, ArmbianImages, ArmbianMaintainer, BranchKernel, CompareWithOthers, DeviceTreeStatus} from '@site/src/components/Generated';

# TaishanPi 4M 上的 Armbian {#armbian-on-the-taishanpi-4m}

**适用于：** Armbian；原厂镜像见[安装系统](../getting-started/install-system.md)

<ArmbianMaintainer slug="lckfb-taishanpi-4m" line />

<ArmbianAvailability soc="rk3588" name="TaishanPi 4M" />

## 下载 {#download}

用 Linux 或 macOS 电脑的话，不用自己下载，[Maskrom Studio](#maskrom-studio) 会替你下好镜像。

其他情况，选一个喜欢的桌面下载：

<ArmbianImages slug="lckfb-taishanpi-4m" />

第一次用 Linux 的话，选 GNOME 桌面。

### 内核 {#kernel}

`vendor` 是瑞芯微的内核，<BranchKernel slug="lckfb-taishanpi-4m" branch="vendor" />；`edge` 是加了 Armbian 补丁的主线 Linux，<BranchKernel slug="lckfb-taishanpi-4m" branch="edge" />
（[主线本身有什么](#device-tree-status)）。想换另一个，不用重新刷镜像：

- 第一次启动时，联网后在[设置向导](../../system-usage/first-boot.md#desktop-and-kernel)里选。
- 以后运行 `sudo armbian-config`，选 **System**、**Kernel**（见[内核和 overlay](../../system-usage/kernels.md)）。

哪个内核下能用什么，见[硬件实测](#tested-on-hardware)。

## 安装 {#install}

| 你的电脑 | 方法 |
|---|---|
| Linux 或 macOS | [用 Maskrom Studio](#maskrom-studio)，直接写进 eMMC |
| Windows | [用 microSD 卡](#microsd) |

### 用 Maskrom Studio {#maskrom-studio}

eMMC 会被清空，里面的系统会被删掉，有 UEFI 固件的话也一样。原厂系统以后可以[再写回去](../../troubleshooting.md#factory-system)。

1. 拔掉板子上的 microSD 卡和 U 盘，接好显示器、键盘和网线。
2. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.5.1 或更新的版本
   （[安装方法](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
3. 在应用里选 TaishanPi 4M，再选**安装 Linux（Armbian）**，然后选桌面（GNOME 或 KDE Plasma）或**不带桌面**。
4. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)，应用里的状态行会变绿。
5. 勾选方框，点**开始**，再点**清除并写入**。应用会下载镜像、校验，然后写入。提示完成之前不要拔线。
6. 板子会重启进入 Armbian，设置向导会让你创建用户并设置密码（见[首次启动和登录](../../system-usage/first-boot.md)）。看到桌面或登录提示就装好了。

启动不了的话，再写一次。MaskROM 模式随时都能进。
哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。

### 用 microSD 卡 {#microsd}

这块板先从 eMMC 启动，eMMC 里没有系统才会看 microSD 卡，所以要先清空 eMMC。清空要用 Windows 电脑。

1. [下载](#download)一个镜像，文件名以 `.img.xz` 结尾。
2. 用 [balenaEtcher](https://etcher.balena.io/) 把文件写进 microSD 卡，不用解压。写完后 Windows 如果问要不要格式化，选否。
3. 清空 eMMC：进入 [Loader 模式](../getting-started/maskrom.md)，在 RKDevTool 里点**擦除所有**
   （[步骤](../getting-started/boot-from-microsd.md#boot-order)）。里面的系统会被删掉，原厂系统以后可以[再写回去](../../troubleshooting.md#factory-system)。
4. 断电，把卡插进背面的卡槽，接好显示器、键盘和网线，再上电。
5. 和上面一样，按设置向导创建用户并设置密码。
6. 以后不想插着卡用，就把系统复制到 eMMC：

   ```bash
   sudo armbian-install
   ```

   （见[安装到 eMMC](../../system-usage/install-to-internal-storage.md)）。完成后断电，取出卡。

从卡启动依据的是 LCKFB 写的启动顺序。屏幕一直没有画面的话，用[串口](../getting-started/interfaces/serial-console.md)可以看到停在哪一步。

## 硬件实测 {#tested-on-hardware}

以下是 2026 年 12 月 Armbian 加入这块板时，在一块板子上的测试结果
（[第一次测试](https://github.com/armbian/build/pull/11762)、[板级文件和 edge](https://github.com/armbian/build/pull/11796)）：

两种内核的区别见[名词解释](../../glossary.md)。

| | vendor | edge |
|---|---|---|
| 以太网 | 可以 | 没有结果 |
| NVMe 固态硬盘 | 可以 | 没有结果 |
| M.2 E-KEY 插槽上的 Wi-Fi 网卡、蓝牙 | 可以 | 没有结果 |
| USB-C 的 DisplayPort，2560 x 1440 | 可以 | 可以，测试时没有接 DSI 屏 |
| 10.1 寸屏和触摸 | 可以，接在 DSI1 | 没有结果 |
| 麦克风、耳机、喇叭 | 可以 | 没有结果 |
| CSI0 上的 IMX415 摄像头 | 可以 | 没有结果 |
| EC20：上网和通话 | 可以 | 没有结果 |
| NPU | 没有结果 | 可以（[charsiu](../app-development/npu.md)） |

## Armbian 内核设备树状态 {#device-tree-status}

设备树告诉内核板子上有哪些硬件。下面是对 Armbian 自带的那份设备树做的静态分析：某项功能需要的节点是否已启用、
是否有内核自带的驱动。这不是实机测试结果。

<DeviceTreeStatus slug="lckfb-taishanpi-4m" />

分析不包括 overlay。[DSI 屏幕](#screens)由 overlay 打开，所以 MIPI DSI 在表里可能显示为未启用。

<CompareWithOthers slug="lckfb-taishanpi-4m" />

## 屏幕 {#screens}

1. 断电。千万不要带电插排线。
2. 把 10.1 寸屏的排线和触摸线接到 DSI0 或 DSI1（[位置](../getting-started/interfaces/mipi-dsi.md)）。
3. 上电。Armbian 会认出屏幕、打开对应的 overlay，然后自己重启一次，重启之后才有画面。

同一时间只能用一块 DSI 屏，两块都接时用 DSI0 上的。

3.1 寸屏不会自动识别。在 vendor 内核下要手动选：在 `/etc/default/lckfb-tspi-4m-screen` 里设 `SCREEN_AUTODETECT=no`，
在 `/boot/armbianEnv.txt` 的 `overlays=` 那一行加上 `dsi0-c42388916` 或 `dsi1-c42388916`，再重启。edge 内核没有它的 overlay。
