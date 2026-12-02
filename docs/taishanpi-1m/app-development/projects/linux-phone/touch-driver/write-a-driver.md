---
title: Write a simulated touch driver
sidebar_label: Simulated touch driver
description: Build a minimal I2C input driver for the TaishanPi 1M that reports random touch points, and walk through the input API it uses.
---

# Write a simulated touch driver

Applies to: the LCKFB Linux and Android SDKs (kernel); the module test uses the LCKFB vendor Android image. From the LCKFB wiki: [第六部分：触摸驱动](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html).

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
    unsigned int x, y;  // 定义无符号整型变量 x 和 y
    static bool isDown = false;  // 定义静态布尔变量 isDown，并初始化为 false

    // 生成随机数 x，取模得到的值在 [0, 1279] 范围内
    get_random_bytes(&x, sizeof(x));
    x %= 1280;

    // 生成随机数 y，取模得到的值在 [0, 1279] 范围内
    get_random_bytes(&y, sizeof(y));
    y %= 800;

    // 打印调试信息，包括 isDown 的值、x 和 y 的值
    MY_DEBUG("isDown:%d x:%d y:%d!\n", isDown, x, y);

    // 设定输入设备的触摸槽位
    input_mt_slot(input_dev, 0);

    // 报告输入设备的触摸槽位状态，MT_TOOL_FINGER 表示手指状态，isDown 表示是否按下
    input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, isDown);

    // 翻转 isDown 的值模仿手抬起和按下
    isDown = !isDown;

    // 报告输入设备的绝对位置信息：x、y 坐标，触摸面积，触摸宽度
    input_report_abs(input_dev, ABS_MT_POSITION_X, x);
    input_report_abs(input_dev, ABS_MT_POSITION_Y, y);

    // 报告输入设备的指针仿真信息
    input_mt_report_pointer_emulation(input_dev, true);

    // 同步输入事件
    input_sync(input_dev);

    // 重新设置定时器，2 秒后再次触发
    mod_timer(timer, jiffies + msecs_to_jiffies(200));
}

static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    int ret;

    // 打印调试信息
    MY_DEBUG("locat");

    // 分配输入设备对象
    input_dev = devm_input_allocate_device(&client->dev);
    if (!input_dev) {
        dev_err(&client->dev, "Failed to allocate input device.\n");
        return -ENOMEM;
    }

    // 设置输入设备的名称和总线类型
    input_dev->name = "my touch screen";
    input_dev->id.bustype = BUS_I2C;

    /*设置触摸 x 和 y 的最大值*/
    // 设置输入设备的绝对位置参数
    input_set_abs_params(input_dev, ABS_MT_POSITION_X, 0, 1280, 0, 0);
    input_set_abs_params(input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);

    // 初始化多点触摸设备的槽位
    ret = input_mt_init_slots(input_dev, 5, INPUT_MT_DIRECT);
    if (ret) {
        dev_err(&client->dev, "Input mt init error\n");
        return ret;
    }

    // 注册输入设备
    ret = input_register_device(input_dev);
    if (ret)
        return ret;

    // 初始化定时器
    timer_setup(&my_timer, my_timer_callback, 0);

    // 设置定时器，5 秒后第一次触发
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

The timer is re-armed every 200 ms (`msecs_to_jiffies(200)`), although the comment above it says 2 seconds.

Add a Makefile in `my_touch/`:

```
#如果编译成.ko的话就选obj-m,如果编译到内核就obj-y
obj-y        += my_touch.o
```

In the Makefile of the `touchscreen` directory, disable gt9xx (so it does not interfere) and add `my_touch`:

