---
title: 在 RK3588 上运行 Windows 11（泰山派 4M）
sidebar_label: Windows 11
description: "Windows 11 on RK3588 (TaishanPi 4M)：在瑞芯微 RK3588 开发板 JLCLab TaishanPi 4M（泰山派 4M）上运行 Windows 11，Mali-G610 显卡等哪些能用、该选哪个版本、怎么安装、怎么更新驱动。"
---

import {InterfaceLocator} from '@site/src/components/BoardCallouts';
import {LatestRelease, ReleaseDoc, WindowsStatus} from '@site/src/components/Generated';

# 在 RK3588 上运行 Windows 11（泰山派 4M） {#windows-11-on-rk3588-taishanpi-4m}

**适用于：** 装在 JLCLab TaishanPi 4M eMMC 上的 ARM64 版 Windows 11

JLCLab TaishanPi 4M 用的是瑞芯微 RK3588，可以运行 ARM64 版 Windows 11。社区驱动支持它的 Mali-G610 显卡、两个 HDMI 输出、
DSI 触摸屏、网口、声音等。电脑上的应用通过 USB 把 Windows 写进板子，之后板子自己完成安装。

## 哪些能用，哪些不能 {#what-works}

woa-rockchip 状态表里 TaishanPi 4M 这一列。“能用”表示在这块板上实际看到能用：

<WindowsStatus board="4m" />

### 程序和游戏 {#programs}

这些能运行：

- 需要 Direct3D 10，或者 Direct3D 11 功能级别 10_1 及以下的程序。
- 需要 OpenGL 3.1 及以下的程序，以及 Edge 和 Chrome 里的 WebGL。
- Edge 和 Chrome 里的视频，由芯片解码：H.264、HEVC、VP9 和 AV1。
- 普通电脑的程序（x64 和 x86）。Windows 会转译，速度会慢一些。

这些不能运行：

- 需要 Direct3D 11 功能级别 11_0 及以上、Direct3D 12，或者 OpenGL 3.2 及以上的程序。现在的大多数游戏都属于这一类。
- 需要 Vulkan 的程序。Vulkan 默认关闭，只用于测试。

更多说明：[3D，以及哪些程序能跑](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/3d.zh-CN.md)。

### NPU {#npu}

