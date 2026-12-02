---
title: Qt demo project tspi-sysmonitor
sidebar_label: Demo project
description: Get the tspi-sysmonitor Qt5 example used throughout the Qt 5.15 guide for the JLCLab TaishanPi 3M and see its file layout.
---

# Qt demo project tspi-sysmonitor

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Demo project](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/buildroot/demo-project.html)

The Qt 5.15 guide for the JLCLab TaishanPi 3M uses **tspi-sysmonitor**, a
system information monitor panel, as the example project throughout. The
application uses Qt5 Widgets and Qt5 Network and shows CPU, memory and
network information.

## Source

:::tip Download
Download `tspi-sysmonitor.zip` from the [downloads](../../downloads.md) and
extract it to get the `tspi-sysmonitor/` directory.
:::

Its location on the cloud drive is the development tools folder,
`5.【立创·泰山派3】开发工具/`, in the subfolder `Qt-5.15-示例项目Demo源码/`:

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
With the source in hand, build it with either
[Qt-Creator integration](qt-creator-integration.md) or
[command-line cross compilation](command-line-cross-compilation.md). Both use
the same toolchain and produce the same binary.
:::

## Project layout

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
