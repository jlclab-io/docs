---
title: 使用 libgpiod 操作 GPIO
sidebar_label: GPIO 与 libgpiod
description: 查找 JLCLab TaishanPi 3M 40Pin 排针上 GPIO 的 gpiochip 和 line 编号，并使用 libgpiod 命令行工具操作。
---

# 使用 libgpiod 操作 GPIO {#gpio-with-libgpiod}

**适用于：** LCKFB 厂商镜像（Debian 12、Ubuntu 24、Buildroot）。未在 Armbian 上公开测试。来源：[LCKFB wiki：GPIO与libgpiod使用指南](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod.html)

libgpiod 是 Linux 下操作 GPIO 的用户空间库，基于内核的 GPIO 字符设备接口（`/dev/gpiochipN`）。本文介绍 JLCLab TaishanPi 3M 40Pin 排针上的 GPIO 与 gpiochip、line 编号的对应关系，以及命令行工具的用法。编程请参考 [libgpiod C 编程](libgpiod-c.md)和 [libgpiod Python 编程](libgpiod-python.md)。

本系列示例使用 libgpiod v1 的 API 和工具。

## 为什么用 libgpiod 而不是 sysfs {#why-libgpiod-and-not-sysfs}

自 Linux 4.8 起，GPIO sysfs 接口（`/sys/class/gpio/`）已被标记为废弃。libgpiod 是官方推荐的替代方案：

| 特性 | sysfs（废弃） | libgpiod |
|---|---|---|
| 事件监听（中断） | 需要 poll 文件 | 原生支持 |
| 多线同时操作 | 逐个操作 | 批量操作 |
| 线程安全 | 否 | 是 |
| 残留文件 | 会残留 | 不会 |
| 内核版本要求 | 任意 | ≥ 4.8 |

## GPIO 编号规则 {#gpio-numbering}

RK3576 有 5 个 GPIO 控制器（gpio0 到 gpio4），每个控制器 32 个引脚，按 A0 到 A7、B0 到 B7、C0 到 C7、D0 到 D7 排列。

计算公式：**line 编号 = 组号 x 8 + 引脚号**

| 组号字母 | 对应的数字 |
|---|---|
| A | 0 |
| B | 1 |
| C | 2 |
| D | 3 |

举例：

| GPIO 名称 | gpiochip | line | 计算过程 |
|---|---|---|---|
| GPIO2_B0（Pin 31） | gpiochip2 | 8 | 1 x 8 + 0 = 8 |
| GPIO0_C7（Pin 15） | gpiochip0 | 23 | 2 x 8 + 7 = 23 |
| GPIO4_A6（Pin 7） | gpiochip4 | 6 | 0 x 8 + 6 = 6 |

控制器编号就是 `GPIO` 后面的数字，所以 GPIO2_B0 位于 gpiochip2。

## 40Pin 可用 GPIO 引脚 {#gpio-pins-on-the-40-pin-header}

