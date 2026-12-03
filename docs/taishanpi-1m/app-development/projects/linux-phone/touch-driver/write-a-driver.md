---
title: Write a simulated touch driver
sidebar_label: Simulated touch driver
description: Build a minimal I2C input driver for the TaishanPi 1M that reports random touch points, and walk through the input API it uses.
---

# Write a simulated touch driver

**Applies to:** LCKFB Linux and Android SDKs (kernel); the module test uses the LCKFB Android image · **Source:** [LCKFB wiki: Part 6, touch driver](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html)

Second page of the [touch driver](./index.md) part of the Linux phone project for the JLCLab TaishanPi 1M. `gt9xx.c` is cluttered by compatibility code and macros, so instead of reading it, write a touch driver from scratch: first a simulated driver that reports random touches on a timer (this page), then one that reads the GT9271 panel ([next page](./gt9271-driver.md)).

## Create the driver

Create a directory under `SDK/kernel/drivers/input/touchscreen` (any directory works as long as the Makefiles point to it):

```
kernel/drivers/input/touchscreen$ mkdir my_touch/
```

```
cd my_touch
```

```
touch my_touch.c
```

Driver code for `my_touch.c`:

```
#include <linux/kernel.h>
#include <linux/hrtimer.h>
#include <linux/i2c.h>
#include <linux/input.h>
#include <linux/module.h>
#include <linux/delay.h>
#include <linux/i2c.h>
#include <linux/proc_fs.h>
#include <linux/string.h>
#include <linux/uaccess.h>
#include <linux/vmalloc.h>
#include <linux/interrupt.h>
#include <linux/io.h>
#include <linux/of_gpio.h>
#include <linux/gpio.h>
#include <linux/slab.h>
#include <linux/timer.h>
#include <linux/input/mt.h>
#include <linux/random.h>

#if 1
#define MY_DEBUG(fmt,arg...)  printk("MY_TOUCH:%s %d "fmt"",__FUNCTION__,__LINE__,##arg);
#else
#define MY_DEBUG(fmt,arg...)
#endif
struct input_dev *input_dev;

static struct timer_list my_timer;

void my_timer_callback(struct timer_list *timer)
{
    unsigned int x, y;  // unsigned integers x and y
    static bool isDown = false;  // static bool isDown, initialised to false

    // random x, modulo gives a value in [0, 1279]
    get_random_bytes(&x, sizeof(x));
    x %= 1280;

    // random y
    get_random_bytes(&y, sizeof(y));
    y %= 800;

    // debug output: isDown, x and y
    MY_DEBUG("isDown:%d x:%d y:%d!\n", isDown, x, y);

    // select the touch slot
    input_mt_slot(input_dev, 0);

    // report the slot state; MT_TOOL_FINGER means a finger, isDown whether it is pressed
    input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, isDown);

    // toggle isDown to simulate press and release
    isDown = !isDown;

    // report the absolute position x, y
    input_report_abs(input_dev, ABS_MT_POSITION_X, x);
    input_report_abs(input_dev, ABS_MT_POSITION_Y, y);

    // report pointer emulation
    input_mt_report_pointer_emulation(input_dev, true);

    // sync the input events
    input_sync(input_dev);

    // re-arm the timer
    mod_timer(timer, jiffies + msecs_to_jiffies(200));
}

static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    int ret;

    // debug output
    MY_DEBUG("locat");

    // allocate the input device
    input_dev = devm_input_allocate_device(&client->dev);
    if (!input_dev) {
        dev_err(&client->dev, "Failed to allocate input device.\n");
        return -ENOMEM;
    }

    // set the input device name and bus type
    input_dev->name = "my touch screen";
    input_dev->id.bustype = BUS_I2C;

    /* set the maximum touch x and y */
    input_set_abs_params(input_dev, ABS_MT_POSITION_X, 0, 1280, 0, 0);
    input_set_abs_params(input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);

    // initialise the multi-touch slots
    ret = input_mt_init_slots(input_dev, 5, INPUT_MT_DIRECT);
    if (ret) {
        dev_err(&client->dev, "Input mt init error\n");
        return ret;
    }

    // register the input device
    ret = input_register_device(input_dev);
    if (ret)
        return ret;

    // initialise the timer
    timer_setup(&my_timer, my_timer_callback, 0);

    // arm the timer: first trigger after 5 seconds
    mod_timer(&my_timer, jiffies + msecs_to_jiffies(5000));

    return 0;
}

static int my_touch_ts_remove(struct i2c_client *client)
{
    MY_DEBUG("locat");
    return 0;
}

static const struct of_device_id my_touch_of_match[] = {
    { .compatible = "my,touch", },
    { /* sentinel */ }
};
MODULE_DEVICE_TABLE(of, my_touch_of_match);

static struct i2c_driver my_touch_ts_driver = {
    .probe      = my_touch_ts_probe,
    .remove     = my_touch_ts_remove,
    .driver = {
        .name     = "my-touch",
     .of_match_table = of_match_ptr(my_touch_of_match),
    },
};

static int __init my_ts_init(void)
{
    MY_DEBUG("locat");
    return i2c_add_driver(&my_touch_ts_driver);
}

static void __exit my_ts_exit(void)
{
    MY_DEBUG("locat");
    i2c_del_driver(&my_touch_ts_driver);
}

module_init(my_ts_init);
module_exit(my_ts_exit);

MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("My touch driver");
MODULE_AUTHOR("wucaicheng@qq.com");
```

