---
title: Buildroot 添加软件包
sidebar_label: Buildroot 软件包
description: 在 LCKFB Linux SDK 中通过 menuconfig 勾选已有的 Buildroot 软件包，将其集成到 TaishanPi 3M 的 Buildroot 镜像中。
---

# Buildroot 添加软件包

**适用于：** LCKFB 厂商 SDK（Buildroot）。不适用于 Armbian（Armbian 有自己的构建系统）。来源：[LCKFB wiki：Buildroot添加软件包](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/package-addition.html)

本文介绍如何在 menuconfig 中勾选已有的软件包，把它集成到 JLCLab TaishanPi 3M 的 Buildroot 镜像中。需要先准备好 SDK（见 [Buildroot SDK](./buildroot-sdk.md)）。

## 进入 Buildroot 配置界面 {#open-the-buildroot-configuration}

进入 `TaishanPi-3-Linux/` SDK 根目录：

```bash
cd TaishanPi-3-Linux/
```

写入 Buildroot 配置：

```bash
./build.sh tspi_3m_rk3576_buildroot_defconfig
```

进入菜单：

```bash
./build.sh bconfig
```

加载完成后会进入类似内核配置的 TUI 菜单。

## 找到目标软件包 {#find-the-package}

大部分第三方应用软件都在以下菜单的各个子目录中：

- `Target packages`

常用按键：

- 方向键：上下移动光标
- Enter：进入子菜单
- 空格键：勾选或取消选项

## 勾选软件包 {#select-the-package}

找到需要的软件包后，按空格键将其设为 `[*]`，表示编译该软件包并打包进 rootfs。例如勾选一个网络工具包，或者一个诊断调试工具。

如果软件包的依赖没有满足，菜单会给出提示，需要先勾选依赖项。

:::tip
在菜单界面按 `/` 可以打开搜索框，输入软件包的配置项即可快速定位。
:::

## 保存配置并编译 {#save-and-build}

按 `Esc` 返回上级，最后选择：

- `Save` 保存当前配置。脚本会自动更新 `TaishanPi-3-Linux/buildroot/configs/rockchip_rk3576_defconfig` 文件。

退出菜单后执行全编译：

```bash
./build.sh all
```

Buildroot 会按新的配置下载源码、编译，并把勾选的软件包集成进生成的根文件系统镜像。