```
#obj-n 把gt9xx给屏蔽掉避免后面影响
obj-n                               += gt9xx/
#obj-y 编译我们的my_touch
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
#如果编译成.ko的话就选obj-m,如果编译到内核就obj-y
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
 * 有些同学会好奇我怎么知道包含哪些头文件，其实我也不是一个个去找到的，
 * 我直接把gt9xx那里复制过来的，后面缺少什么就在加什么
 * 这里是驱动所依赖的头文件，它们提供了驱动编写所需的各种函数和宏定义。
 */
#include <linux/kernel.h>       // 内核常用宏和函数
#include <linux/hrtimer.h>      // 高精度定时器
#include <linux/i2c.h>          // I2C总线支持
#include <linux/input.h>        // 输入设备支持
#include <linux/module.h>       // 模块支持
#include <linux/delay.h>        // 延时函数
#include <linux/proc_fs.h>      // /proc文件系统支持
#include <linux/string.h>       // 字符串操作
#include <linux/uaccess.h>      // 用户空间访问支持
#include <linux/vmalloc.h>      // 虚拟内存分配
#include <linux/interrupt.h>    // 中断处理
#include <linux/io.h>           // IO操作
#include <linux/of_gpio.h>      // Open Firmware GPIO支持
#include <linux/gpio.h>         // GPIO操作
#include <linux/slab.h>         // 内存分配（如kmalloc和kfree）

/*
 * 这里我简单的封装了一个打印函数，回打印对应的函数和行号，方便定位消息
 * MY_DEBUG宏用于调试，当#if 1为真时，它将使用printk打印调试信息，包括函数名和行号。
 */
#if 1
#define MY_DEBUG(fmt,arg...)  printk("MY_TOUCH:%s %d "fmt"",__FUNCTION__,__LINE__,##arg);
#else
#define MY_DEBUG(fmt,arg...)  // 当#if 0时，MY_DEBUG不执行任何操作
#endif

/*
 * 探针函数
 * 这是I2C驱动的核心函数之一，当I2C总线上有新的设备被识别时，这个函数会被调用。
 */
static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    MY_DEBUG("probe");  // 打印调试信息
    return 0;           // 返回0表示成功
}

/*
 * 移除函数
 * 当I2C设备从总线上移除时，这个函数会被调用。
 */
static int my_touch_ts_remove(struct i2c_client *client)
{
    MY_DEBUG("remove"); // 打印调试信息
    return 0;           // 返回0表示成功
}

/*
 * 设备匹配表
 * 用于匹配设备树中的设备节点。
 */
static const struct of_device_id my_touch_of_match[] = {
    { .compatible = "my,touch", },  // 兼容的设备树节点名称
    { /* sentinel */ }              // 列表结束标志
};
MODULE_DEVICE_TABLE(of, my_touch_of_match); // 注册设备匹配表

/*
 * I2C驱动结构体
 * 定义了I2C驱动的基本信息。
 */
static struct i2c_driver my_touch_ts_driver = {
    .probe      = my_touch_ts_probe,   // 探针函数  ，用于探测和初始化I2C设备
    .remove     = my_touch_ts_remove,  // 移除函数 ，用于清理和卸载I2C设备
    .driver = {
        .name     = "my-touch",         // 驱动名称
        .of_match_table = of_match_ptr(my_touch_of_match), // 设备树匹配表
    },
};

/*
 * 模块初始化函数
 * 当模块加载时，这个函数会被调用。
 */
static int __init my_ts_init(void)
{
    MY_DEBUG("init"); // 打印调试信息
    return i2c_add_driver(&my_touch_ts_driver); // 注册I2C驱动
}

/*
 * 模块退出函数
 * 当模块卸载时，这个函数会被调用。
 */
static void __exit my_ts_exit(void)
{
    MY_DEBUG("exit"); // 打印调试信息
    i2c_del_driver(&my_touch_ts_driver); // 注销I2C驱动
}

/*
 * 使用module_init和module_exit宏来指定模块的初始化和退出函数。
 * 当模块被加载时，my_ts_init函数会被调用；当模块被卸载时，my_ts_exit函数会被调用。
 */
module_init(my_ts_init);     // 模块初始化时调用my_ts_init函数
module_exit(my_ts_exit);     // 模块退出时调用my_ts_exit函数

/*
 * 模块的许可证、描述和作者信息
 * 这些信息会被内核用来标识和管理模块。
 */
MODULE_LICENSE("GPL");       // 模块使用GNU通用公共许可证
MODULE_DESCRIPTION("My touch driver");  // 模块描述
MODULE_AUTHOR("wucaicheng@qq.com");    // 模块作者
```

Load sequence, as the wiki gives it:

```
module_init(my_ts_init);
    my_ts_init
        i2c_del_driver(&my_touch_ts_driver); // 注销I2C驱动
            static const struct of_device_id my_touch_of_match[] = {
                { .compatible = "my,touch", },  // 兼容的设备树节点名称
                { /* sentinel */ }              // 列表结束标志
            };
            static struct i2c_driver my_touch_ts_driver = {
                .probe      = my_touch_ts_probe,
                .remove     = my_touch_ts_remove,
                .driver = {
                    // 驱动名称，加载后在/sys/bus/i2c/drivers/下可见为my-touch
                    .name     = "my-touch",
                 .of_match_table = of_match_ptr(my_touch_of_match),
                },
            };
                my_touch_ts_probe //当"my,touch"和设备树中匹配成功以后就执行此函数
```

Note: `my_ts_init` actually calls `i2c_add_driver()` (see the code above); the sequence block shows `i2c_del_driver` as the wiki has it. `my_touch_ts_probe` runs once `"my,touch"` matches a device tree node. After the driver is loaded, the kernel log shows these functions being called.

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
//按下
input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, true);
//松开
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
//定时器回调函数
void my_timer_callback(struct timer_list *timer){
    //为了实现重复
    mod_timer(timer, jiffies + msecs_to_jiffies(200));
}
```

```
    // 初始化定时器
    timer_setup(&my_timer, my_timer_callback, 0);
```

First trigger after 5 s:

```
    // 设置定时器，5 秒后第一次触发
mod_timer(&my_timer, jiffies + msecs_to_jiffies(5000));
```

Delete the timer:

```
del_timer_sync(&my_timer);
```

Next: [GT9271 driver and debugging](./gt9271-driver.md).
