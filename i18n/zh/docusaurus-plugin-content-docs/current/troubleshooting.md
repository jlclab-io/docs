---
title: 故障排除
sidebar_label: 故障排除
description: JLCLab TaishanPi 1M、3M 和 4M 的已知问题和处理办法，从电脑找不到开发板到恢复出厂系统。
---

import {LatestRelease} from '@site/src/components/Generated';

# 故障排除 {#troubleshooting}

**适用于：** JLCLab TaishanPi 1M、3M 和 4M，系统见每一行

更多问题见各开发板的常见问题：[1M](./taishanpi-1m/faq.md)、[3M](./taishanpi-3m/faq.md)、[4M](./taishanpi-4m/faq.md)。
Maskrom Studio 应用里的提示，见[它自己的页面](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/troubleshooting.md)。

## 电脑找不到开发板 {#board-not-seen}

板子要先进入 MaskROM 或 Loader 模式，这时屏幕是黑的；正常运行系统的板子，电脑是找不到的。进入之后，电脑上会看到：

| 你的电脑 | 在哪里看 | 驱动 |
|---|---|---|
| Windows | 设备管理器里有 **Rockusb Device** | 要装瑞芯微的驱动，见下表。ARM 版 Windows 没有这个驱动，请换一台电脑 |
| Mac | “系统信息”的 **USB** 里，有厂商 ID 为 `0x2207` 的设备。macOS 问是否允许配件连接时，点**允许** | 不需要 |
| Linux | `lsusb` 输出里有一行带 `2207:` | 不需要，有的安装包要加 udev 规则 |
| 虚拟机（Parallels、VirtualBox、VMware） | 在虚拟机里，看法同上 | 要把 USB 设备交给虚拟机。写入过程中板子会作为新设备重新出现，要再交一次。更省事的办法是直接在电脑本机上用工具 |

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 完全没有设备，开发板屏幕有画面 | 开发板正常启动了系统 | 重新进入 MaskROM 模式：[1M](./taishanpi-1m/getting-started/maskrom.md)、[3M](./taishanpi-3m/getting-started/maskrom.md)、[4M](./taishanpi-4m/getting-started/maskrom.md) |
| 完全没有设备，也没有画面 | 接错了口、线只能充电，或者接在集线器上 | 用能传数据的线直接接电脑，并接对口：1M 是 USB-C 口，3M 是 `OTG+DP`（`PWR` 只供电），4M 是 `OTG` |
| Windows 显示未知设备 | 没有装瑞芯微的 USB 驱动 | 运行 DriverAssistant 里的 `DriverInstall.exe`（[1M](./taishanpi-1m/getting-started/install-system.md#install-the-driver)、[3M](./taishanpi-3m/getting-started/install-system.md#prepare-the-computer)、[4M](./taishanpi-4m/getting-started/install-system.md#install-the-rockchip-driver)），再重新连接开发板 |
| 用过 Zadig 之后，RKDevTool 或 Maskrom Studio 找不到开发板 | Zadig 把瑞芯微的驱动换成了 WinUSB | [删除 WinUSB，装瑞芯微的驱动](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#删除-winusb-驱动) |
| Linux 上只有 root 能看到 | 没有 udev 规则 | [添加规则](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md#linux) |

MaskROM 模式下的 USB ID：1M 是 `2207:350a`，3M 是 `2207:350e`，4M 是 `2207:350b`。

## 开发板没有反应，或启动不了 {#does-not-start}

按这个顺序检查：

1. 有灯亮吗？没有就是没供电，看下表第一行。
2. 显示器开着吗，输入源选对了吗，线插的是**输出**口吗？4M 要用 TX0 或 TX1。
3. 拔掉电源，取出 microSD 卡和 U 盘。先接屏幕，再接电源，等两分钟。
4. 还是黑的？让板子进入 MaskROM 模式（[1M](./taishanpi-1m/getting-started/maskrom.md)、[3M](./taishanpi-3m/getting-started/maskrom.md)、[4M](./taishanpi-4m/getting-started/maskrom.md#maskrom-mode)）。
   [电脑能找到它](#board-not-seen)，就说明板子没坏，重新写入系统即可。

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 所有灯都不亮 | 没有供电 | 换电源、线和插座再试。3M 要接 `PWR` 口；4M 要接 12 V 电源插头，不能用 USB-C 供电 |
| 写入失败后启动不了 | eMMC 只写了一部分 | 在 MaskROM 模式下重新写入。MaskROM 在芯片里，总能进入 |
| 3M 擦除 eMMC 后启动不了，插着 microSD 卡也不行 | 3M 从不从卡启动 | 往 eMMC 写入系统或 UEFI 固件（见[板子从哪里启动](./taishanpi-3m/getting-started/quick-start.md#how-the-board-boots)） |
| 1M 和 4M 不认 microSD 卡 | 先从 eMMC 启动 | 把系统写到 eMMC；4M 也可以[先擦除 eMMC](./taishanpi-4m/getting-started/boot-from-microsd.md#boot-order) |
| 第一次启动 Armbian 时自己重启了一次 | 它认出了 DSI 屏 | 正常，等它启动完 |
| 开发板随机重启 | 常见原因是电源 | 拔掉其他外设，换一个电压稳定的电源：1M 和 3M 用 5 V / 3 A，4M 用 12 V / 3 A |

## 没有画面 {#no-picture}

| 现象 | 原因 | 怎么办 |
|---|---|---|
| MaskROM 或 Loader 模式下黑屏 | 正常 | 看电脑上的工具 |
| 4M 的 HDMI 没有画面 | 线插到了 HDMI 输入口 | 改插 TX0 或 TX1（[照片](./taishanpi-4m/getting-started/interfaces/hdmi-out.md)） |
| 3M 用 UEFI 固件并接了 DSI 屏，HDMI 没有画面 | 接了 DSI 屏时，固件显示在 DSI 屏上 | 看 DSI 屏，或者断电后拔掉它的排线 |
| DSI 屏有背光，没有画面 | 排线松了 | 断电，把排线两端重新插好 |
| 原厂镜像下 DSI 屏不亮 | 镜像或 overlay 对应的是别的硬件 | 选对屏幕：[3M](./taishanpi-3m/getting-started/interfaces/mipi-dsi.md)、[4M](./taishanpi-4m/other-systems/index.md#image-variants) |
| 4M 用原厂镜像，几个输出里有一个不亮 | 每条显示通路只能给一个输出用 | 见[显示通路](./taishanpi-4m/low-level-dev/display-config.md#display-paths) |
| 3M 用 0.6.3 之前的 UEFI 固件，黑屏，只有一个小键盘图标 | 固件启动的时候插了 HDMI | 按 RESET，线不要拔。然后[更新固件](./taishanpi-3m/other-systems/uefi.md#updates) |
| 3M 改了固件的显示设置之后没有画面 | 显示器不支持这个设置 | 启动倒计时里按 F9，会重置全部 UEFI 设置 |

## 网络、Wi-Fi 和蓝牙 {#network}

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 1M 没有网口 | 网口在扩展板上 | 见[接口](./taishanpi-1m/index.md#interfaces) |
| 1M 和 3M 的 Wi-Fi、蓝牙信号弱或没有 | 没有装天线 | 装上天线：[1M](./taishanpi-1m/getting-started/interfaces/wifi-bluetooth.md)、[3M](./taishanpi-3m/getting-started/interfaces/wifi-bluetooth.md#fit-the-antenna) |
| 3M 用原厂镜像，没有 Wi-Fi | 镜像对应的是别的硬件 | 用名字里带 `ap6256` 的镜像（[列表](./taishanpi-3m/getting-started/interfaces/wifi-bluetooth.md#choose-an-image)） |
| 4M 没有 Wi-Fi 和蓝牙 | 板上本来就没有 | 装一张 [Wi-Fi 卡](./taishanpi-4m/getting-started/interfaces/wifi-bluetooth.md) |

## UEFI 固件没有列出系统 {#no-list}

适用于装了 [UEFI 固件](./taishanpi-3m/other-systems/uefi.md#default-system-and-the-boot-list)的 TaishanPi 3M。

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 装了两个系统，却没有列表 | 板上插着带 Windows 安装程序的卡或 U 盘 | 拔掉它。0.6.3 及以后的固件，插着安装程序也会显示列表 |
| | Windows 设置还没有完成 | 先完成设置 |
| | 列表被关掉了 | 固件设置，**启动设置**，**开机方式**选“快速启动” |
| | 固件早于 0.6.0 | 用 [Keep the partitions](./taishanpi-3m/other-systems/uefi.md#updates) 更新 |
| 没有 **Armbian (U-Boot)** | 上电时没有找到 Armbian | 先插好卡，再上电 |

## Windows on Arm {#windows}

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 第一次设置停在白屏 | 驱动包 0.8.1 的问题，0.8.2 已修复 | 用 0.8.2 或更新的驱动包重新[安装 Windows](./taishanpi-3m/other-systems/windows.md)。应用会用最新的驱动包，现在是 <LatestRelease repo="woa-rockchip" /> |
| 安装程序拒绝 ISO | ISO 是普通电脑用的（x64），或者对这颗芯片太新 | 用 **ARM64** 版 Windows 11 23H2（22631），三块板都能用。3M 跑不了 24H2 及以后，1M 最高到 25H2。[每块板能用哪些](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/troubleshooting.md#用哪个-windows-映像) |
| eMMC 空间不够 | ISO 里有很多个版本 | 用只含一个版本的映像 |
| 3M 第一次进桌面，没有 Charsiu Desktop | 还在安装 | 等一两分钟 |
| 3M 在 Windows 里按 `REC` 键就关机 | 这个键在 Windows 里是电源键 | 正常。按下后做什么，可以在 Windows 的电源选项里改 |
| 桌面显示“测试模式” | 驱动是测试签名的 | 正常。不要关闭测试签名，否则驱动不再加载 |
| 第一次启动没有 Wi-Fi 或蓝牙 | 固件文件还没有装上 | 插上网线，登录，等几分钟，再重启。更多见[网络、Wi-Fi 和蓝牙](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/troubleshooting.md#windows-的网络wi-fi-和蓝牙) |
| 4M 插着 NVMe 硬盘时，Windows 启动卡死 | 微软的 NVMe 驱动在这块板上不能用 | 拔掉硬盘（[说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/troubleshooting.md#nvme)） |
| 1M 反复重启 | 温度太高 | 装散热片，并在固件设置里把 **CPU Clock** 设为 1416 MHz |
| 1M 的 USB-A 口上键盘或鼠标没有反应 | Windows 下这个口只支持高速设备 | 通过 USB 2.0 集线器连接 |
| 4M 上键盘或鼠标没有反应 | 23H2 下只有一个口能用 | 插到下面那个蓝色 USB 口（[状态表](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi4m-windows.zh-CN.md)） |

## 恢复出厂系统 {#factory-system}

会清除 eMMC 上的全部内容，包括 UEFI 固件。

1. 下载原厂镜像：[1M](./taishanpi-1m/downloads.md)、[3M](./taishanpi-3m/downloads.md)、[4M](./taishanpi-4m/downloads.md)。
2. 让开发板进入 MaskROM 模式。不管 eMMC 上是什么都能进入；Loader 模式需要原厂引导程序还能工作。
3. 写入镜像。Windows 电脑用 RKDevTool：[1M](./taishanpi-1m/getting-started/install-system.md#write-the-image)、[3M](./taishanpi-3m/getting-started/install-system.md#full-image)、[4M](./taishanpi-4m/getting-started/install-system.md#flash-a-complete-image)。
   Linux 或 macOS 电脑用 Maskrom Studio 0.5.1 或更新的版本：选好板子，再选[**刷入 update.img**](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/factory.md)，1M 和 4M 要先切换到**高级**模式。原厂的成品镜像和自己编译的都可以。哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。
4. 断电，接好屏幕和平时用的电源，再上电，就会启动原厂系统。

## 保存日志 {#save-a-log}

| 来自 | 方法 |
|---|---|
| Maskrom Studio | 任务失败的页面上点**保存完整日志** |
| 开发板上的 Windows | 桌面的 **RK3576 工具**（1M 上是 RK3566 工具）文件夹，**收集诊断信息** |
| UEFI 固件，3M 和 4M | 板上插一个 FAT 格式的 U 盘，按 Ctrl+Alt+F11，会写入 `uefi-debug` 文件夹 |
| 任何系统，从上电开始 | 串口，1500000 波特率，8N1：[1M](./taishanpi-1m/getting-started/interfaces/debug-uart.md)、[3M](./taishanpi-3m/getting-started/interfaces/debug-serial.md)、[4M](./taishanpi-4m/getting-started/interfaces/serial-console.md) |
| Linux | `sudo dmesg > dmesg.txt` |

发出日志之前先看一遍，里面可能有网络名和地址。
到哪里提问：[帮助与联系](./contact.md)。有不认识的词，看[名词解释](./glossary.md)。
