---
title: libgpiod Python 编程
sidebar_label: libgpiod Python 编程
description: 用 Python 和 libgpiod 绑定操作 JLCLab TaishanPi 3M 40Pin 排针上的 GPIO：输出、输入、边沿事件和多线操作。
---

# libgpiod Python 编程 {#libgpiod-in-python}

**适用于：** LCKFB 厂商镜像（Debian 12、Ubuntu 24）。未在 Armbian 上公开测试。来源：[LCKFB wiki：libgpiod Python 编程](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/libgpiod-python.html)

本文用 libgpiod v1 的 Python 绑定给出操作 JLCLab TaishanPi 3M 40Pin 排针 GPIO 的示例。引脚编号和命令行工具见[使用 libgpiod 操作 GPIO](index.md)。

## 前置条件 {#prerequisites}

| 条件 | 说明 |
|---|---|
| 系统 | Debian 12 或 Ubuntu 24 |
| Python 绑定 | `sudo apt install python3-libgpiod` |
| 演示引脚 | Pin 31（GPIO2_B0 = gpiochip2 line 8），见 [40Pin 排针](../../hardware/index.md#40-pin-header) |

## 快速验证 {#quick-check}

```bash
python3 -c "import gpiod; print(gpiod.__version__)"
```

正常输出版本号即可。如果报 `ModuleNotFoundError`：

```bash
sudo apt install python3-libgpiod
```

:::warning 不要用 pip 安装
`pip install gpiod` 安装的是 v2 版本，与系统的 libgpiod v1 **不兼容**。请使用 `apt` 安装 `python3-libgpiod`。
:::

## API 概览 {#api-overview}

```text
gpiod.Chip('gpiochipN')       →  打开控制器
    ↓
chip.get_line(offset)         →  获取单条线
chip.get_lines([...])         →  获取多条线
    ↓
line.request(...)             →  申请使用（指定方向/事件类型）
    ↓
line.get_value()              →  读取
line.set_value(val)           →  写入
line.event_wait() / event_read()  →  事件监听
    ↓
line.release()                →  释放线
chip.close()                  →  关闭控制器
```

:::tip request 参数速查
| type 参数 | 说明 |
|---|---|
| `gpiod.LINE_REQ_DIR_IN` | 输入 |
| `gpiod.LINE_REQ_DIR_OUT` | 输出 |
| `gpiod.LINE_REQ_EV_RISING_EDGE` | 监听上升沿 |
| `gpiod.LINE_REQ_EV_FALLING_EDGE` | 监听下降沿 |
| `gpiod.LINE_REQ_EV_BOTH_EDGES` | 监听双边沿 |

| flags 参数 | 说明 |
|---|---|
| `gpiod.LINE_REQ_FLAG_BIAS_PULL_UP` | 内部上拉 |
| `gpiod.LINE_REQ_FLAG_BIAS_PULL_DOWN` | 内部下拉 |
| `gpiod.LINE_REQ_FLAG_OPEN_DRAIN` | 开漏输出 |
:::

## 输出控制（点灯） {#output-blink-an-led}

创建文件 `gpio_output.py`：

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# 申请为输出，初始电平为 0
line.request(consumer="gpio-output-demo", type=gpiod.LINE_REQ_DIR_OUT, default_val=0)

print("开始闪烁 Pin 31 (GPIO2_B0)...")
try:
    for i in range(5):
        line.set_value(1)
        print("  HIGH")
        time.sleep(0.5)

        line.set_value(0)
        print("  LOW")
        time.sleep(0.5)
finally:
    line.release()
    chip.close()

print("完成")
```

运行：

```bash
sudo python3 gpio_output.py
```

**运行输出**

```text
开始闪烁 Pin 31 (GPIO2_B0)...
  HIGH
  LOW
  HIGH
  LOW
  HIGH
  LOW
  HIGH
  LOW
  HIGH
  LOW
完成
```

:::note
如果 Pin 31 外接了 LED（串联 330Ω 限流电阻到 GND），可以看到 LED 闪烁。
:::

## 输入读取 {#input}

创建文件 `gpio_input.py`：

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# 申请为输入，启用内部上拉
line.request(
    consumer="gpio-input-demo",
    type=gpiod.LINE_REQ_DIR_IN,
    flags=gpiod.LINE_REQ_FLAG_BIAS_PULL_UP,
)

print("读取 Pin 31 (GPIO2_B0) 电平，共 10 次...")
try:
    for i in range(10):
        val = line.get_value()
        level = "HIGH" if val else "LOW"
        print(f"  [{i+1}] 电平: {level}")
        time.sleep(1)
finally:
    line.release()
    chip.close()
```

运行：

```bash
sudo python3 gpio_input.py
```

:::note
配置了内部上拉，引脚悬空时读到 HIGH，接 GND 后读到 LOW。
:::

## 边沿事件检测（中断） {#edge-events-interrupts}

创建文件 `gpio_event.py`：

```python
#!/usr/bin/env python3
import gpiod

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# 申请双边沿事件监听，启用内部上拉
line.request(
    consumer="gpio-event-demo",
    type=gpiod.LINE_REQ_EV_BOTH_EDGES,
    flags=gpiod.LINE_REQ_FLAG_BIAS_PULL_UP,
)

print("等待 Pin 31 (GPIO2_B0) 边沿事件，按 Ctrl+C 退出...")
try:
    while True:
        # 等待事件，超时 5 秒
        if line.event_wait(sec=5):
            event = line.event_read()
            edge = "RISING " if event.type == gpiod.LineEvent.RISING_EDGE else "FALLING"
            print(f"  {edge} @ {event.sec}.{event.nsec:09d}")
        else:
            print("  超时，继续等待...")
except KeyboardInterrupt:
    print("\n退出")
finally:
    line.release()
    chip.close()
```

运行：

```bash
sudo python3 gpio_event.py
```

:::note
将 Pin 31 接 GND 再松开，终端会打印边沿事件和时间戳。
:::

## 同时操作多条线 {#several-lines-at-once}

创建文件 `gpio_multi.py`：

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")

# 批量获取：Pin 31 (line 8) 和 Pin 29 (line 16)
lines = chip.get_lines([8, 16])

# 批量申请为输出
lines.request(consumer="gpio-multi-demo", type=gpiod.LINE_REQ_DIR_OUT, default_vals=[0, 0])

print("交替闪烁 Pin 31 和 Pin 29...")
try:
    for i in range(10):
        if i % 2 == 0:
            lines.set_values([1, 0])
        else:
            lines.set_values([0, 1])
        time.sleep(0.3)
finally:
    lines.release()
    chip.close()

print("完成")
```

运行：

```bash
sudo python3 gpio_multi.py
```

## 常见问题 {#troubleshooting}

:::warning Permission denied
GPIO 操作需要 root 权限：

```bash
sudo python3 your_script.py
```

或者将用户加入 `gpio` 组（需重新登录）：

```bash
sudo usermod -aG gpio $USER
```
:::

:::warning ModuleNotFoundError: No module named 'gpiod'
```bash
sudo apt install python3-libgpiod
```

注意包名是 `python3-libgpiod`，不是 `python3-gpiod`。
:::

:::warning Device or resource busy
引脚被其他程序或内核驱动占用。排查：

```bash
gpioinfo gpiochip2 | grep "line   8"
```

如果显示 `[used]`，需要先停止占用该引脚的程序，或在设备树中禁用对应外设。
:::

**event_wait 一直超时？**

确认硬件接线正确。可以先用命令行工具验证：

```bash
sudo gpiomon gpiochip2 8
```

如果命令行工具也收不到事件，说明是硬件问题（接线松动、引脚被占用等）。

## 参考资料 {#references}

- libgpiod Python 绑定源码：[https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/tree/bindings/python](https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/tree/bindings/python)
- libgpiod 官方仓库：[https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/](https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/)
