---
title: 在 Buildroot 上开发 Qt 5.15 应用
sidebar_label: 概览
description: JLCLab TaishanPi 3M 上基于 LCKFB Buildroot 镜像的 Qt 5.15 应用开发指南概览，包括开发环境架构和常用参数速查。
---

# 在 Buildroot 上开发 Qt 5.15 应用 {#qt-515-development-on-buildroot}

**适用于：** LCKFB Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：Qt 5.15 开发指南](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/)

本指南介绍在 JLCLab TaishanPi 3M 的 LCKFB Buildroot 镜像上进行 **Qt 5.15 嵌入式应用开发**。编译系统镜像和底层驱动开发请参考底层开发相关文档。

## 前置条件 {#prerequisites}

| 步骤 | 说明 | 参考 |
|---|---|---|
| 1. 烧录系统镜像 | 使用 RKDevTool 烧录 Buildroot 镜像，确认烧录环境正常 | [安装系统：成品镜像](../../getting-started/install-system.md#full-image) |
| 2. 搭建虚拟机环境 | 在 Windows 11 上安装 VMware 和 Ubuntu 22.04 | [编译主机环境：VMware 搭建 Ubuntu 22.04](../../low-level-dev/host-setup.md#ubuntu-2204-in-vmware) |
| 3. 获取 SDK | 在 Ubuntu 虚拟机中下载 SDK | [Buildroot SDK：获取 SDK](../../low-level-dev/buildroot-sdk.md#get-the-sdk) |
| 4. 验证串口连接 | 确认串口在波特率 1500000 下可正常通信 | [调试串口](../../getting-started/interfaces/debug-serial.md) |

## 开发环境架构 {#development-setup}

```text
Windows 11（主机）
  - RKDevTool 烧录工具
  - ADB 客户端（OTG Type-C 连接开发板）
  - VMware Workstation
      |
      +-- Ubuntu 22.04（VMware 虚拟机）
            - SDK：/home/lckfb/TaishanPi-3-Linux
            - Buildroot 交叉工具链 GCC 12.4
            - Qt-Creator 19.0.0
            - qmake / cmake 交叉编译
      |
      | USB / 以太网
      v
TaishanPi 3M（目标板）
  - RK3576 (A72 x4 + A53 x4), Mali-G52 MC3
  - Linux 6.1.99
  - Qt 5.15.11 运行时
```

## 硬件要求 {#hardware-requirements}

| 项目 | 规格 |
|---|---|
| 开发板 | TaishanPi 3M |
| SoC | Rockchip RK3576，Cortex-A72 x4 + Cortex-A53 x4 |
| GPU | Mali-G52 MC3 |
| 主机系统 | Windows 11 + VMware + Ubuntu 22.04 |
| 连接方式 | USB 串口（调试）、OTG Type-C（ADB）、以太网（文件传输） |
| 串口波特率 | **1500000**（不是 115200） |

## 系列文档目录 {#pages-in-this-guide}

:::tip 示例项目
本指南以 **tspi-sysmonitor**（系统信息监控面板）作为贯穿全文的示例项目，源码见[示例项目](demo-project.md)。
:::

| 序号 | 文档 | 内容概要 |
|---|---|---|
| 1 | [环境搭建](environment-setup.md) | 依赖包安装、SDK 目录结构 |
| 2 | [Qt 编译环境](qt-environment.md) | 工具链、SDK 编译、menuconfig 启用 Qt5 |
| 3 | [通信通道](communication-channels.md) | SSH、NFS 开发通道搭建 |
| 4 | [示例项目](demo-project.md) | 示例 Qt 应用 |
| 5 | [Qt-Creator 集成开发](qt-creator-integration.md) | Qt-Creator 19.0.0 Kit 配置 |
| 6 | [命令行交叉编译](command-line-cross-compilation.md) | CMake、qmake 命令行编译 |
| 7 | [部署运行调试](deployment-and-debugging.md) | 传输、运行、GDB 调试 |
| 8 | [Buildroot 应用内置](app-integration.md) | 将 Qt 应用打包为 Buildroot 包、开机自启 |
| 附录 | [Qt5 模块配置参考](qt-modules-reference.md) | 全部 Qt5 模块清单、配置项速查 |

## 参考信息速查 {#quick-reference}

| 项目 | 值 |
|---|---|
| SDK 路径 | `/home/lckfb/TaishanPi-3-Linux` |
| 工具链 | `aarch64-buildroot-linux-gnu-`（GCC 12.4.0） |
| 工具链路径 | `buildroot/output/rockchip_rk3576/host/bin/` |
| Qt 版本 | 5.15.11 |
| 内核版本 | Linux 6.1.99 |
| Buildroot defconfig | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig` |
| Qt-Creator 版本 | qt-creator-opensource-linux-x86_64-19.0.0 |
| ADB 连接方式 | OTG Type-C，在 Windows 端操作 |
| 串口波特率 | 1500000 |