Add a Makefile in `my_touch/`:

```
# obj-m builds a .ko module, obj-y builds into the kernel
obj-y        += my_touch.o
```

In the Makefile of the `touchscreen` directory, disable gt9xx (so it does not interfere) and add `my_touch`:

```
# obj-n: disable gt9xx so it does not interfere
obj-n                               += gt9xx/
# obj-y: build our my_touch
obj-y                               += my_touch/
```

Add the simulated device to `&i2c1` in `SDK\kernel\arch\arm64\boot\dts\rockchip\tspi-rk3566-dsi-v10.dtsi`:

```
    myts@5d {
        compatible = "my,touch";
        reg = <0x5d>;
        tp-size = <89>;
        max-x = <1280>;
        max-y = <800>;
        touch-gpio = <&gpio1 RK_PA0 IRQ_TYPE_LEVEL_LOW>;
        reset-gpio = <&gpio1 RK_PA1 GPIO_ACTIVE_HIGH>;
    };
```

### Patch

Cloud drive path ([Downloads](../../../../downloads.md)): `百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`代码补丁`->`my_touch_patch.zip`.

## Test

### Built into the kernel

With `obj-y` in `my_touch/Makefile` the driver is built into the kernel. Rebuild the kernel and flash only the boot image, see [SDK build](../sdk-build.md).

### Built as a module

Flashing boot is easy with eMMC. Without eMMC, build a `.ko` and load it on the board. Change `my_touch/Makefile` to `obj-m`:

```
# obj-m builds a .ko module, obj-y builds into the kernel
obj-m        += my_touch.o
```

Build only this driver; on success it produces `my_touch.ko`:

```
kernel$ make ARCH=arm64 -C . M=./drivers/input/touchscreen/my_touch
```

- `ARCH=arm64`: target architecture, 64-bit ARM.
- `-C .`: the kernel source is the current directory.
- `M=./drivers/input/touchscreen/my_touch/`: relative path of the module to build.

### Load my_touch.ko

Push the module to the board with adb (the path is the wiki author's Samba share of the Android 11 SDK):

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\kernel\drivers\input\touchscreen\my_touch\my_touch.ko /vendor/lib/modules
```

- `adb root`: gets root, needed to write `/vendor/lib/modules` on some devices.
- `adb remount`: remounts the file systems read-write.
- `adb push <local path> <target path>`: copies `my_touch.ko` to `/vendor/lib/modules` on the device.

Open `adb shell` and load the driver:

```
rk3566_tspi:/ # insmod /vendor/lib/modules/my_touch.ko
```

Check that it loaded:

