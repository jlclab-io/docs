---
title: libgpiod in Python
sidebar_label: libgpiod in Python
description: Drive the 40-pin header GPIOs of the JLCLab TaishanPi 3M from Python with the libgpiod bindings, with output, input, edge events and several lines.
---

# libgpiod in Python

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: libgpiod Python programming](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/libgpiod-python.html)

Python examples for the GPIOs on the 40-pin header of the JLCLab TaishanPi
3M, using the libgpiod v1 Python bindings. For the numbering of the pins and
the command-line tools, see [GPIO with libgpiod](index.md).

## Prerequisites

| Item | Details |
|---|---|
| System | Debian 12 or Ubuntu 24 |
| Python bindings | `sudo apt install python3-libgpiod` |
| Demo pin | Pin 31 (GPIO2_B0 = gpiochip2 line 8), see the [40-pin header](../../hardware/index.md#40-pin-header) |

## Quick check

```bash
python3 -c "import gpiod; print(gpiod.__version__)"
```

A version number means the bindings are installed. If it reports
`ModuleNotFoundError`:

```bash
sudo apt install python3-libgpiod
```

:::warning Do not install with pip
`pip install gpiod` installs version 2, which is **not compatible** with the
system's libgpiod v1. Install `python3-libgpiod` with `apt`.
:::

## API overview

```text
gpiod.Chip('gpiochipN')       →  open the controller
    ↓
chip.get_line(offset)         →  get one line
chip.get_lines([...])         →  get several lines
    ↓
line.request(...)             →  request it (direction or event type)
    ↓
line.get_value()              →  read
line.set_value(val)           →  write
line.event_wait() / event_read()  →  wait for events
    ↓
line.release()                →  release the line
chip.close()                  →  close the controller
```

:::tip request parameters
| type | Description |
|---|---|
| `gpiod.LINE_REQ_DIR_IN` | Input |
| `gpiod.LINE_REQ_DIR_OUT` | Output |
| `gpiod.LINE_REQ_EV_RISING_EDGE` | Rising edge events |
| `gpiod.LINE_REQ_EV_FALLING_EDGE` | Falling edge events |
| `gpiod.LINE_REQ_EV_BOTH_EDGES` | Both edge events |

| flags | Description |
|---|---|
| `gpiod.LINE_REQ_FLAG_BIAS_PULL_UP` | Internal pull-up |
| `gpiod.LINE_REQ_FLAG_BIAS_PULL_DOWN` | Internal pull-down |
| `gpiod.LINE_REQ_FLAG_OPEN_DRAIN` | Open-drain output |
:::

## Output (blink an LED)

Create `gpio_output.py`:

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# Request as output, initial level 0
line.request(consumer="gpio-output-demo", type=gpiod.LINE_REQ_DIR_OUT, default_val=0)

print("Blinking Pin 31 (GPIO2_B0)...")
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

print("Done")
```

Run:

```bash
sudo python3 gpio_output.py
```

**Output**

```text
Blinking Pin 31 (GPIO2_B0)...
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
Done
```

:::note
With an LED on pin 31 (in series with a 330 Ω resistor to GND), the LED
blinks.
:::

## Input

Create `gpio_input.py`:

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# Request as input with the internal pull-up
line.request(
    consumer="gpio-input-demo",
    type=gpiod.LINE_REQ_DIR_IN,
    flags=gpiod.LINE_REQ_FLAG_BIAS_PULL_UP,
)

print("Reading Pin 31 (GPIO2_B0) level 10 times...")
try:
    for i in range(10):
        val = line.get_value()
        level = "HIGH" if val else "LOW"
        print(f"  [{i+1}] level: {level}")
        time.sleep(1)
finally:
    line.release()
    chip.close()
```

Run:

```bash
sudo python3 gpio_input.py
```

:::note
With the internal pull-up, a floating pin reads HIGH and a pin connected to
GND reads LOW.
:::

## Edge events (interrupts)

Create `gpio_event.py`:

```python
#!/usr/bin/env python3
import gpiod

chip = gpiod.Chip("gpiochip2")
line = chip.get_line(8)  # GPIO2_B0 = Pin 31

# Request both-edge events with the internal pull-up
line.request(
    consumer="gpio-event-demo",
    type=gpiod.LINE_REQ_EV_BOTH_EDGES,
    flags=gpiod.LINE_REQ_FLAG_BIAS_PULL_UP,
)

print("Waiting for edge events on Pin 31 (GPIO2_B0), Ctrl+C to exit...")
try:
    while True:
        # Wait for an event, 5 second timeout
        if line.event_wait(sec=5):
            event = line.event_read()
            edge = "RISING " if event.type == gpiod.LineEvent.RISING_EDGE else "FALLING"
            print(f"  {edge} @ {event.sec}.{event.nsec:09d}")
        else:
            print("  Timeout, still waiting...")
except KeyboardInterrupt:
    print("\nExit")
finally:
    line.release()
    chip.close()
```

Run:

```bash
sudo python3 gpio_event.py
```

:::note
Connect pin 31 to GND and release it; the terminal prints the edge events
with timestamps.
:::

## Several lines at once

Create `gpio_multi.py`:

```python
#!/usr/bin/env python3
import gpiod
import time

chip = gpiod.Chip("gpiochip2")

# Get both lines: Pin 31 (line 8) and Pin 29 (line 16)
lines = chip.get_lines([8, 16])

# Request both as outputs
lines.request(consumer="gpio-multi-demo", type=gpiod.LINE_REQ_DIR_OUT, default_vals=[0, 0])

print("Blinking Pin 31 and Pin 29 alternately...")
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

print("Done")
```

Run:

```bash
sudo python3 gpio_multi.py
```

## Troubleshooting

:::warning Permission denied
GPIO access needs root:

```bash
sudo python3 your_script.py
```

Or add the user to the `gpio` group (log in again afterwards):

```bash
sudo usermod -aG gpio $USER
```
:::

:::warning ModuleNotFoundError: No module named 'gpiod'
```bash
sudo apt install python3-libgpiod
```

The package name is `python3-libgpiod`, not `python3-gpiod`.
:::

:::warning Device or resource busy
Another program or a kernel driver holds the pin. To check:

```bash
gpioinfo gpiochip2 | grep "line   8"
```

If it shows `[used]`, stop the program that holds the pin, or disable the
peripheral in the device tree.
:::

**event_wait always times out?**

Check the wiring. Test with the command-line tool first:

```bash
sudo gpiomon gpiochip2 8
```

If the command-line tool sees no events either, the problem is in the
hardware (loose wiring, pin in use and so on).

## References

- libgpiod Python bindings source: [https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/tree/bindings/python](https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/tree/bindings/python)
- libgpiod repository: [https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/](https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/)
