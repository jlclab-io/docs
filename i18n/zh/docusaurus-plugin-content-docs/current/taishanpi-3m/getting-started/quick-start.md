---
title: TaishanPi 3M 快速上手
sidebar_label: 快速上手
description: 在 JLCLab TaishanPi 3M 上运行 Armbian：通过 UEFI 固件从 microSD 卡启动，或装到 eMMC。
---

import {ArmbianBoardId, BranchKernel} from '@site/src/components/Generated';

# TaishanPi 3M 快速上手 {#getting-started-with-the-taishanpi-3m}

**适用于：** Armbian；原厂镜像见[安装厂商镜像](./install-system.md)

本页带你把一块新的 JLCLab TaishanPi 3M 用起来，装好 Armbian。有不认识的词，看[名词解释](../../glossary.md)。

| 你的电脑 | 选这种装法 |
|---|---|
| Windows（x64） | [Armbian 装到 eMMC](#armbian-on-the-emmc)，选**保留 UEFI 固件** |
| Linux 或 macOS | 同上，也可以[把 Armbian 放在 microSD 卡上](#armbian-on-a-microsd-card) |

想在板子上装 Windows？看[安装 Windows](../other-systems/windows.md)。

## 准备 {#what-you-need}

- 板子和天线，包装里都有。
- 5 V USB-C 电源。LCKFB 为这块板出了一款 5 V / 3 A 电源适配器
  （见[配件](../accessories.md#power-and-cooling)）。请接在标有 PWR 的 USB-C 口上。
- 一根能传数据的 USB-C 线，把标有 OTG+DP 的口接到电脑，用来写 eMMC；再准备一把金属镊子，新板子第一次进 [MaskROM 模式](./maskrom.md)要用。
- 一块屏幕和它的线（HDMI，或官方 MIPI DSI 屏），一个 USB 键盘。
- 第一种方式还需要 microSD 卡和读卡器。
- 可选：USB 转串口模块，用于[串口调试](../hardware/index.md#serial-console)（1500000 波特率，8N1）。

## 第一次上电 {#first-power-on}

板子出厂时 eMMC 里装着 Android 14。写任何东西之前先开一次机，确认板子、电源和屏幕都是好的。

1. 把天线按到标着 `ANT` 的天线座上（[位置](./interfaces/wifi-bluetooth.md#fit-the-antenna)）。
2. 屏幕接 HDMI。
3. 电源接标有 **PWR** 的 USB-C 口。板子没有电源键，插上就开机：电源指示灯亮，然后进入 Android。

灯不亮，或者反复重启，看[供电](./power-supply.md#signs-of-a-power-problem)。灯亮但没有画面，看[没有画面](../../troubleshooting.md#no-picture)。

## 板子从哪里启动 {#how-the-board-boots}

TaishanPi 3M 先从 eMMC（板上的存储芯片）启动，其次是 USB，从不直接从 microSD 卡启动。
卡上的系统只能由 eMMC 上的引导程序从卡里加载
（[Maskrom Studio 设计说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/design.md#armbian-or-the-firmware-onto-an-sd-card-or-usb-drive)）。

:::danger 不要擦除 eMMC 上的引导程序
擦掉 eMMC 并不会让板子转而从 microSD 卡启动。eMMC 上没有引导程序时板子根本无法启动，
只能用 [MaskROM 模式](./maskrom.md)恢复。
:::

运行 Armbian 有两种方式：

- [Armbian 放在 microSD 卡上](#armbian-on-a-microsd-card)，由 eMMC 上的社区 UEFI 固件启动。
  eMMC 上保留固件。
- [Armbian 装到 eMMC](#armbian-on-the-emmc)，用 Maskrom Studio 通过 USB 写入。

两种方式都会覆盖 eMMC 上 LCKFB 预装的系统。原厂镜像可以在
[资料下载中心](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/download-center.html)重新下载。

## 下载镜像 {#get-the-image}

用 Maskrom Studio 的话，应用会自己下载镜像，你只要选好内核。走 microSD 卡这条路，就在这里下载。

到 [armbian.com/lckfb-taishanpi-3m](https://www.armbian.com/lckfb-taishanpi-3m/) 下载这块板的
Armbian。Armbian 里它的板卡 ID 仍是 <ArmbianBoardId soc="rk3576" />。有两个内核分支
（[详情](../armbian/index.md)）：

- **vendor**：Rockchip 的内核，<BranchKernel slug="lckfb-taishanpi-3m" branch="vendor" />。MIPI 摄像头只在这个分支能用。
- **edge**：主线内核，<BranchKernel slug="lckfb-taishanpi-3m" branch="edge" />。接着 DSI 屏时，DisplayPort 可以跑到 2560 x 1440 60 Hz。

## Armbian 放在 microSD 卡上 {#armbian-on-a-microsd-card}

eMMC 上的 [edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) UEFI 固件通过启动菜单里的
**Armbian (U-Boot)** 项从卡上启动 Armbian，之后 Armbian 用它自己的 U-Boot、内核和设备树运行。
这条路径的测试情况见[固件的 Armbian 指南](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/armbian-boot.md)。

1. **把固件写进 eMMC。** 让板子进入 [MaskROM 模式](./maskrom.md)，
   用 Chrome 或 Edge 打开 [flash.gahingwoo.com](https://flash.gahingwoo.com/)，选 TaishanPi 3M，
   写入 "UEFI firmware, whole image"。这一步需要 Linux 或 macOS 电脑；用 Windows 电脑时，
   请改为[把 Armbian 装到 eMMC](#armbian-on-the-emmc)。详细步骤和其他工具见
   [UEFI 固件](../other-systems/uefi.md#install-the-firmware)。
2. **把 Armbian 写进卡里**，用 [balenaEtcher](https://etcher.balena.io/) 或其他任意镜像写入工具。
3. **上电前插好卡。** 卡座在背面，上层插 microSD 卡，下层是 SIM 卡。固件每次开机只检测一次 Armbian 的 U-Boot。
4. **启动 Armbian。** 开机倒计时里按 Esc 或 F2（触摸屏上用两指点按），进入 **Boot Manager**，
   选 **Armbian (U-Boot)**。板子会重启进入 Armbian。

这样只启动 Armbian 一次，下次开机又回到固件。想每次都启动 Armbian，在固件设置的
**Boot Settings** 里把 **Default System** 设为 Armbian (U-Boot)
（[开机时选择系统](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/choose-system.zh-CN.md)）。

:::warning 保护好固件
在这个 Armbian 里不要运行 `armbian-install`，也不要用 `armbian-config` 的引导程序更新。
它们可能把 Armbian 的 U-Boot 写到 eMMC 上，覆盖掉固件。
:::

接着官方 DSI 屏时，Armbian 第一次开机会启用屏幕的 overlay 并重启，这次重启会回到固件：
再选一次 Armbian (U-Boot) 即可。

## Armbian 装到 eMMC {#armbian-on-the-emmc}

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 是一款桌面应用（Windows、macOS、Linux），
在 MaskROM 模式下通过 USB 把 Armbian 镜像写进 eMMC，写入前会校验 Armbian 的 SHA-256 和签名。

在板子上跑过哪些：见 [Maskrom Studio 的测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。

1. 从[发布页](https://github.com/gahingwoo/maskrom-studio/releases)安装 Maskrom Studio
   （[安装说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
   Windows（x64）需要 0.4.1 或更新的版本，并使用瑞芯微自己的驱动：运行一次瑞芯微的 DriverAssistant
   （[步骤](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#windows)），用 Zadig 装过 WinUSB 驱动的要[先删除](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#删除-winusb-驱动)；Linux 的 `.deb` 和 `.rpm`
   包会自动装好 udev 规则。
2. 让板子进入 [MaskROM 模式](./maskrom.md)，OTG+DP 口接电脑。
3. 在应用里选 TaishanPi 3M 和 Armbian 任务，再选择 Armbian 的启动方式：
   - **Armbian 自己的 U-Boot 替换固件**：普通的 Armbian 安装，eMMC 上的内容全部被替换。需要 Linux 或 macOS。
   - **保留 UEFI 固件**：Armbian 装在 eMMC 上、由
     [UEFI 固件](../other-systems/uefi.md#armbian-with-the-uefi-firmware-kept)启动。

4. 确认清空 eMMC，开始写入。应用提示完成后拔掉线，接好屏幕、键盘和 PWR 口的电源，Armbian 就会启动；
   保留了固件的话，要先等固件的倒计时走完。

完整步骤：[Maskrom Studio 使用说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/use.md)。

## 首次开机 {#first-boot}

第一次启动时，设置向导会让你选 Wi-Fi、创建用户并设置密码。看到桌面或登录提示就装好了，没有的话看
[故障排除](../../troubleshooting.md#does-not-start)。接着官方 DSI 屏时，
它还会启用屏幕的 overlay 并重启一次（见[屏幕自动识别](../armbian/index.md#screen-detection)）。
设置向导、SSH 和网络见[首次启动和登录](../../system-usage/first-boot.md)。

## 用起来 {#use-the-hardware}

| | 在 Armbian 上 |
|---|---|
| Wi-Fi | 在设置向导或桌面设置里选网络；用命令行见[网络](../../system-usage/networking.md) |
| 蓝牙 | 在桌面设置里连接，或者用 `bluetoothctl` |
| DSI 屏 | 断电后再插。Armbian 会自己认出屏幕，见[屏幕自动识别](../armbian/index.md#screen-detection) |
| NPU | [使用 NPU](../app-development/npu.md) |
| 想装 Windows | [安装 Windows](../other-systems/windows.md) |

## 接下来 {#next}

- [TaishanPi 3M 上的 Armbian](../armbian/index.md)：各功能情况、屏幕、4G 模块。
- [系统使用](/system-usage)：armbian-config、网络、SSH、更新和内核。保留 UEFI 固件时，
  不要按其中的 `armbian-install` 步骤操作。
- [配件](../accessories.md)。
- [常见问题](../faq.md)。
