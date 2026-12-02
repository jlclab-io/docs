---
title: libgpiod in C
sidebar_label: libgpiod in C
description: Drive the 40-pin header GPIOs of the JLCLab TaishanPi 3M from C with libgpiod, with output, input, edge events, several lines and cross compilation.
---

# libgpiod in C

**Applies to:** LCKFB vendor images (Debian 12, Ubuntu 24). Not tested on Armbian. Source: [LCKFB wiki: libgpiod C programming](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/gpio-libgpiod/libgpiod-c.html)

C examples for the GPIOs on the 40-pin header of the JLCLab TaishanPi 3M,
using the libgpiod v1 API. For the numbering of the pins and the command-line
tools, see [GPIO with libgpiod](index.md).

## Prerequisites

| Item | Details |
|---|---|
| System | Debian 12 or Ubuntu 24 |
| Development library | `sudo apt install libgpiod-dev` |
| Demo pin | Pin 31 (GPIO2_B0 = gpiochip2 line 8), see the [40-pin header](../../hardware/index.md#40-pin-header) |

:::tip Building
The examples are compiled and run on the board itself (native build). For
cross compilation, see [Cross compilation](#cross-compilation) at the end of
this page.
:::

## API overview

The core objects and the basic flow:

```text
gpiod_chip_open_by_name()     →  get the chip
    ↓
gpiod_chip_get_line()         →  get the line
    ↓
gpiod_line_request_output()   →  request it (with a direction)
gpiod_line_request_input()
    ↓
gpiod_line_set_value()        →  read or write
gpiod_line_get_value()
    ↓
gpiod_line_release()          →  release
gpiod_chip_close()            →  close
```

| Object | Description |
|---|---|
| `struct gpiod_chip` | GPIO controller, matches `/dev/gpiochipN` |
| `struct gpiod_line` | A single GPIO line |
| `struct gpiod_line_bulk` | A set of lines for bulk operations |

## Output (blink an LED)

Create `gpio_output.c`:

```c
#include <gpiod.h>
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    struct gpiod_chip *chip;
    struct gpiod_line *line;

    chip = gpiod_chip_open_by_name("gpiochip2");
    if (!chip) {
        perror("gpiod_chip_open_by_name");
        return 1;
    }

    line = gpiod_chip_get_line(chip, 8);
    if (!line) {
        perror("gpiod_chip_get_line");
        gpiod_chip_close(chip);
        return 1;
    }

    /* Request as output, initial level 0 (low) */
    if (gpiod_line_request_output(line, "gpio-output-demo", 0) < 0) {
        perror("gpiod_line_request_output");
        gpiod_chip_close(chip);
        return 1;
    }

    printf("Blinking Pin 31 (GPIO2_B0)...\n");
    for (int i = 0; i < 5; i++) {
        gpiod_line_set_value(line, 1);
        printf("  HIGH\n");
        usleep(500000);

        gpiod_line_set_value(line, 0);
        printf("  LOW\n");
        usleep(500000);
    }

    gpiod_line_release(line);
    gpiod_chip_close(chip);
    printf("Done\n");
    return 0;
}
```

Build and run:

```bash
gcc gpio_output.c -o gpio_output -lgpiod
sudo ./gpio_output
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

Create `gpio_input.c`:

```c
#include <gpiod.h>
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    struct gpiod_chip *chip;
    struct gpiod_line *line;

    chip = gpiod_chip_open_by_name("gpiochip2");
    if (!chip) {
        perror("gpiod_chip_open_by_name");
        return 1;
    }

    line = gpiod_chip_get_line(chip, 8);
    if (!line) {
        perror("gpiod_chip_get_line");
        gpiod_chip_close(chip);
        return 1;
    }

    /* Request as input with the internal pull-up */
    if (gpiod_line_request_input_flags(line, "gpio-input-demo",
                                       GPIOD_LINE_REQUEST_FLAG_BIAS_PULL_UP) < 0) {
        perror("gpiod_line_request_input_flags");
        gpiod_chip_close(chip);
        return 1;
    }

    printf("Reading Pin 31 (GPIO2_B0) level 10 times...\n");
    for (int i = 0; i < 10; i++) {
        int val = gpiod_line_get_value(line);
        printf("  [%d] level: %s\n", i + 1, val ? "HIGH" : "LOW");
        sleep(1);
    }

    gpiod_line_release(line);
    gpiod_chip_close(chip);
    return 0;
}
```

Build and run:

```bash
gcc gpio_input.c -o gpio_input -lgpiod
sudo ./gpio_input
```

:::note
With the internal pull-up, a floating pin reads HIGH (1) and a pin connected
to GND reads LOW (0).
:::

:::tip Request functions
| Function | Direction | Bias |
|---|---|---|
| `gpiod_line_request_input()` | Input | None |
| `gpiod_line_request_input_flags()` | Input | Pull-up or pull-down can be set |
| `gpiod_line_request_output()` | Output | None |
| `gpiod_line_request_output_flags()` | Output | Open drain and others can be set |

Common flags:

- `GPIOD_LINE_REQUEST_FLAG_BIAS_PULL_UP`: internal pull-up
- `GPIOD_LINE_REQUEST_FLAG_BIAS_PULL_DOWN`: internal pull-down
- `GPIOD_LINE_REQUEST_FLAG_OPEN_DRAIN`: open-drain output
:::

## Edge events (interrupts)

Edge detection is libgpiod's main advantage over sysfs: no polling, the
kernel notifies user space when the level changes.

Create `gpio_event.c`:

```c
#include <gpiod.h>
#include <stdio.h>

int main(void)
{
    struct gpiod_chip *chip;
    struct gpiod_line *line;
    struct gpiod_line_event event;
    struct timespec timeout = { 5, 0 };  /* 5 second timeout */

    chip = gpiod_chip_open_by_name("gpiochip2");
    if (!chip) {
        perror("gpiod_chip_open_by_name");
        return 1;
    }

    line = gpiod_chip_get_line(chip, 8);
    if (!line) {
        perror("gpiod_chip_get_line");
        gpiod_chip_close(chip);
        return 1;
    }

    /* Request both-edge events with the internal pull-up */
    if (gpiod_line_request_both_edges_events_flags(line, "gpio-event-demo",
                                                   GPIOD_LINE_REQUEST_FLAG_BIAS_PULL_UP) < 0) {
        perror("gpiod_line_request_both_edges_events_flags");
        gpiod_chip_close(chip);
        return 1;
    }

    printf("Waiting for edge events on Pin 31 (GPIO2_B0) (5 s timeout)...\n");

    while (1) {
        int ret = gpiod_line_event_wait(line, &timeout);
        if (ret < 0) {
            perror("gpiod_line_event_wait");
            break;
        }
        if (ret == 0) {
            printf("  Timeout, still waiting...\n");
            continue;
        }

        /* Read the event */
        if (gpiod_line_event_read(line, &event) < 0) {
            perror("gpiod_line_event_read");
            break;
        }

        printf("  %s @ %ld.%09ld\n",
               event.event_type == GPIOD_LINE_EVENT_RISING_EDGE ? "RISING " : "FALLING",
               event.ts.tv_sec, event.ts.tv_nsec);
    }

    gpiod_line_release(line);
    gpiod_chip_close(chip);
    return 0;
}
```

Build and run:

```bash
gcc gpio_event.c -o gpio_event -lgpiod
sudo ./gpio_event
```

:::note
The program blocks while waiting. Connect pin 31 to GND and release it; the
terminal prints the edge events with timestamps.
:::

:::tip Event request functions
| Function | Edges |
|---|---|
| `gpiod_line_request_rising_edge_events()` | Rising only |
| `gpiod_line_request_falling_edge_events()` | Falling only |
| `gpiod_line_request_both_edges_events()` | Both |
| `gpiod_line_request_both_edges_events_flags()` | Both, with flags |
:::

## Several lines at once

`gpiod_line_bulk` controls several lines in one operation, for GPIOs that
must change together.

Create `gpio_multi.c`:

```c
#include <gpiod.h>
#include <stdio.h>
#include <unistd.h>

int main(void)
{
    struct gpiod_chip *chip;
    struct gpiod_line_bulk bulk;
    struct gpiod_line *line8, *line16;
    int values[2];

    chip = gpiod_chip_open_by_name("gpiochip2");
    if (!chip) {
        perror("gpiod_chip_open_by_name");
        return 1;
    }

    /* Pin 31 (GPIO2_B0 = line 8) and Pin 29 (GPIO2_C0 = line 16) */
    line8 = gpiod_chip_get_line(chip, 8);
    line16 = gpiod_chip_get_line(chip, 16);
    if (!line8 || !line16) {
        perror("gpiod_chip_get_line");
        gpiod_chip_close(chip);
        return 1;
    }

    gpiod_line_bulk_init(&bulk);
    gpiod_line_bulk_add(&bulk, line8);
    gpiod_line_bulk_add(&bulk, line16);

    /* Request both as outputs, initial level 0 */
    int defaults[] = {0, 0};
    if (gpiod_line_request_bulk_output(&bulk, "gpio-multi-demo", defaults) < 0) {
        perror("gpiod_line_request_bulk_output");
        gpiod_chip_close(chip);
        return 1;
    }

    /* Blink the two pins alternately */
    printf("Blinking Pin 31 and Pin 29 alternately...\n");
    for (int i = 0; i < 10; i++) {
        values[0] = (i % 2 == 0) ? 1 : 0;
        values[1] = (i % 2 == 0) ? 0 : 1;
        gpiod_line_set_value_bulk(&bulk, values);
        usleep(300000);
    }

    gpiod_line_release_bulk(&bulk);
    gpiod_chip_close(chip);
    printf("Done\n");
    return 0;
}
```

Build and run:

```bash
gcc gpio_multi.c -o gpio_multi -lgpiod
sudo ./gpio_multi
```

## Cross compilation

:::tip
For small libgpiod programs, building on the board is the easiest way; the
board is fast enough. Cross compilation suits automated build pipelines.
:::

### Option 1: apt cross packages (recommended)

```bash
# Run on an Ubuntu x86_64 host
sudo dpkg --add-architecture arm64
sudo apt update
sudo apt install gcc-aarch64-linux-gnu libgpiod-dev:arm64

# Build
aarch64-linux-gnu-gcc gpio_output.c -o gpio_output -lgpiod

# Copy to the board and run it there
scp gpio_output root@<board IP>:/root/
```

### Option 2: SDK toolchain

```bash
# SDK toolchain path
# TaishanPi-3-Linux/prebuilts/gcc/linux-x86/aarch64/
#   gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/
#   aarch64-none-linux-gnu-gcc

# The SDK sysroot has no libgpiod; copy it from the board
mkdir -p /tmp/gpiod-sysroot/usr/{include,lib}
scp root@<board IP>:/usr/include/gpiod.h /tmp/gpiod-sysroot/usr/include/
scp root@<board IP>:/usr/lib/aarch64-linux-gnu/libgpiod.* \
    /tmp/gpiod-sysroot/usr/lib/

# Build
export SDK=~/TaishanPi-3-Linux
export CC=$SDK/prebuilts/gcc/linux-x86/aarch64/gcc-arm-10.3-2021.07-x86_64-aarch64-none-linux-gnu/bin/aarch64-none-linux-gnu-gcc

$CC gpio_output.c -o gpio_output \
    -I/tmp/gpiod-sysroot/usr/include \
    -L/tmp/gpiod-sysroot/usr/lib \
    -lgpiod
```

## Troubleshooting

:::warning Permission denied
GPIO access needs root; run with `sudo`. Or add the user to the `gpio` group
(log in again afterwards):

```bash
sudo usermod -aG gpio $USER
```
:::

:::warning Device or resource busy
Another program or a kernel driver holds the pin. To check:

```bash
gpioinfo gpiochip2 | grep "line   8"
```

If it shows `[used]`, a kernel driver holds the pin; disable that function in
the device tree.
:::

:::warning gpiod.h not found
```bash
sudo apt install libgpiod-dev
```
:::

## References

- libgpiod repository: [https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/](https://git.kernel.org/pub/scm/libs/libgpiod/libgpiod.git/)
- Kernel GPIO documentation: the `Documentation/gpio/` directory
