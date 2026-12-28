---
title: TaishanPi 4M downloads
sidebar_label: Downloads
description: Where LCKFB publishes the images, tools and SDKs of the JLCLab TaishanPi 4M.
---

# Downloads

**Source:** [LCKFB wiki: download center](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/download-center.html)

The vendor's download center for the JLCLab TaishanPi 4M is a Baidu Netdisk
share: [pan.baidu.com](https://pan.baidu.com/s/1rN2OXfdXVl_FwvmPJ2Dfaw?pwd=LJPI),
extraction code `LJPI`. The folder names are in Chinese and numbered:

| Folder | Contents | Used in |
|---|---|---|
| `3、【立创·泰山派4M】系统镜像` (system images) | complete images, one subfolder per system (Android 14, Buildroot, Debian, Ubuntu 24) | [vendor images](./other-systems/index.md) |
| `4、【立创·泰山派4M】系统SDK` (system SDKs) | the Android 14 SDK, the Linux SDK and the Buildroot `dl` cache, as split archives with MD5 files; the OV5695 tuning file | [Android 14 SDK](./low-level-dev/android-sdk.md), [Linux SDK](./low-level-dev/linux-sdk.md), [Cameras](./getting-started/interfaces/camera.md) |
| `5、【立创·泰山派4M】开发工具` (development tools) | RKDevTool | [Install a system](./getting-started/install-system.md) |
| | `ADB工具` (ADB tools), `ADB投屏工具` (scrcpy) | [ADB](./getting-started/interfaces/adb.md) |
| | `mobaxterm` | [Serial console](./getting-started/interfaces/serial-console.md) |
| | `VMwareWorkstation`, `Ubuntu22-ISO` | [Build host](./low-level-dev/build-host.md) |
| `6、【立创·泰山派4M】瑞芯微原厂资料` (Rockchip documents) | Rockchip's documentation, including the approved vendor lists in `AVL` | [0+0 variant](./hardware/index.md#memory-and-emmc-on-the-00-variant) |

## Other systems {#other-systems}

- Armbian: [the images](./armbian/index.md#download) and
  [how to install it](./armbian/index.md#install).
- UEFI firmware: [edk2-rk3588 releases](https://github.com/gahingwoo/edk2-rk3588/releases)
  ([UEFI firmware](./other-systems/uefi.md)).
- Windows 11: [drivers, firmware and tools](./other-systems/windows.md#downloads).
- Rockchip's USB driver and SDDiskTool are only in the
  [TaishanPi 3M download center](../taishanpi-3m/downloads.md); they work for
  every Rockchip board.

## Schematic and PCB {#schematic}

The schematic and PCB are on OSHWHub:
[Hardware](./hardware/index.md#schematic-and-pcb).
