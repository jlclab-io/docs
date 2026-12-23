---
title: TaishanPi 4M 的 UEFI 固件和 Windows
sidebar_label: UEFI 固件、Windows
description: 在 JLCLab TaishanPi 4M 上安装社区 UEFI 固件和 Windows 11 on Arm、还缺什么，以及怎么换回原厂系统。
---

# TaishanPi 4M 的 UEFI 固件和 Windows {#uefi-firmware-and-windows-on-the-taishanpi-4m}

**适用于：** [gahingwoo/edk2-rk3588](https://github.com/gahingwoo/edk2-rk3588) 的社区 UEFI 固件，以及由它启动的 Windows 11 on Arm

:::note 还在开发
JLCLab TaishanPi 4M 上的 Windows 还在开发，尤其是 GPU 和 NPU 驱动。日常使用请选[原厂镜像](./index.md)或
[Armbian](../armbian/index.md)。
:::

UEFI 固件让板子像电脑一样有设置界面和启动菜单。装 Windows 必须有它，Armbian 和原厂镜像不需要。
各个版本、文件和测试情况见[发布页](https://github.com/gahingwoo/edk2-rk3588/releases)，预发布版也在里面。

## 准备 {#what-you-need}

- 一台 Linux 或 macOS 电脑（[为什么](../../boards.md#which-computer)）。
- 12 V 电源、HDMI 显示器和 USB 键盘。键盘插在**下面那个蓝色** USB 口：Windows 11 23H2 下，插在别的口没有反应。
- 一根能传数据的 USB-C 线，接标有 OTG 的接口。
- 装 Windows 还需要 **ARM64** 版的 Windows 11 23H2 映像，许可证自备
  （[去哪里找](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/windows-image.md)）。
- 板子上别的东西都拔掉：microSD 卡、U 盘、NVMe 固态硬盘。用目前的驱动，插着 NVMe 硬盘时 Windows 启动会卡死
  （[说明](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/troubleshooting.md#nvme)）。

## 安装固件 {#install-the-firmware}

:::warning
eMMC 会被清空，原厂系统也会被删掉。
:::

1. 安装 [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases)
   （[方法](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
2. 选 TaishanPi 4M，再选 **UEFI 固件，完整映像**。
3. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)，应用里的状态行会变绿。
4. 确认并开始，等应用提示完成。
5. 板子会自己重启。显示器上会出现固件自己的画面。eMMC 上还没有系统，所以会停在这里。

## 安装 Windows {#install-windows}

1. 再次让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)。
2. 在 Maskrom Studio 里选 TaishanPi 4M、**安装 Windows**，再选你的映像，其余用推荐设置就行。
3. 确认清空 eMMC，开始写入。固件会保留。
4. 应用提示之后，就让板子自己跑。它会重启并安装 Windows，要 20 到 40 分钟，中途不要断电。

看到 Windows 桌面就装好了，角上显示“测试模式”是正常的。没有的话，看[故障排除里的 Windows 部分](../../troubleshooting.md#windows)。

用 0.8.1 的驱动包，第一次设置时可能停在白屏，[处理办法在这里](../../troubleshooting.md#windows)。

哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。
万一失败，MaskROM 模式照样能进，可以[换回原厂镜像](#back-to-a-vendor-image)。

## Windows 下能用什么 {#what-works-under-windows}

以太网、HDMI、声音、M.2 E-KEY 插槽上的 RTL8852BE Wi-Fi 网卡，还有 10.1 寸触摸屏，都在板子上跑过。
完整列表和已发布的驱动包里还缺什么，见[状态表](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/boards/tspi4m-windows.zh-CN.md)。

## 用固件启动 Armbian {#start-armbian-from-the-firmware}

旁边装了 Armbian 时，**Boot Manager** 里会有一项 **Armbian (U-Boot)**，选它就启动一次 Armbian，下次开机又回到固件。
在这个 Armbian 里不要运行 `armbian-install`，它可能会覆盖固件。

## 换回原厂镜像 {#back-to-a-vendor-image}

进入 MaskROM 模式，用 Windows 电脑写入，见[恢复出厂系统](../../troubleshooting.md#factory-system)。
