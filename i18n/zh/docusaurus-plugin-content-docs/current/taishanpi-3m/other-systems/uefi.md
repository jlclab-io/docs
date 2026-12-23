---
title: TaishanPi 3M 的 UEFI 固件和 Windows
sidebar_label: UEFI 固件、Windows
description: "JLCLab TaishanPi 3M 的 edk2-rk3576 UEFI 固件：它是什么、怎么安装、如何从它启动 Armbian，以及 Windows on Arm。"
---

import {FirmwareBoardNotes, FirmwareBoardStatus, FirmwareFeatures, FirmwareSettings, LatestRelease, ReleaseAssets, WindowsStatus} from '@site/src/components/Generated';

# TaishanPi 3M 的 UEFI 固件 {#uefi-firmware-on-the-taishanpi-3m}

**适用于：** edk2-rk3576 UEFI 固件，以及由它启动的 Armbian 和 Windows on Arm

[edk2-rk3576](https://github.com/gahingwoo/edk2-rk3576) 是面向 RK3576 板子的社区 UEFI 固件
（EDK2 / TianoCore），支持 JLCLab TaishanPi 3M。装上之后，板子像 PC 一样启动系统：
Linux 走 GRUB 或内核的 EFI stub，也能启动 Windows 11 on Arm。

```
BootROM -> U-Boot SPL -> TF-A BL31 -> EDK2 (BL33) -> OS
```

运行 Armbian 并不需要它，Armbian 自己的镜像用 Armbian 的 U-Boot 启动（见[快速上手](../getting-started/quick-start.md)）。
需要 UEFI 启动、多系统启动菜单或 Windows 时才用得上这个固件。

直接去：[安装固件](#install-the-firmware) · [安装 Windows](#windows-on-arm) · [保留固件安装 Armbian](#armbian-with-the-uefi-firmware-kept)

## 发布文件 {#releases}

最新版本中这块板的镜像：

<ReleaseAssets repo="edk2-rk3576" prefix="TaishanPi3M" />

`emmc` 镜像带分区表，写入 eMMC，装 Windows 需要它。`sdcard` 镜像写入 microSD 卡，同时要把 `spl`
文件写到 eMMC（第 64 扇区）。`.sfdisk` 文件单独包含 eMMC 分区表，`.png` 标出 MaskROM 焊盘的位置。
固件会报告自己的版本为 `rk3576-TaishanPi3M-<版本号>`。

标记为 [`ci`](https://github.com/gahingwoo/edk2-rk3576/releases/tag/ci) 的预发布版是 `main`
分支的最新构建，没有整体在板子上跑过。

## 固件对这块板的支持 {#what-the-firmware-supports-on-this-board}

最新镜像为 TaishanPi 3M 包含的功能，以及各可选功能的默认状态：

<FirmwareFeatures />

项目板子页面里 TaishanPi 3M 在固件、Windows 和 Linux 下的情况：

<FirmwareBoardStatus />

同一页面的板子说明：

<FirmwareBoardNotes />

## 设置选项 {#setup-options}

最新版本固件设置菜单中的全部选项及默认值。展开菜单查看其中的选项。

<FirmwareSettings />

## 安装固件 {#install-the-firmware}

:::warning
写入完整镜像会替换分区表和 eMMC 上的全部内容，包括 LCKFB 预装的系统和已安装的 Armbian。
:::

先让板子进入 [MaskROM 模式](../getting-started/maskrom.md)：断电，短接 `RK3576`
丝印正下方的两个 `MSK` 焊盘，把标有 OTG+DP 的 USB-C 口接到电脑，再上电。

请用 Linux 或 macOS 电脑，不需要驱动。Windows 电脑暂时不能单独写固件。用 Maskrom Studio 0.4.1 或更新的版本，
Windows（x64）可以写入两种带固件的完整系统：Windows 11，以及[保留固件的 Armbian](#armbian-with-the-uefi-firmware-kept)。
它们需要瑞芯微自己的驱动，用 DriverAssistant 安装（[步骤](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#windows)）。
如果驱动被换成了 WinUSB（例如用过 Zadig），请先[删除它](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#删除-winusb-驱动)。

然后用下面任一工具写入固件。

### 浏览器：flash.gahingwoo.com {#in-the-browser-flashgahingwoocom}

[flash.gahingwoo.com](https://flash.gahingwoo.com/) 在 Chrome 或 Edge 里通过 WebUSB 写入固件，
无需安装任何软件（[源码](https://github.com/gahingwoo/edk2-webflash)）。

1. **选择板子：** JLCLab (LCKFB) TaishanPi 3M。
2. **选择写入内容：** 新板选 "UEFI firmware, whole image"；已经装有固件、只想更新的选
   "UEFI firmware, keep the partitions"。镜像默认取自最新版本。
3. **确认：** 点 **Connect and write**，选择 Rockchip 设备。发送 loader 后板子会以新的 USB
   设备重新出现，点 **Choose the board** 再选一次。镜像写完后板子自动复位。

### 桌面应用：Maskrom Studio {#desktop-app-maskrom-studio}

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 支持 Windows、macOS 和 Linux
（[安装说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)），
最新版本：<LatestRelease repo="maskrom-studio" />。它提供同样的两种固件写入方式，另有
"Upgrade, keeping Windows"：先备份 UEFI 设置，升级后再写回。在板子上跑过哪些见
[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。参见
[使用说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/use.md)。

### 更新固件 {#updates}

"Keep the partitions" 只写第 64 到 43647 扇区，之后保存 UEFI 设置的区域不动，
所以 Windows、Linux 和你的设置都会保留。不要手动写整个 `p1` 分区，那样会把所有 UEFI 设置和启动项清空。
用 `rkdeveloptool` 和 `dd` 的命令行步骤见
[烧录说明](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/flash.zh-CN.md)。

## 从固件进入 MaskROM {#enter-maskrom-from-the-firmware}

板子运行这个固件时，在开机倒计时里按 **F4** 就会重启进入 MaskROM，以后再写入就不用短接焊盘了。

倒计时里的其他按键：**Esc** 或 **F2** 进入设置（DSI 触摸屏上两指点按），**F9** 重置全部 UEFI 设置。

## 从固件启动 Armbian {#boot-armbian-from-the-firmware}

### Armbian (U-Boot)，单次启动 {#armbian-u-boot-once}

启动管理器里有一项 **Armbian (U-Boot)**。选中后板子重启进入 Armbian 自己的 U-Boot，
再由它用 Armbian 的内核和设备树启动 Armbian。这一次启动不经过 UEFI 固件，下次重启又回到固件。

1. 上电，在倒计时里按 Esc 或 F2。
2. 打开 **Boot Manager**，选择 **Armbian (U-Boot)**。屏幕显示 "Request written. Restarting"，
   随后板子重启进入 Armbian。

条件（摘自[使用说明](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/armbian-boot.zh-CN.md)）：

- eMMC 上是 0.5.0 或更新的固件。
- 为 TaishanPi 3M 构建、使用 Armbian 主线 U-Boot 的 Armbian 镜像（vendor 或 edge 均可）。
  使用 Rockchip 厂商 U-Boot 的镜像不支持。
- Armbian 可以放在 microSD 卡上、eMMC 的一个分区里，或插在 USB-A 口的 U 盘上。
  哪些在板子上试过，见用户指南。
- 只有开机时固件找到了 Armbian 的 U-Boot，这一项才会出现；开机后才插入的卡要到下次开机才能识别。

:::danger 保护好固件
用这种方式启动的 Armbian 里，不要运行 `armbian-install`，也不要用 `armbian-config` 的引导程序更新。
它们可能把 Armbian 的 U-Boot 写到 eMMC 上覆盖固件，之后只能通过 MaskROM 恢复。
:::

### 默认系统和启动列表 {#default-system-and-the-boot-list}

有两个及以上系统时，0.6.0 及之后的固件开机会列出它们并停留几秒。0.6.1 新增了 **Boot Settings**，
位于设置首页第一项：

- **Boot Style：** Quick start（显示列表）或 Normal boot（不显示列表）。
- **Default System：** 不按键时启动的系统。只要 Armbian (U-Boot) 在列表里，也可以设为默认。
- **OS Selection Timeout：** 1 到 30 秒。

按 F10 保存。详见
[开机时选择系统](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/choose-system.zh-CN.md)。

### 通过 GRUB {#through-grub}

Armbian edge 也曾通过 GRUB 在这个固件上运行，当时是手动装进 eMMC 的一个分区里的，
Armbian 的镜像不会自动这样安装。这种方式使用固件的设备树，Armbian 的 overlay 不生效。
项目的 [Linux 说明](https://github.com/gahingwoo/edk2-rk3576/blob/main/docs/linux.zh-CN.md)
列出了这种方式的限制；固件设备树里 GPU 是关闭的。

## 保留 UEFI 固件安装 Armbian {#armbian-with-the-uefi-firmware-kept}

[Maskrom Studio](https://github.com/gahingwoo/maskrom-studio) 0.2.4 及之后的版本可以把 Armbian
写进 eMMC 并保留固件：在 **How Armbian starts** 里选 **Keep the UEFI firmware**。

- 固件留在 eMMC 开头。Armbian 的根分区占满剩余空间，它的 U-Boot 放进固件在 32 MiB 处预留的位置。
  Windows 和其他分区会被删除。
- Armbian 被设为默认系统，固件倒计时结束后自动启动它。倒计时里按 Esc 仍能进入设置、
  启动菜单，按 F4 仍能进 MaskROM。
- 写入前应用会检查固件能否这样启动 Armbian，不能的话什么都不写。

详见 [Maskrom Studio 使用说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#armbian-alone-the-uefi-firmware-kept)
及其[更新日志](https://github.com/gahingwoo/maskrom-studio/blob/main/CHANGELOG.md)。

## 同一块 eMMC 上装 Windows 和 Armbian {#windows-and-armbian-on-one-emmc}

在 Maskrom Studio 的高级模式里安装 Windows 时，可以同时把 Armbian 装进 eMMC：勾选
**Also install Armbian on the eMMC**，选择 Armbian 镜像和 Armbian 占用的空间（默认 24 GB，
其余给 Windows，至少 32 GB）。固件和设置都会保留，Armbian 通过 **Armbian (U-Boot)** 启动。
安装时会询问默认启动哪个系统。

不要再在板子上插一张写了同一个 Armbian 镜像的 microSD 卡：两者的文件系统 UUID 相同。详见：
[Windows and Armbian on one eMMC](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/use.md#windows-and-armbian-on-one-emmc)。

## Windows on Arm {#windows-on-arm}

用 Windows（x64）、Linux 或 macOS 电脑都可以装，不需要 U 盘：

1. 准备 **ARM64** 版的 Windows 11 **23H2** 映像（[去哪里找](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/windows-image.md)），许可证自备。
2. 拔掉板子上的 microSD 卡和 U 盘，接好屏幕和 USB 键盘。
3. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.4.1 或更新的版本。
   用 Windows 电脑的话，先装瑞芯微的驱动（[方法](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#windows)）。
4. 选 TaishanPi 3M、**安装 Windows**，再选你的映像，其余用推荐设置就行。UEFI 固件会一起写进去。
5. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md)，应用里的状态行会变绿。
6. 确认清空 eMMC，开始写入。
7. 应用提示之后，就让板子自己跑。它会重启并安装 Windows，要 20 到 40 分钟，中途不要断电。

看到 Windows 桌面，角上写着“测试模式”，就装好了。没有的话，看[故障排除里的 Windows 部分](../../troubleshooting.md#windows)。
哪些在板子上跑过、用的什么电脑，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。

另外要知道：

- **最高只能运行 Windows 11 23H2。** 24H2 及之后的版本需要 ARMv8.1 原子指令，RK3576 的
  ARMv8.0 核心不支持。
- **驱动是测试签名的**，所以 Windows 运行在测试模式下，桌面上会显示 "Test Mode"。
- **28 GB 以上任何容量的 eMMC 都能安装**，需要 edk2-rk3576 0.6.2、woa-rockchip 0.6.3 和
  Maskrom Studio 0.2.6 或更新版本；更早的版本会拒绝部分容量。
- 驱动和安装器：[woa-rockchip](https://github.com/gahingwoo/woa-rockchip)，最新版本
  <LatestRelease repo="woa-rockchip" />。
- GPU 和显示驱动：[wddm-mali](https://github.com/gahingwoo/wddm-mali)。
- NPU 驱动：[woa-rockchip-npu](https://github.com/gahingwoo/woa-rockchip-npu)。
- 不用这个应用、改用 U 盘安装：[woa-rockchip 安装说明](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/INSTALL.zh-CN.md)。

### Windows 下能用什么 {#what-works-under-windows}

woa-rockchip 状态表里 TaishanPi 3M 这一列：

<WindowsStatus />

## 救砖 {#recovery}

MaskROM 在 SoC 的 ROM 里，板子总能重新烧录。板子能启动但设置有问题时，在设置首页用
**Reset All Settings**，或在倒计时里按 F9。

固件的问题请到 [edk2-rk3576 issue 区](https://github.com/gahingwoo/edk2-rk3576/issues)反馈。
