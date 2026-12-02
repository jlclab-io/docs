---
title: GPIO with libgpiod
sidebar_label: GPIO with libgpiod
description: Find the gpiochip and line numbers of the 40-pin header GPIOs on the JLCLab TaishanPi 3M and drive them with the libgpiod command-line tools.
---

# GPIO with libgpiod

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24, Buildroot). Not tested on Armbian. Source: [LCKFB wiki: GPIO and libgpiod guide](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod.html)

libgpiod is the Linux user space library for GPIO, built on the kernel's
GPIO character device interface (`/dev/gpiochipN`). This page shows how the
40-pin header GPIOs of the JLCLab TaishanPi 3M map to gpiochip and line
numbers and how to use the command-line tools. For programs, see
[libgpiod in C](libgpiod-c.md) and [libgpiod in Python](libgpiod-python.md).

The examples on these pages use the libgpiod v1 API and tools.

## Why libgpiod and not sysfs

Since Linux 4.8 the GPIO sysfs interface (`/sys/class/gpio/`) is deprecated.
libgpiod is the recommended replacement:

| Feature | sysfs (deprecated) | libgpiod |
|---|---|---|
| Event monitoring (interrupts) | Needs a poll on a file | Built in |
| Several lines at once | One by one | Bulk operations |
| Thread safe | No | Yes |
| Leftover files | Yes | No |
| Kernel version | Any | 4.8 or later |

## GPIO numbering

The RK3576 has 5 GPIO controllers (gpio0 to gpio4) with 32 pins each, named
A0 to A7, B0 to B7, C0 to C7 and D0 to D7.

Formula: **line number = bank number x 8 + pin number**

| Bank letter | Bank number |
|---|---|
| A | 0 |
| B | 1 |
| C | 2 |
| D | 3 |

Examples:

| GPIO name | gpiochip | line | Calculation |
|---|---|---|---|
| GPIO2_B0 (pin 31) | gpiochip2 | 8 | 1 x 8 + 0 = 8 |
| GPIO0_C7 (pin 15) | gpiochip0 | 23 | 2 x 8 + 7 = 23 |
| GPIO4_A6 (pin 7) | gpiochip4 | 6 | 0 x 8 + 6 = 6 |

The controller number is the digit after `GPIO`, so GPIO2_B0 is on
gpiochip2.

## GPIO pins on the 40-pin header

For the default function of every header pin, see the
[40-pin header pinout](../../hardware/index.md#40-pin-header).

### Default GPIO pins

With the default device tree these pins are plain GPIOs and can be used
without changing the device tree:

| Physical pin | GPIO name | gpiochip | line |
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

### Other pins need a device tree change

The other header pins are used by I2C, SPI, UART, PWM and other peripherals
by default. To use one as a GPIO, disable the peripheral in the device tree
first. The conflicts are listed in the comment at the top of the device tree
file `tspi-3m-rk3576-40pin.dtsi` in the SDK.

:::warning Logic level
The header signals are 3.3 V. Do not connect 5 V signals to the GPIO pins.
:::

## Install

On Debian 12 and Ubuntu 24, run on the board:

```bash
sudo apt update
sudo apt install gpiod libgpiod-dev python3-libgpiod
```

| Package | Purpose |
|---|---|
| `gpiod` | Command-line tools (gpiodetect, gpioinfo, gpioget, gpioset and others) |
| `libgpiod-dev` | C headers and library |
| `python3-libgpiod` | Python bindings |

:::note Buildroot
On Buildroot, select the package in menuconfig, then rebuild and flash. For
the steps, see [Add packages to Buildroot](../../low-level-dev/buildroot-add-packages.md).

```text
Target packages → Libraries → Hardware handling → libgpiod
```
:::

## Command-line tools

Run these on the board. The examples use **pin 31 (GPIO2_B0 = gpiochip2
line 8)**.

### gpiodetect: list the controllers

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

gpiochip0 to gpiochip4 are the RK3576 GPIO controllers. gpiochip5 is the GPIO
of the PMIC (RK806); leave it alone.

### gpioinfo: show line state

```bash
gpioinfo gpiochip2
```

Example output:

```text
gpiochip2 - 32 lines:
    line   0:      unnamed       unused   input  active-high
    ...
    line   8:      unnamed       unused   input  active-high
    ...
    line  13:      unnamed "vcc5v0-usb20-host" output active-high [used]
    ...
```

- `unused`: the line is free to use.
- `[used]`: a kernel driver holds the line; it cannot be used from user space.
- The quoted name (such as `"vcc5v0-usb20-host"`) is the consumer that holds
  the line.

Show a single line:

```bash
gpioinfo gpiochip2 | grep "line   8"
```

### gpioget: read the level

```bash
gpioget gpiochip2 8
```

`0` is low, `1` is high.

### gpioset: set the level

Set and hold (recommended):

```bash
# Set high and hold; Ctrl+C exits and releases the line
gpioset -m signal gpiochip2 8=1
```

Set and exit right away:

```bash
# Exits immediately after setting; the pin state is then up to the hardware
gpioset gpiochip2 8=1
```

Set several pins at once:

```bash
# Pin 31 high, pin 29 low
gpioset -m signal gpiochip2 8=1 16=0
```

:::tip
Unlike sysfs, `gpioset` without `-m signal` exits right after setting the
level. With `-m signal` it holds the level until Ctrl+C.
:::

### gpiomon: watch for edges

```bash
# Both edges (rising and falling)
gpiomon gpiochip2 8

# Rising edge only
gpiomon -r gpiochip2 8

# Falling edge only
gpiomon -f gpiochip2 8
```

When the level changes it prints:

```text
event:  RISING EDGE offset: 8 timestamp: [    1234.567890123]
event: FALLING EDGE offset: 8 timestamp: [    1234.890123456]
```

Press Ctrl+C to stop.

## Next step

The command-line tools are for quick hardware checks. For programs:

| Language | Page | Use |
|---|---|---|
| C | [libgpiod in C](libgpiod-c.md) | Embedded applications, performance-sensitive or long-running |
| Python | [libgpiod in Python](libgpiod-python.md) | Quick prototypes, scripts, teaching |
