---
title: Qt 示例项目 tspi-sysmonitor
sidebar_label: 示例项目
description: 获取 JLCLab TaishanPi 3M Qt 5.15 指南中贯穿全文的 tspi-sysmonitor Qt5 示例，并了解其文件结构。
---

# Qt 示例项目 tspi-sysmonitor {#qt-demo-project-tspi-sysmonitor}

**适用于：** LCKFB Buildroot 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：示例项目](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/demo-project.html)

JLCLab TaishanPi 3M 的 Qt 5.15 指南以 **tspi-sysmonitor**（系统信息监控面板）作为贯穿全文的示例项目。该应用使用 Qt5 Widgets 和 Qt5 Network，显示 CPU、内存和网络信息。

## 源码 {#source}

:::tip 源码下载
在[下载](../../downloads.md)中下载 `tspi-sysmonitor.zip`，解压后得到 `tspi-sysmonitor/` 目录。
:::

在网盘中位于开发工具文件夹 `5.【立创·泰山派3】开发工具/` 下的 `Qt-5.15-示例项目Demo源码/` 子文件夹：

```text
立创·泰山派3开发板资料/
├── ...
├── 5.【立创·泰山派3】开发工具/
├── ├── Qt-5.15-示例项目Demo源码/
├── ├── └── tspi-sysmonitor.zip
│   └── ...
└── ...
```

:::note
拿到源码后，选择 [Qt-Creator 集成开发](qt-creator-integration.md)或[命令行交叉编译](command-line-cross-compilation.md)进行编译。两种方式使用相同的工具链，编译产物完全一致。
:::

## 项目结构 {#project-layout}

```text
tspi-sysmonitor/
├── CMakeLists.txt
├── main.cpp
├── mainwindow.cpp
├── mainwindow.h
├── networkpage.cpp
├── networkpage.h
├── swipewidget.cpp
├── swipewidget.h
├── sysmonitor.cpp
├── sysmonitor.h
├── touchpage.cpp
├── touchpage.h
└── tspi-sysmonitor.pro
```