- [charsiu](https://github.com/gahingwoo/charsiu) 可以用 NPU 运行语言模型。NPU 为 1 GHz 时，Qwen3 0.6B（Q4）每秒回答 20.1 个 token。
- 在 Windows 11 24H2 及以后，任务管理器会显示 NPU 的占用。
- 其他 AI 程序不使用 NPU，Copilot 也不使用。
- 在 Windows 11 24H2 及以后，同一时间只有一个程序能用 NPU，第二个 `charsiu` 会等待。

怎么和模型对话：[NPU 和 AI 程序](https://github.com/gahingwoo/woa-rockchip/blob/main/docs/npu.zh-CN.md)。

## 选哪个 Windows 11 版本 {#versions}

RK3588 可以运行 Windows 11 24H2 及以后的版本。ISO 必须是 **ARM64** 版，普通电脑用的 ISO（x64）不行。

| 版本 | 在 TaishanPi 4M 上 |
|---|---|
| 26H2（26300） | 上面表里的大部分结果来自这个版本 |
| 24H2（26100） | 能运行。驱动包要 0.9.0 或更新，旧驱动包里的 Wi-Fi 驱动会蓝屏 |
| 23H2（22631） | 能安装，但有限制：USB 2.0 口不能用，键盘和鼠标只能插**下面那个蓝色** USB 口 |
| Windows 10 | 不能运行 |

Maskrom Studio 接受 23H2、24H2、25H2 和 26H2。它推荐 23H2，因为它支持的每块板都能用这个版本。在这块板上，24H2 及以后的版本能用上全部 USB-A 口。
也可以先装 23H2，[再升级](#upgrade)。

## 一步一步安装 {#install}

:::warning
eMMC 上的内容会全部清空，原厂系统也会被删掉，以后可以[再写回去](../../troubleshooting.md#factory-system)。
:::

### 准备 {#what-you-need}

- 一台 **Linux 或 macOS** 电脑（[哪件事用哪种电脑](../../boards.md#which-computer)）。
- [Maskrom Studio](https://github.com/gahingwoo/maskrom-studio/releases) 0.5.1 或更新的版本
  （[怎么装](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/install.md)）。
- ARM64 版 Windows 11 的 ISO（[去哪里找](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/zh-CN/windows.md#获取-windows-映像)），许可证自备。
- 一根能传数据的 USB-C 线，板子的 12 V 电源。
- 给板子接的显示器、USB 键盘和鼠标。
- 一根接到路由器的网线。Windows 会用它下载 Wi-Fi 和蓝牙需要的文件。

### 1. 准备板子 {#prepare}

1. 拔掉板子上的 microSD 卡、U 盘和 NVMe 硬盘。Windows 自带的 NVMe 驱动会让这块板卡死，硬盘可以[装好系统以后再插](#nvme)。
2. 接好显示器、键盘、鼠标和网线。先开显示器，再给板子上电。
3. [安装 UEFI 固件](./uefi.md#install-the-firmware)。Windows 需要它，这一步只做一次。

### 2. 在电脑上写入 Windows {#write}

<InterfaceLocator board="4m" side="front" n={[13, 20]} label="按键、OTG" />

1. 在 Maskrom Studio 里选 TaishanPi 4M，再选**安装 Windows**。
2. 点**选择 Windows 文件**，选中 ISO。页面显示“可以安装”。其他设置不用改。
3. 让板子进入 [MaskROM 模式](../getting-started/maskrom.md#maskrom-mode)，应用里那一行会变绿。
4. 勾选方框，点**开始**，再点**清除并写入**。应用提示完成之前不要拔线。

### 3. 等板子自己安装 {#let-the-board-install}

板子会重启并自己安装 Windows，要 20 到 40 分钟。**不要断电。**如果安装停住了，屏幕上会显示原因，重启板子会再试一次。

### 4. 第一次设置 {#first-setup}

选语言，创建账户。不联网也能完成。看到桌面就装好了。角上的“测试模式”是正常的，驱动需要它。

屏幕上是别的情况？看[故障排除里的 Windows 部分](../../troubleshooting.md#windows)。
哪些在哪块板上跑过，见[测试记录](https://github.com/gahingwoo/maskrom-studio/blob/main/docs/dev/testing.md#tested)（英文）。

## 从 23H2 升级 {#upgrade}

1. 板子没有 TPM，所以先允许一次升级。以管理员身份打开命令提示符，运行：

   ```bat
   reg add HKLM\SYSTEM\Setup\MoSetup /v AllowUpgradesWithUnsupportedTPMOrCPU /t REG_DWORD /d 1 /f
   ```

2. 打开官方的 26H2 ARM64 ISO，运行里面的 `setup.exe`。
3. [手动](#drivers-by-hand)再装一次驱动包。26H2 的 NPU 和 USB 2.0 口用的是另外的驱动。

## 更新驱动 {#update-the-drivers}

1. 插上网线。
2. 打开桌面上的 **Rockchip 工具**。Maskrom Studio 装 Windows 时会一起装上它。没有的话，在[这里下载](https://github.com/gahingwoo/rockchip-tools/releases)。
3. 在**更新**页点**全部更新**。
4. 重启。新驱动在重启之后才生效，重启之前不要在设备管理器里停用或启用设备。

有新固件时，Rockchip 工具也会显示。固件要在电脑上写入：在 Maskrom Studio 里选 **UEFI 固件，保留分区表**，系统和设置都会保留。

### 手动更新 {#drivers-by-hand}

从[驱动发布页](https://github.com/gahingwoo/woa-rockchip/releases)下载 `rockchip-drivers-arm64-<版本号>.zip` 并解压。在解压出的文件夹里，以管理员身份打开命令提示符，运行：

```bat
install.cmd /online tspi4m
shutdown /r /t 0
```

## 值得知道的设置 {#settings}

屏幕上显示 logo 时按 Esc 或 F2，打开固件设置。这些选项在 *Device Manager*、*Rockchip Platform Configuration*、*ACPI / Device Tree* 下面。
拿不准就保持默认。

| 选项 | 什么时候改 |
|---|---|
| NPU Clock（NPU 时钟） | 运行 AI 时板子太热：750 MHz 比 1 GHz 凉一些 |
| CPU Frequency Scaling（CPU 频率调节） | 想让 CPU 在空闲时降低频率 |
| Video decoder、Video encoder（视频解码器、视频编码器） | 固件 v1.1-tspi4m.3 起默认打开。固件更旧的话，手动打开 |
| eMMC HS200 in Windows（Windows 下的 eMMC HS200） | 想让 eMMC 快约三倍。先备份。Windows 起不来的话，把它关掉 |
| Hardware watchdog（硬件看门狗） | 需要板子在 Windows 卡死约 3 分钟后自己重启 |
| Windows graphics driver（Windows 使用显卡驱动） | 因为显卡驱动没有画面：先关掉，进 Windows 更新驱动 |

全部选项见<ReleaseDoc repo="edk2-rk3588" file="docs/settings-guide.zh-CN.md">设置说明</ReleaseDoc>。

在 Windows 里：

- 保持休眠和快速启动关闭：以管理员身份运行 `powercfg /h off`。
- 保持测试签名打开、安全启动（Secure Boot）关闭，否则驱动不会加载。

### 加装 NVMe 硬盘 {#nvme}

Windows 装在 eMMC 上，NVMe 硬盘可以放文件。

1. 先不插硬盘，装好 0.9.0 或更新的驱动包。
2. 关闭 Windows，断开电源。
3. 插上硬盘，再上电。新硬盘要在 Windows 的磁盘管理里初始化一次。

## 下载 {#downloads}

| 内容 | 最新版本 |
|---|---|
| Windows 驱动，woa-rockchip | <LatestRelease repo="woa-rockchip" /> |
| UEFI 固件，edk2-rk3588 | <LatestRelease repo="edk2-rk3588" /> |
| Maskrom Studio，装在电脑上 | <LatestRelease repo="maskrom-studio" /> |
| Rockchip 工具，装在板子的 Windows 里 | <LatestRelease repo="rockchip-tools" /> |

每个版本的已知问题写在它的发布说明里。
