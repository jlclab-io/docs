---
title: VirtualBox 编译主机
sidebar_label: VirtualBox 编译主机
description: 在 Windows 上用 VirtualBox 搭建 Ubuntu 18.04 虚拟机，用于编译 TaishanPi 1M 厂商 SDK。
---

# VirtualBox 编译主机 {#virtualbox-build-host}

适用于：Windows 电脑（编译主机）。来源：LCKFB wiki [VirtualBox编译环境搭建](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/virtualBox-ubuntu-compiling-environment.html)。

本页在 VirtualBox 中搭建 Ubuntu 18.04 虚拟机，用于编译 JLCLab TaishanPi 1M 的厂商 SDK。

## 安装 VirtualBox {#install-virtualbox}

1. 从 [virtualbox.org/wiki/Downloads](https://www.virtualbox.org/wiki/Downloads) 下载对应主机系统的安装包。wiki 使用 Windows 版 `VirtualBox-7.0.14-161095-Win.exe`。
2. 运行安装包，接受许可，选择安装位置，之后两个提示都选“是”，点击安装，再点击完成。VirtualBox 会自动启动（也可以从开始菜单启动）。

## 创建虚拟机 {#create-the-virtual-machine}

1. 新建虚拟机。名称用英文，保存位置选空间大的磁盘：同时编译 TaishanPi 1M 的 Android 和 Linux 至少需要 400 GB。
2. 内存和处理器在主机允许的范围内尽量给多（滑块的绿色区域拉满）。
3. 创建虚拟硬盘。wiki 使用 500 GB。

## 安装 Ubuntu {#install-ubuntu}

从以下任一镜像站下载 `ubuntu-18.04.6-desktop-amd64.iso`：

- 中科大：[mirrors.ustc.edu.cn/ubuntu-releases](https://mirrors.ustc.edu.cn/ubuntu-releases/)
- 阿里云：[mirrors.aliyun.com/ubuntu-releases](https://mirrors.aliyun.com/ubuntu-releases/)
- 官方（国内很慢）：[ubuntu.com/download](https://ubuntu.com/download)

然后：

1. 打开虚拟机的设置，进入存储，选中空的光驱，选择 `ubuntu-18.04.6-desktop-amd64.iso`。
2. 网络：网卡设为桥接网卡。虚拟机会在物理网络中获得独立的 IP 地址，可以上外网，也能和 Windows 主机互相 ping 通。

   :::note
   wiki 最初介绍的是双网卡方案（一张上外网、一张与主机通信），后来因为其中一张网卡容易掉线而作废。请只用一张桥接网卡。
   :::

3. 启动虚拟机。选择 English，点击 Install Ubuntu、Continue，选择 Minimal installation，然后选“Erase disk and install Ubuntu”，地区随意，输入用户名和密码。
4. 安装程序提示重启时，先移除 ISO（设备、分配光驱、移除虚拟盘；如有提示则强制释放），再重启。

## 共享剪贴板 {#shared-clipboard}

要在 Windows 和虚拟机之间复制粘贴：

1. 在虚拟机菜单中把共享粘贴板设为双向。
2. 选择安装增强功能，运行，输入密码，等待安装完成。
3. 重启虚拟机。
