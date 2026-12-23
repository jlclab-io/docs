---
title: TaishanPi 1M 快速上手
sidebar_label: 快速上手
description: JLCLab TaishanPi 1M 要另外买什么、第一次上电看什么，以及把 Armbian 装到 microSD 卡或 eMMC。
---

import {ArmbianBoardId, ArmbianKernels} from '@site/src/components/Generated';

# TaishanPi 1M 快速上手 {#getting-started-with-the-taishanpi-1m}

**适用于：** Armbian；原厂镜像见[安装系统](./install-system.md)

本页带你把一块新的 JLCLab TaishanPi 1M 用起来，装好 Armbian。有不认识的词，看[名词解释](../../glossary.md)。

## 先看你的板子是哪个版本 {#which-variant}

看订单上的型号，末尾先是内存，再是 eMMC。`RK3566-2G-16G` 就是 2 GB 内存、16 GB eMMC。

| 你的板子 | Armbian 装在哪里 | 需要的电脑 |
|---|---|---|
| 没有 eMMC（“1+0”） | [microSD 卡](#write-the-image-to-a-microsd-card) | 都可以 |
| 有 eMMC（“2+16”等） | [eMMC](#armbian-on-the-emmc) | Linux 或 macOS |
| `0G-0G` | 装不了：内存和 eMMC 都没有，这样是启动不了的 | |

eMMC 里有系统时，板子直接从 eMMC 启动，不会理会卡。

## 准备 {#what-you-need}

- 板子。LCKFB 没有公布包装清单：TODO(source needed)。
- 5 V、3 A 的 USB-C 电源（[供电](./interfaces/power.md)）。
- 带 HDMI 输入的屏幕，以及 **micro** HDMI 的线或转接头。
- USB 键盘。还要接鼠标的话，再准备一个 USB 集线器，板上只有一个 USB-A 口。
- Wi-Fi 和蓝牙的天线。不装天线搜不到网络，而这块板没有网口。
- 没有 eMMC 的版本：microSD 卡和读卡器。
- 有 eMMC 的版本：能传数据的 USB-C 线，还有一把镊子。
- 可选：USB 转串口模块，用于[串口调试](./interfaces/debug-uart.md)（1500000 波特率，8N1）。

商品编号见[购买](../where-to-buy.md)。

## 第一次上电 {#first-power-on}

有 eMMC 的板子，写任何东西之前先开一次机，确认板子、电源和屏幕都是好的。

1. 把板子从盒子里拿出来。盒子是铁的，千万不要在盒子里上电。
2. 把天线对准天线座按上去，位置是[板图](../hardware/index.md#front-and-rear-views)上的 2 号。
3. 屏幕接 micro HDMI。动作轻一点，这个口很容易被扯掉。
4. 电源接 USB-C 口，电源指示灯会亮。

eMMC 里有原厂系统时，USB 口旁边的灯接着会变着颜色闪，屏幕上出现立创开发板的 logo。
灯完全不亮，就换一个电源和一根线再试。灯亮但没有画面，也可能是因为原厂的 Buildroot 镜像里只有名字带
`hdmi` 的那个支持 HDMI（见 [HDMI](./interfaces/hdmi.md)），可以直接往下装系统。

没有 eMMC 的板子，插上装好系统的卡之前，屏幕一直是黑的。

## 下载镜像 {#get-the-image}

1. 打开 [armbian.com/lckfb-taishanpi](https://www.armbian.com/lckfb-taishanpi/)。
2. 要桌面就选 GNOME 或 KDE Plasma，只要命令行就选 minimal。
3. 选内核（<ArmbianKernels slug="lckfb-taishanpi" />）。各内核能用什么，见[这张表](../armbian/index.md#test-status)。拿不准就用页面推荐的那个。

文件名里有 <ArmbianBoardId soc="rk3566" />，以 `.img.xz` 结尾。

## 把镜像写进 microSD 卡 {#write-the-image-to-a-microsd-card}

适用于没有 eMMC 的板子。

1. 安装 [balenaEtcher](https://etcher.balena.io/)，用其他镜像写入工具也行。
2. 选中下载的文件，不用解压。
3. 选中 microSD 卡，开始写入。卡上原来的东西会全部清除。
4. Etcher 提示完成后把卡取出来。Windows 如果问要不要格式化，选否。
5. 板子断电，把卡插进背面的卡槽，金属触点朝向电路板，按到咔哒一声（[照片](./interfaces/microsd.md)）。

接着看[首次开机](#first-boot)。

## 把 Armbian 装到 eMMC {#armbian-on-the-emmc}

适用于有 eMMC 的板子，需要 Linux 或 macOS 电脑，目前还不能用 Windows 电脑来做（[需要什么电脑](../../boards.md#which-computer)）。
eMMC 会被清空，原厂系统以后可以[再写回去](../../troubleshooting.md#factory-system)。

1. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   （[安装方法](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
2. 依次选 TaishanPi 1M、**安装 Linux（Armbian）** 和镜像，应用会自己下载并校验。
3. 让板子进入 [MaskROM 模式](./maskrom.md#maskrom-mode)，应用里的状态行会变绿。
4. 确认清空 eMMC，开始写入。
5. 应用提示完成后，拔掉板子上的线，接好屏幕和键盘，最后接电源。

2026 年 12 月时，这一步还没有在 TaishanPi 1M 上测过，动手前先看一眼[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。
万一失败，MaskROM 模式照样能进，写回[原厂镜像](./install-system.md)就行。

## 首次开机 {#first-boot}

1. 接好屏幕和键盘，最后接电源。
2. 等一会儿。第一次启动可能要两分钟甚至更久；接了 DSI 屏时，板子可能会自己重启一次。
3. 设置向导会让你选 Wi-Fi、创建用户并设置密码（见[首次启动和登录](../../system-usage/first-boot.md)）。

看到桌面或登录提示就装好了。没有的话，看[故障排除](../../troubleshooting.md#does-not-start)。

## 用起来 {#use-the-hardware}

| | 在 Armbian 上 |
|---|---|
| Wi-Fi | 先装天线。在设置向导或桌面设置里选网络；用命令行见[网络](../../system-usage/networking.md)。只支持 2.4 GHz |
| 蓝牙 | 在桌面设置里连接，或者用 `bluetoothctl` |
| 3.1 寸屏 | [用哪个内核、怎么接](../armbian/index.md#screens) |
| 10.1 寸屏 | Armbian 没有给这块板做 overlay，请用[原厂 Android 镜像](./interfaces/mipi-dsi.md#android) |
| NPU | [使用 NPU](../app-development/npu.md) |
| 想装 Windows | [UEFI 固件和 Windows](../other-systems/uefi.md) |

## 接下来 {#next}

- [TaishanPi 1M 上的 Armbian](../armbian/index.md)。
- [系统使用](/system-usage)：armbian-config、网络、SSH、更新和内核。
- [硬件资料](../hardware/index.md)：40-pin 排针。
- [常见问题](../faq.md)。

## LCKFB wiki 的学习路线 {#learning-path-from-the-lckfb-wiki}

LCKFB 自己的快速入门（[wiki](https://wiki.lckfb.com/zh-hans/tspi-rk3566/quick-start/)）是一个项目：
[Linux 小手机项目](../app-development/projects/linux-phone/index.md)，围绕这块板做一台小手机。
它基于官方 SDK，内容包括编译环境搭建、SDK 编译、Linux 常用命令、设备树、eDP 和 MIPI 屏幕、
触摸驱动，以及手机整机。
