---
title: 烧录 MicroDuck 系统镜像
sidebar_label: 系统烧录
description: 下载预制的 MicroDuck 镜像，烧录到 TaishanPi 1M 的 eMMC，以及镜像包含的内容。
---

# 烧录 MicroDuck 系统镜像 {#flash-the-microduck-system-image}

适用于：LCKFB MicroDuck 机器人镜像（Debian 12），在 Windows 10 电脑上烧录。来源：LCKFB wiki [系统烧录](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/image.html)。

预制镜像已集成机器人运行所需的全部环境。烧录到 JLCLab TaishanPi 1M 之后即可直接使用，无需再手动安装依赖。

## 下载 {#download}

LCKFB 通过百度网盘分享镜像：文件夹【机器鸭】系统镜像，[https://pan.baidu.com/s/1vpBbBQn93knG15nFFVlGrw](https://pan.baidu.com/s/1vpBbBQn93knG15nFFVlGrw)，提取码 `LCKF`。请使用其中最新的版本。

## 准备工作 {#what-you-need}

| 名称 | 版本 / 要求 | 用途 |
|---|---|---|
| 电脑 | Windows 10 | 运行烧录工具 |
| Type-C 数据线 | 需支持数据传输 | 电脑与 TaishanPi 1M 之间传输数据，纯充电线不可用 |
| 驱动安装程序 | DriverAssitant_v5.11 | 安装 Rockchip 驱动 |
| RK 烧录软件 | RKDevTool_Release_v2.93 | 烧录固件到 eMMC |
| TF 烧录软件 | SDDiskTool_v1.69 | 烧录固件到 TF 卡 |
| MicroDuck 镜像 | 见 [下载](#download) | 待烧录的系统镜像 |

其他操作系统理论上也可以使用，但未经充分测试。以下步骤均基于 Windows 10 电脑。

## 烧录到 eMMC {#flash-to-the-emmc}

TaishanPi 1M 必须带有板载 eMMC。烧录可以用 Loader 升级模式或 MaskROM 升级模式，两种模式的通用步骤见 [安装系统](../../../getting-started/install-system.md)。

1. 安装驱动。驱动在 [下载中心](../../../downloads.md) 的 `下载中心`->`百度网盘`->`第07章.【立创·泰山派】开发工具`->`DriverAssitant_v5.1.1.zip压缩包` 中，版本不一定是 5.1.1，按实际情况选择最新版本。解压后运行 `DriverInstall.exe`（如有安全提示，给予管理员权限）。之前装过驱动的，先卸载旧驱动再安装。弹出安装成功提示即表示安装完成。
2. 安装烧录工具。在同一下载中心目录下找到 `RKDevTool_Release_v2.92.zip压缩包`，解压后运行 `RKDevTool_Release_v2.92.exe`。瑞芯微工具对不同电脑的兼容性有差异：请使用 Windows 10，安装路径尽量避免中文和特殊字符。
3. 用 Type-C 数据线连接 TaishanPi 1M 与电脑。
4. 用板上的按键进入 Loader 模式：按住 **REC** 不放，按下并松开 **RST**，等烧录软件出现“发现一个 LOADER 设备”后再松开 **REC**。
5. 在烧录软件中确认设备处于 LOADER 或 MASKROM 模式，加载固件，选择镜像，点击升级。烧录时间较长，请看着日志耐心等待完成。

:::note
wiki 的表格（DriverAssitant_v5.11、RKDevTool_Release_v2.93）和步骤（DriverAssitant_v5.1.1、RKDevTool_Release_v2.92）写的工具版本不同。请使用下载中心里的最新版本。
:::

### 检查烧录结果 {#check-the-result}

镜像烧录成功后，开发板上的 RGB 灯会不断变换颜色。

## 镜像说明 {#about-the-image}

| 项目 | 环境信息 |
|---|---|
| 开发板 | TaishanPi 1M，Rockchip RK3566 |
| 操作系统 | Debian 12（Bookworm） |
| 系统更新版本 | `/etc/debian_version`：12.15 |
| Linux 内核 | 6.1.141，项目定制内核，包含 UART3 半双工控制支持 |
| 系统架构 | ARM64 / aarch64，64 位 |
| 主机名 | `taishanpi` |
| 服务管理 | systemd 252.39 |
| Python | 3.11.2 |
| C 运行库 | glibc 2.36 |
| 策略推理运行库 | ONNX Runtime 1.28.0 |
| Wi-Fi 管理 | NetworkManager 1.42.4，通过 nmcli 配网 |
| 蓝牙管理 | BlueZ 5.66，用于 PS5 手柄连接 |
| SSH 服务 | OpenSSH 9.2p1 |
| 音频 | ALSA，alsa-utils 1.2.8 |

## 软件与硬件接口 {#software-and-hardware-interfaces}

| 项目 | 实现 |
|---|---|
| 机器人主控 | Rust 编写的 `robotd`，控制循环 50 Hz |
| 手柄控制 | `padd`，读取 Linux 输入设备 |
| 舵机 | HD1910，通过 `/dev/ttyS3` 通信 |
| IMU | LSM6DSV16X，通过 `/dev/i2c-2` 读取，配置地址 `0x6B` |
| 音效 | `sounds` 与 ALSA |
| 首次设置页 | HTTP 80 端口，提供 Wi-Fi、蓝牙手柄设置 |
| 机器人控制页 | HTTP 9527 端口 |
| 标定台 | HTTP 8766 端口 |
| 系统管理页 | HTTP 8080 端口 |
| USB 网络 | 镜像预设入口 `192.168.7.1`；配网后可通过无线 IP 访问 |

关于制作定制镜像，LCKFB wiki 指向后面的进阶实践章节，该章节不在本教程所列的页面之中。