```
rk3566_tspi:/ # lsmod
Module                  Size  Used by
my_touch               16384  0
bcmdhd               1175552  0
```

`dmesg | grep "MY_TOUCH"` then shows the simulated driver reporting data, for example:

```
[ 4553.327953] MY_TOUCH:my_timer_callback 44 isDown:0 x:512 y:176!
[ 4553.531300] MY_TOUCH:my_timer_callback 44 isDown:1 x:274 y:577!
```

On the screen, touch points appear at random positions.

## Driver framework

The minimal framework with everything else removed, with comments:

```
/*
 * The headers were copied from the gt9xx driver; add more when something is missing.
 * They provide the functions and macros the driver needs.
 */
#include <linux/kernel.h>       // common kernel macros and functions
#include <linux/hrtimer.h>      // high-resolution timers
#include <linux/i2c.h>          // I2C bus support
#include <linux/input.h>        // input device support
#include <linux/module.h>       // module support
#include <linux/delay.h>        // delay functions
#include <linux/proc_fs.h>      // /proc file system support
#include <linux/string.h>       // string operations
#include <linux/uaccess.h>      // user space access
#include <linux/vmalloc.h>      // virtual memory allocation
#include <linux/interrupt.h>    // interrupt handling
#include <linux/io.h>           // IO access
#include <linux/of_gpio.h>      // Open Firmware GPIO support
#include <linux/gpio.h>         // GPIO operations
#include <linux/slab.h>         // memory allocation (kmalloc, kfree)

/*
 * A small print wrapper that adds the function name and line number.
 * With #if 1, MY_DEBUG prints through printk.
 */
#if 1
#define MY_DEBUG(fmt,arg...)  printk("MY_TOUCH:%s %d "fmt"",__FUNCTION__,__LINE__,##arg);
#else
#define MY_DEBUG(fmt,arg...)  // with #if 0, MY_DEBUG does nothing
#endif

/*
 * Probe function
 * Called when a matching device is found on the I2C bus.
 */
static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    MY_DEBUG("probe");  // debug output
    return 0;           // 0 means success
}

/*
 * Remove function
 * Called when the I2C device is removed.
 */
static int my_touch_ts_remove(struct i2c_client *client)
{
    MY_DEBUG("remove"); // debug output
    return 0;           // 0 means success
}

/*
 * Match table
 * Matches device tree nodes.
 */
static const struct of_device_id my_touch_of_match[] = {
    { .compatible = "my,touch", },  // compatible string of the device tree node
    { /* sentinel */ }              // end of list
};
MODULE_DEVICE_TABLE(of, my_touch_of_match); // register the match table

/*
 * I2C driver structure
 * Basic information about the driver.
 */
static struct i2c_driver my_touch_ts_driver = {
    .probe      = my_touch_ts_probe,   // probe: detect and initialise the device
    .remove     = my_touch_ts_remove,  // remove: clean up the device
    .driver = {
        .name     = "my-touch",         // driver name
        .of_match_table = of_match_ptr(my_touch_of_match), // device tree match table
    },
};

/*
 * Module init function
 * Called when the module is loaded.
 */
static int __init my_ts_init(void)
{
    MY_DEBUG("init"); // debug output
    return i2c_add_driver(&my_touch_ts_driver); // register the I2C driver
}

/*
 * Module exit function
 * Called when the module is unloaded.
 */
static void __exit my_ts_exit(void)
{
    MY_DEBUG("exit"); // debug output
    i2c_del_driver(&my_touch_ts_driver); // unregister the I2C driver
}

/*
 * module_init and module_exit name the init and exit functions:
 * my_ts_init runs on load, my_ts_exit on unload.
 */
module_init(my_ts_init);     // my_ts_init on load
module_exit(my_ts_exit);     // my_ts_exit on unload

/*
 * Licence, description and author of the module.
 */
MODULE_LICENSE("GPL");       // GNU General Public License
MODULE_DESCRIPTION("My touch driver");  // description
MODULE_AUTHOR("wucaicheng@qq.com");    // author
```

`my_touch_ts_probe` runs once `"my,touch"` matches a device tree node. After the driver is loaded, the kernel log shows these functions being called.