40Pin 排针每个引脚的默认功能见 [40Pin 排针引脚定义](../../hardware/index.md#40-pin-header)。

### 默认 GPIO 引脚 {#default-gpio-pins}

以下引脚在默认设备树配置下为纯 GPIO 功能，无需修改设备树即可直接使用：

| 物理引脚 | GPIO 名称 | gpiochip | line |
|---|---|---|---|
| 7 | GPIO4_A6 | gpiochip4 | 6 |
| 11 | GPIO4_A4 | gpiochip4 | 4 |
| 13 | GPIO2_C6 | gpiochip2 | 22 |
| 15 | GPIO0_C7 | gpiochip0 | 23 |
| 16 | GPIO0_C6 | gpiochip0 | 22 |
| 18 | GPIO3_A3 | gpiochip3 | 3 |
| 22 | GPIO2_D6 | gpiochip2 | 30 |
| 29 | GPIO2_C0 | gpiochip2 | 16 |
| 31 | GPIO2_B0 | gpiochip2 | 8 |
| 36 | GPIO2_D7 | gpiochip2 | 31 |
| 37 | GPIO2_A6 | gpiochip2 | 6 |
| 38 | GPIO3_A2 | gpiochip3 | 2 |
| 40 | GPIO2_A7 | gpiochip2 | 7 |

### 其他引脚需要修改设备树 {#other-pins-need-a-device-tree-change}

40Pin 上的其他引脚默认被 I2C、SPI、UART、PWM 等外设占用。如需用作 GPIO，需要先在设备树中禁用对应外设。冲突关系详见 SDK 中设备树文件 `tspi-3m-rk3576-40pin.dtsi` 头部的注释。

:::warning 电平
排针信号为 3.3 V，不要把 5 V 信号接到 GPIO 引脚上。
:::

## 安装 {#install}

在 Debian 12 和 Ubuntu 24 上，在开发板终端执行：

```bash
sudo apt update
sudo apt install gpiod libgpiod-dev python3-libgpiod
```

| 包名 | 用途 |
|---|---|
| `gpiod` | 命令行工具（gpiodetect、gpioinfo、gpioget、gpioset 等） |
| `libgpiod-dev` | C 语言开发头文件和库 |
| `python3-libgpiod` | Python 绑定 |

:::note Buildroot
Buildroot 需要在 menuconfig 中勾选后重新编译烧录。具体步骤参考 [Buildroot 添加软件包](../../low-level-dev/buildroot-add-packages.md)。

```text
Target packages → Libraries → Hardware handling → libgpiod
```
:::

## 命令行工具 {#command-line-tools}

以下操作均在开发板终端中执行，示例以 **Pin 31（GPIO2_B0 = gpiochip2 line 8）** 为例。

### gpiodetect：查看控制器 {#gpiodetect-list-the-controllers}

```bash
gpiodetect
```

```text
gpiochip0 [gpio0] (32 lines)
gpiochip1 [gpio1] (32 lines)
gpiochip2 [gpio2] (32 lines)
gpiochip3 [gpio3] (32 lines)
gpiochip4 [gpio4] (32 lines)
gpiochip5 [rk806-gpio] (3 lines)
```

gpiochip0 到 gpiochip4 是 RK3576 的 GPIO 控制器，gpiochip5 是 PMIC（RK806）的 GPIO，一般不操作。

### gpioinfo：查看引脚状态 {#gpioinfo-show-line-state}

```bash
gpioinfo gpiochip2
```

输出示例：

```text
gpiochip2 - 32 lines:
    line   0:      unnamed       unused   input  active-high
    ...
    line   8:      unnamed       unused   input  active-high
    ...
    line  13:      unnamed "vcc5v0-usb20-host" output active-high [used]
    ...
```

- `unused`：引脚空闲，可以使用。
- `[used]`：已被内核驱动占用，无法在用户空间操作。
- 引号中的名称（如 `"vcc5v0-usb20-host"`）是占用该引脚的 consumer 名称。

过滤查看单条线：

```bash
gpioinfo gpiochip2 | grep "line   8"
```

### gpioget：读取电平 {#gpioget-read-the-level}

```bash
gpioget gpiochip2 8
```

输出 `0` 为低电平，`1` 为高电平。

### gpioset：设置电平 {#gpioset-set-the-level}

持续保持（推荐）：

```bash
# 设置高电平并保持，Ctrl+C 退出后释放
gpioset -m signal gpiochip2 8=1
```

设置后立即退出：

```bash
# 设置后立即退出，引脚状态由硬件决定
gpioset gpiochip2 8=1
```

同时设置多个引脚：

```bash
# Pin 31 高电平，Pin 29 低电平
gpioset -m signal gpiochip2 8=1 16=0
```

:::tip
与 sysfs 不同，`gpioset` 不加 `-m signal` 时设置电平后会立即退出。加上 `-m signal` 后会持续保持电平，直到按 Ctrl+C。
:::

### gpiomon：监听边沿事件 {#gpiomon-watch-for-edges}

```bash
# 双边沿（上升和下降）
gpiomon gpiochip2 8

# 仅上升沿
gpiomon -r gpiochip2 8

# 仅下降沿
gpiomon -f gpiochip2 8
```

引脚电平变化时输出：

```text
event:  RISING EDGE offset: 8 timestamp: [    1234.567890123]
event: FALLING EDGE offset: 8 timestamp: [    1234.890123456]
```

按 Ctrl+C 退出监听。

## 下一步 {#next-step}

命令行工具适合快速验证硬件连接，实际项目开发请参考：

| 方向 | 文档 | 适用场景 |
|---|---|---|
| C 语言 | [libgpiod C 编程](libgpiod-c.md) | 嵌入式应用、性能敏感、长期运行 |
| Python | [libgpiod Python 编程](libgpiod-python.md) | 快速原型、脚本自动化、教学 |
