---
title: Scrcpy 投屏
sidebar_label: Scrcpy
description: 在 Windows 电脑上用 scrcpy 显示并控制 TaishanPi 1M 的 Android 画面。
---

# Scrcpy 投屏 {#scrcpy-screen-mirroring}

适用于：LCKFB 官方 Android 镜像，电脑为 Windows 10。scrcpy 需要 Android，LCKFB 的 Linux 镜像不支持。来源：LCKFB wiki [Scrcpy同屏工具使用手册](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/scrcpy-tool-use.html)。

[scrcpy](https://github.com/Genymobile/scrcpy) 通过 USB 或 TCP/IP 把 Android 设备的画面和声音镜像到电脑上，并允许用电脑的键盘鼠标控制设备。它不需要 root，支持 Linux、Windows 和 macOS，设备上不用装任何软件，免费开源。有了它，JLCLab TaishanPi 1M 不接屏幕、触摸、鼠标、键盘，只用一根 USB-C 线也能操作。

wiki 列出的特点：

- 轻量：原生应用，只显示设备屏幕。
- 30 到 120 帧，取决于设备性能；1920x1080 或更高。
- 延迟约 35 到 70 ms；约 1 秒显示第一帧。
- 音频转发（Android 11 及以上）、录屏、设备息屏时镜像、双向剪贴板、可配置画质、相机镜像（Android 12 及以上）、作为 V4L2 摄像头（仅 Linux）、模拟物理键盘鼠标（HID）、OTG 模式。

前提条件：

- Android API 21（Android 5.0）及以上；音频转发需要 API 30（Android 11）及以上。
- 设备上已打开 USB 调试。有些设备还需打开“USB 调试（安全设置）”才能用键盘鼠标控制，设置后需重启。OTG 模式不需要 USB 调试。

## 下载 {#download}

各平台版本见 [scrcpy 发行页](https://github.com/Genymobile/scrcpy/releases)。LCKFB 网盘（[资料下载](../downloads.md)）提供 Windows 64 位版：`第07章.【立创·泰山派】开发工具` -> `scrcpy-win64-v2.3.1.zip`。解压后目录中有 `scrcpy.exe`、`adb.exe` 及其依赖库。

## 连接板子 {#connect-the-board}

用 USB 线把板子连到电脑，确保进入 Android。

- 电脑供电要充足。有些 USB 口供电能力不够，会导致板子进不了系统；必要时用 PD 诱骗电源小板补电。
- USB 调试必须打开。LCKFB Android 固件默认已打开；打开时电脑能枚举到 ADB 设备（见 [ADB](./adb.md)）。
- 使用带数据功能的线，不要用纯充电线。

## 启动 scrcpy {#start-scrcpy}

双击解压目录中的 `scrcpy.exe`。会打开两个窗口：命令行窗口和板子的镜像画面。

命令行输出：

```
INFO: ADB device found:
INFO:     -->   (usb)      ea16b3d63aceed1a            device  rk3566_tspi
C:\Users\jlc\Desktop\scrcpy-win64-v2.3.1\scrcpy-server: 1 file pushed, 0 skipped. 66.0 MB/s (66007 bytes in 0.001s)
[server] INFO: Device: [rockchip] rockchip rk3566_tspi (Android 11)
INFO: Renderer: direct3d
INFO: Texture: 1080x1920
```

- `ADB device found`：通过 ADB 找到了板子。板子没进系统时这一步会失败。
- `(usb) ea16b3d63aceed1a device rk3566_tspi`：通过 USB 连接，设备序列号，以及板子在 Android 中的名称。
- `scrcpy-server: 1 file pushed`：ADB 把 scrcpy 服务端推送到了板子上（66007 字节）。
- `Device: [rockchip] rockchip rk3566_tspi (Android 11)`：服务端报告的设备信息。
- `Renderer: direct3d`：电脑使用 Direct3D 渲染。
- `Texture: 1080x1920`：镜像画面的尺寸。

## 快捷键 {#shortcuts}

| 操作 | 快捷键 |
|---|---|
| 切换全屏 | Alt+f |
| 按板子电源键 | Alt+p |
| 返回 | Alt+b |
| 回到 HOME | Alt+h |
| 多任务 | Alt+s |
| 左右旋转屏幕 | Alt+左或右键，Alt+R |
| 窗口调整为最佳大小 | Alt+g |
| 调节音量 | Alt+上或下键 |
| 关闭板子屏幕但保持投屏（按板子最左边的电源键恢复） | Alt+o |
| 把设备剪贴板复制到电脑 | Ctrl+c |
| 把电脑剪贴板粘贴到设备 | Ctrl+v |