Unload sequence:

```
module_exit(my_ts_exit);
    my_ts_exit
        my_touch_ts_remove
```

This framework is common to most drivers under `touchscreen` and elsewhere; non-I2C drivers register with a different call in place of `i2c_add_driver`.

## Initializing the touch device

This uses the input subsystem; in practice it means: allocate the device, set parameters, call the API to report data, much like initializing an STM32 peripheral.

### Allocate the input device

```
    input_dev = devm_input_allocate_device(&client->dev);
    if (!input_dev) {
        dev_err(&client->dev, "Failed to allocate input device.\n");
        return -ENOMEM;
    }
```

### Name and bus type

```
    input_dev->name = "my touch screen";
    input_dev->id.bustype = BUS_I2C;
```

On the board, `cat /proc/bus/input/devices` or `getevent` (Android) shows `"my touch screen"`.

### Touch parameters

Set the X and Y range. If touches over the whole panel map to only a small area of the screen, this range is wrong: it must match the screen size.

```
    input_set_abs_params(input_dev, ABS_MT_POSITION_X, 0, 1280, 0, 0);
    input_set_abs_params(input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);
```

- `input_dev`: pointer to the `struct input_dev` being configured.
- `axis`: the axis, here `ABS_MT_POSITION_X`.
- `min`: minimum value, 0.
- `max`: maximum value, 1280.
- `fuzz`: allowed deviation of the value, 0.
- `flat`: flat zone, 0.

### Multi-touch

The gt9xx panel supports several simultaneous touches. Initialize the multi-touch slots:

```
    ret = input_mt_init_slots(input_dev, 5, INPUT_MT_DIRECT);
    if (ret) {
        dev_err(&client->dev, "Input mt init error\n");
        return ret;
    }
```

- `input_dev`: the input device.
- `num_slots`: 5 points.
- `flags`: `INPUT_MT_DIRECT` for a touch screen; `INPUT_MT_POINTER` for a pointer device.

### Register the input device

```
    ret = input_register_device(input_dev);
    if (ret)
        return ret;
```

### Unregister the input device

The first driver has no unregister call, so `rmmod` crashes the system. Add it to `remove`:

```
static int my_touch_ts_remove(struct i2c_client *client)
{
    MY_DEBUG("locat");
    input_unregister_device(input_dev);
    return 0;
}
```

## Reporting touch data

### Select the slot

A multi-touch panel tracks several points (the GT9271 supports 10). Select which point is being reported:

```
input_mt_slot(input_dev, 0);
```

### State

Tell the system whether the point is down or up:

```
// pressed
input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, true);
// released
input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, false);
```

- `input_dev`: the input device.
- `tool_type`: `MT_TOOL_FINGER`, a finger.
- `active`: `true` if the point is active (down), `false` if not.

### Coordinates

When down, report the position:

```
    input_report_abs(input_dev, ABS_MT_POSITION_X, x);
    input_report_abs(input_dev, ABS_MT_POSITION_Y, y);
```

### Pointer emulation

Converts multi-touch events to mouse or pointer events:

```
input_mt_report_pointer_emulation(input_dev, true);
```

### Sync

Commits everything reported with `input_report_abs`, `input_mt_report_slot_state` and similar calls as one event set. Until `input_sync` is called, the events are pending and not visible to the system or user space.

```
input_sync(input_dev);
```

### Timer

Without a real panel, a timer simulates touches. Callback, re-armed for repetition:

```
// timer callback
void my_timer_callback(struct timer_list *timer){
    // re-arm for repetition
    mod_timer(timer, jiffies + msecs_to_jiffies(200));
}
```

```
    // initialise the timer
    timer_setup(&my_timer, my_timer_callback, 0);
```

First trigger after 5 s:

```
    // arm the timer: first trigger after 5 seconds
mod_timer(&my_timer, jiffies + msecs_to_jiffies(5000));
```

Delete the timer:

```
del_timer_sync(&my_timer);
```

Next: [GT9271 driver and debugging](./gt9271-driver.md).
