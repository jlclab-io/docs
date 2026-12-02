---
title: Qt 5.15 development on Buildroot
sidebar_label: Overview
description: Overview of the Qt 5.15 application development guide for the LCKFB Buildroot image on the JLCLab TaishanPi 3M, with the host setup and quick reference values.
---

# Qt 5.15 development on Buildroot

**Applies to:** LCKFB vendor images (Buildroot). Not tested on Armbian. Source: [LCKFB wiki: Qt 5.15 development guide](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/qt-5-15/)

This guide covers embedded Qt 5.15 application development for the JLCLab
TaishanPi 3M on the LCKFB Buildroot image. Building the system image itself
and driver development are covered by the low-level development pages.

## Prerequisites

| Step | Description | Reference |
|---|---|---|
| 1. Flash the system image | Flash a Buildroot image with RKDevTool to confirm the flashing setup works | [Install a system: full image](../../getting-started/install-system.md#full-image) |
| 2. Set up the virtual machine | Install VMware and Ubuntu 22.04 on Windows 11 | [Build host setup: Ubuntu 22.04 in VMware](../../low-level-dev/host-setup.md#ubuntu-2204-in-vmware) |
| 3. Get the SDK | Download the SDK inside the Ubuntu virtual machine | [Buildroot SDK: get the SDK](../../low-level-dev/buildroot-sdk.md#get-the-sdk) |
| 4. Check the serial connection | Confirm serial communication at 1500000 baud | [Debug serial](../../getting-started/interfaces/debug-serial.md) |

## Development setup

```text
Windows 11 (host)
  - RKDevTool flashing tool
  - ADB client (OTG Type-C to the board)
  - VMware Workstation
      |
      +-- Ubuntu 22.04 (VMware virtual machine)
            - SDK: /home/lckfb/TaishanPi-3-Linux
            - Buildroot cross toolchain GCC 12.4
            - Qt-Creator 19.0.0
            - qmake / cmake cross compilation
      |
      | USB / Ethernet
      v
TaishanPi 3M (target board)
  - RK3576 (A72 x4 + A53 x4), Mali-G52 MC3
  - Linux 6.1.99
  - Qt 5.15.11 runtime
```

## Hardware requirements

| Item | Specification |
|---|---|
| Board | TaishanPi 3M |
| SoC | Rockchip RK3576, Cortex-A72 x4 + Cortex-A53 x4 |
| GPU | Mali-G52 MC3 |
| Host system | Windows 11 + VMware + Ubuntu 22.04 |
| Connections | USB serial (debug), OTG Type-C (ADB), Ethernet (file transfer) |
| Serial baud rate | **1500000** (not 115200) |

## Pages in this guide

:::tip Demo project
The guide uses **tspi-sysmonitor**, a system information monitor panel, as
the example project throughout. See [Demo project](demo-project.md) for the
source.
:::

| No. | Page | Contents |
|---|---|---|
| 1 | [Environment setup](environment-setup.md) | Host packages, SDK directory layout |
| 2 | [Qt build environment](qt-environment.md) | Toolchain, SDK build, enabling Qt5 in menuconfig |
| 3 | [Communication channels](communication-channels.md) | SSH and NFS development channels |
| 4 | [Demo project](demo-project.md) | Example Qt application |
| 5 | [Qt-Creator integration](qt-creator-integration.md) | Qt-Creator 19.0.0 Kit setup |
| 6 | [Command-line cross compilation](command-line-cross-compilation.md) | CMake and qmake from the command line |
| 7 | [Deployment and debugging](deployment-and-debugging.md) | Transfer, run, GDB debugging |
| 8 | [Building the app into Buildroot](app-integration.md) | Package a Qt application as a Buildroot package, start at boot |
| Appendix | [Qt5 module reference](qt-modules-reference.md) | All Qt5 modules and configuration options |

## Quick reference

| Item | Value |
|---|---|
| SDK path | `/home/lckfb/TaishanPi-3-Linux` |
| Toolchain | `aarch64-buildroot-linux-gnu-` (GCC 12.4.0) |
| Toolchain path | `buildroot/output/rockchip_rk3576/host/bin/` |
| Qt version | 5.15.11 |
| Kernel version | Linux 6.1.99 |
| Buildroot defconfig | `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig` |
| Qt-Creator version | qt-creator-opensource-linux-x86_64-19.0.0 |
| ADB connection | OTG Type-C, used from Windows |
| Serial baud rate | 1500000 |
