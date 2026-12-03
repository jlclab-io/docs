---
title: Qt 开发环境搭建
sidebar_label: 环境搭建
description: 安装 JLCLab TaishanPi 3M Qt 交叉编译所需的主机依赖包，并了解 LCKFB SDK 的目录结构。
---

# Qt 开发环境搭建 {#qt-development-environment-setup}

**适用于：** LCKFB Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：环境搭建](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/environment-setup.html)

本文介绍为 JLCLab TaishanPi 3M 进行 Qt 开发时，开发机（Ubuntu 虚拟机）所需的依赖包和 SDK 目录结构。工具链配置和 SDK 编译见 [Qt 编译环境](qt-environment.md)。

## 前置条件 {#prerequisites}

:::tip
请先把下面三个步骤完整跑一遍，确认环境正常后再继续。
:::

| 步骤 | 参考 |
|---|---|
| 搭建 Ubuntu 22.04 虚拟机 | [编译主机环境：VMware 搭建 Ubuntu 22.04](../../low-level-dev/host-setup.md#ubuntu-2204-in-vmware) |
| 获取并初始化 SDK | [Buildroot SDK：获取 SDK](../../low-level-dev/buildroot-sdk.md#get-the-sdk) |
| 编译并烧录系统镜像 | [安装系统：成品镜像](../../getting-started/install-system.md#full-image) |

:::note
本文假设 SDK 已解压至 `/home/lckfb/TaishanPi-3-Linux`，开发机为 Ubuntu 22.04 x86_64。
:::

## 依赖包安装 {#install-the-host-packages}

以下依赖包是 Qt 交叉编译额外需要的，在完成 SDK 基础编译环境后执行：

```bash
sudo apt update && \
sudo apt install -y \
    cmake libgl1-mesa-dev libgles2-mesa-dev libglib2.0-dev libfontconfig1-dev \
    libfreetype6-dev libx11-dev libxext-dev libxfixes-dev libxi-dev \
    libxrender-dev libxcb1-dev libx11-xcb-dev libxcb-glx0-dev libxcb-keysyms1-dev \
    libxcb-image0-dev libxcb-shm0-dev libxcb-icccm4-dev libxcb-sync-dev \
    libxcb-xfixes0-dev libxcb-shape0-dev libxcb-randr0-dev libxcb-render-util0-dev \
    libxcb-util-dev libxkbcommon-dev libxkbcommon-x11-dev \
    libxcb-xinerama0 libgl1-mesa-glx libxcb-cursor0 libfontconfig1 libxkbcommon-x11-0 \
    libncursesw5 libpython2.7
```

| 包名 | 用途 |
|---|---|
| `cmake` | Qt 项目构建系统 |
| `libgl1-mesa-dev` / `libgles2-mesa-dev` | OpenGL / OpenGL ES 开发头文件 |
| `libfontconfig1-dev` / `libfreetype6-dev` | 字体渲染支持 |
| `libxcb*-dev` | Qt XCB 平台插件依赖（在开发机上编译 Qt 时需要） |
| `libxkbcommon-dev` | 键盘布局支持 |
| `libncursesw5` | 终端界面支持 |
| `libpython2.7` | Python 2.7 运行时库 |

## SDK 目录结构 {#sdk-directory-layout}

SDK 根目录 `/home/lckfb/TaishanPi-3-Linux` 的关键目录：

| 目录 / 文件 | 说明 |
|---|---|
| `kernel-6.1/` | Linux 内核源码（版本 6.1.99，`kernel` 为符号链接） |
| `u-boot/` | U-Boot 引导程序 |
| `buildroot/` | Buildroot 根文件系统（内置 Qt 5.15.11） |
| `prebuilts/gcc/` | SDK 预编译交叉工具链（GCC 10.3.1，用于 kernel 和 U-Boot） |
| `device/rockchip/.chips/rk3576/` | 板级 defconfig 文件（`.chips` 为隐藏目录） |
| `rkbin/` | Rockchip 二进制固件 |
| `build.sh` | 构建脚本 |
| `rockdev/` | 编译产物输出目录（`update.img` 等） |

TaishanPi 3M 的 defconfig 位于 `device/rockchip/.chips/rk3576/`：

```text
tspi_3m_rk3576_buildroot_defconfig               # Buildroot 系统（Qt 开发推荐）
tspi_3m_rk3576_ubuntu_noble_xubuntu_defconfig    # Ubuntu Xubuntu 桌面
tspi_3m_rk3576_ubuntu_noble_gnome_defconfig      # Ubuntu GNOME 桌面
tspi_3m_rk3576_debian_bookworm_desktop_defconfig # Debian 桌面
```

:::tip 关于两套交叉工具链
SDK 中有两套用途不同的交叉编译器：

- **SDK 预置 GCC 10.3.1**（`prebuilts/gcc/` 下）：编译 kernel 和 U-Boot。
- **Buildroot GCC 12.4.0**（`buildroot/output/rockchip_rk3576/host/bin/` 下）：Buildroot 全量编译后生成，用于编译 Buildroot 用户态程序，包括 Qt 应用。

两者版本不同（10.3 与 12.4），C++ ABI 不兼容，**不可混用**。
:::

## 下一步 {#next-step}

Buildroot 路线请继续阅读 [Qt 编译环境](qt-environment.md)。
