---
title: Android 镜像
sidebar_label: Android
description: 在 TaishanPi 1M 上使用 LCKFB Android 11 镜像：供电、启动和调试连接。
---

# Android 镜像 {#android-image}

适用于：LCKFB 官方 Android 镜像。来源：LCKFB wiki [Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)。

LCKFB Android 镜像是标准的 Android 11。本文只讲 JLCLab TaishanPi 1M 硬件相关的部分：板载资源、使用方法，以及关系到板子能否正常工作的注意事项。分为四页：

- 本页：准备工作、烧录、供电和调试连接。
- [系统状态](./system-status.md)：内存，DDR 和 CPU 频率，温度，存储。
- [板载外设](./peripherals.md)：LED、按键、USB HOST、Wi-Fi 和蓝牙、显示屏、屏参、音频、摄像头、TF 卡、4G、RTC。
- [40 针排针](./gpio-header.md)：GPIO、串口、红外、I2C、SPI、PWM 测试。

## 准备工作 {#what-you-need}

- 一台 Windows 10 电脑（wiki 基于它编写，LCKFB 未测试其他系统）。
- 电脑上装好 [ADB](../../app-development/adb.md) 和串口终端（见[调试串口](../../getting-started/interfaces/debug-uart.md)）。
- 板子已烧录 Android 镜像。
- 可选，40 针排针测试用：逻辑分析仪、万用表。

## 注意事项 {#handling-precautions}

- 使用满足板子电压、电流要求的电源。电脑 USB 口电流有限，接了屏幕等设备时可能供电不足、无法开机。
- 插拔连接器前先断电。
- 拿板子时尽量捏板边，降低静电损坏器件的风险。
- 插拔连接器时先对准。GH1.25 座子带锁扣，需按下卡扣再拔，不要拽线。
- Micro HDMI 口和配送的转接板很脆弱，不要用力，以免焊盘被扯掉。
- 高负载时 RK3566 温度明显升高，注意通风，必要时加散热片或风扇。
- 包装盒是铁盒，虽然有海绵内衬仍可能导电，不要把板子放在盒里上电。

## 烧录镜像 {#flash-the-image}

Android 镜像在 LCKFB 网盘（[资料下载](../../downloads.md)）的 `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` 下。烧录方法见[安装系统](../../getting-started/install-system.md)。Android 不支持从 TF 卡启动，需使用 eMMC。

## 供电 {#power-the-board}

板子可以通过 USB-C 或外接电源座供电。

:::warning
USB-C 接电脑时，不要同时接外接电源座。板上虽有保护电路，LCKFB 仍不建议这样做，以免损坏电脑。
:::

### USB-C {#usb-c}

- 电源适配器：推荐 5 V、2.5 A。
- 电脑 USB 口：USB-C 同时负责供电和 USB 数据（烧录、ADB）。电脑 USB 口一般只能提供约 500 mA，板上资源用多了很容易供电不足。如果板子反复进不了系统，换电源适配器试试。
- 驱动 eDP 屏幕时需通过 GH1.25 电源座加电源小板供电，不能只用 USB-C。

### 外接电源 {#external-power}

- 外接电源通过 GH1.25 2P 座子接入，同时引出 2.54 mm 焊盘。注意正负极不要接反。
- 适配器：12 V、2 A。
- eDP 屏幕背光电源直接取自这个 GH1.25 座。LCKFB 提供的 eDP 屏幕背光支持 7 V 到 21 V，板上外接电源转 5 V 电路支持 5 V 到 18 V 输入，所以 LCKFB 选了 12 V。使用其他 eDP 屏幕时按屏幕厂商的供电要求调整，并保证在 5 V 到 18 V 以及屏幕允许的范围内。

### 启动 {#boot}

硬件正常时，上电后电源指示灯亮，接着 USB 旁边的工作指示灯交替变色闪烁。屏幕显示 LCKFB logo，随后进入系统。

## 调试连接 {#debug-connections}

常用的调试方式有串口和 USB ADB 两种。ADB 也可以走网络，本文只讲 USB。

### 串口终端 {#serial-console}

- 需要一个 USB 转 TTL 工具，例如 CH340。
- RK3566 的调试串口 UART2_RX_M0 和 UART2_TX_M0 通过 GH1.25 4P 座子和 2.54 mm 焊盘引出。只需接 TX、RX、GND 三根线：板子 TX 接工具 RX，板子 RX 接工具 TX，GND 接 GND。

  ![USB 转 TTL 工具接到 TaishanPi 1M 调试串口](/img/taishanpi-1m/other-systems/buildroot-1.webp)

- 串口参数：波特率 1500000，8 位数据位，1 位停止位，无校验。
- 连上后多按几次回车即可进入 shell，可以在里面运行 Linux 命令。

### ADB {#adb}

1. USB-C 接电脑，确认板子已进入系统。
2. LCKFB Android 镜像默认已打开 ADB 调试。ADB 连接后，下拉通知栏能看到 ADB 连接提示，电脑设备管理器中能找到 ADB 设备。
3. 在 Windows 命令行运行 `adb shell`。更多用法见 [ADB](../../app-development/adb.md)。
