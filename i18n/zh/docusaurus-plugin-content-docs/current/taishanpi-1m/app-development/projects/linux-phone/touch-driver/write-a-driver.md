---
title: 编写模拟触摸驱动
sidebar_label: 模拟触摸驱动
description: 为 TaishanPi 1M 编写一个随机上报触摸点的最小 I2C input 驱动，并讲解它用到的 input 接口。
---

# 编写模拟触摸驱动 {#write-a-simulated-touch-driver}

适用于：LCKFB Linux 与 Android SDK（内核）；模块测试使用 LCKFB 厂家 Android 镜像。来源：LCKFB wiki [第六部分：触摸驱动](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/touch-drive.html)。

JLCLab TaishanPi 1M Linux 小手机项目[触摸驱动](./index.md)部分的第二页。`gt9xx.c` 里兼容代码和宏很多，读起来很乱，所以这里从头写一个触摸驱动：先写一个用定时器随机上报触摸的模拟驱动（本页），再写一个读取 GT9271 触摸屏的驱动（[下一页](./gt9271-driver.md)）。

## 新建驱动 {#create-the-driver}

在 `SDK/kernel/drivers/input/touchscreen` 下新建目录（放在其他目录也可以，关键是 Makefile 里要指定）：

```
kernel/drivers/input/touchscreen$ mkdir my_touch/
```

```
cd my_touch
```

```
touch my_touch.c
```

`my_touch.c` 的驱动代码：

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

定时器每 200 ms 重新触发一次（`msecs_to_jiffies(200)`），尽管上方注释写的是 2 秒。

在 `my_touch/` 下新建 Makefile：

```
#如果编译成.ko的话就选obj-m,如果编译到内核就obj-y
obj-y        += my_touch.o
```

在 `touchscreen` 目录的 Makefile 中屏蔽 gt9xx（避免干扰），并加入 `my_touch`：

```
#obj-n 把gt9xx给屏蔽掉避免后面影响
obj-n                               += gt9xx/
#obj-y 编译我们的my_touch
obj-y                               += my_touch/
```

在 `SDK\kernel\arch\arm64\boot\dts\rockchip\tspi-rk3566-dsi-v10.dtsi` 的 `&i2c1` 中添加模拟设备：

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

### 补丁 {#patch}

网盘路径（见[下载](../../../../downloads.md)）：`百度网盘（立创·泰山派开发板资料）`->`第09章.【立创·泰山派】项目案例`->`【智能小手机】项目资料`->`6.触摸驱动`->`代码补丁`->`my_touch_patch.zip`。

## 验证 {#test}

### 编译进内核 {#built-into-the-kernel}

`my_touch/Makefile` 中为 `obj-y` 时驱动编进内核。重新编译内核并单独烧录 boot，见 [SDK 编译](../sdk-build.md)。

### 编译成模块 {#built-as-a-module}

有 eMMC 时单独烧录 boot 很方便；没有 eMMC 的可以编译成 `.ko` 传到板子上加载。把 `my_touch/Makefile` 改为 `obj-m`：

```
#如果编译成.ko的话就选obj-m,如果编译到内核就obj-y
obj-m        += my_touch.o
```

单独编译这个驱动，成功后生成 `my_touch.ko`：

```
kernel$ make ARCH=arm64 -C . M=./drivers/input/touchscreen/my_touch
```

- `ARCH=arm64`：目标架构为 64 位 ARM。
- `-C .`：内核源码为当前目录。
- `M=./drivers/input/touchscreen/my_touch/`：要构建的模块所在的相对路径。

### 加载 my_touch.ko {#load-my_touchko}

用 adb 把模块推到板子上（路径是 wiki 作者通过 Samba 映射的 Android 11 SDK 目录）：

```
adb root && adb remount && adb push Z:\tspi\Android11_20231007\PublicVersion\kernel\drivers\input\touchscreen\my_touch\my_touch.ko /vendor/lib/modules
```

- `adb root`：获取 root 权限，有些设备写 `/vendor/lib/modules` 需要 root。
- `adb remount`：把文件系统重新挂载为可读写。
- `adb push <本地路径> <目标路径>`：把 `my_touch.ko` 复制到设备的 `/vendor/lib/modules`。

进入 `adb shell` 加载驱动：

```
rk3566_tspi:/ # insmod /vendor/lib/modules/my_touch.ko
```

检查是否加载成功：

```
rk3566_tspi:/ # lsmod
Module                  Size  Used by
my_touch               16384  0
bcmdhd               1175552  0
```

用 `dmesg | grep "MY_TOUCH"` 可以看到模拟驱动在上报数据，例如：

```
[ 4553.327953] MY_TOUCH:my_timer_callback 44 isDown:0 x:512 y:176!
[ 4553.531300] MY_TOUCH:my_timer_callback 44 isDown:1 x:274 y:577!
```

屏幕上会在随机位置出现触摸点。

## 驱动框架 {#driver-framework}

去掉无关部分后的最简框架（带注释）：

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

加载流程（按 wiki 原样）：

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

注意：`my_ts_init` 实际调用的是 `i2c_add_driver()`（见上面的代码），流程图中的 `i2c_del_driver` 为 wiki 原文。`"my,touch"` 与设备树节点匹配成功后执行 `my_touch_ts_probe`。加载驱动后，内核日志中可以看到这些函数被调用。

卸载流程：

```
module_exit(my_ts_exit);
    my_ts_exit
        my_touch_ts_remove
```

这个框架是通用的，`touchscreen` 及其他目录下的驱动基本都是这个结构；不是 I2C 驱动的，会用别的注册函数代替 `i2c_add_driver`。

## 初始化触摸 {#initializing-the-touch-device}

这里用到 input 子系统，套路就是：申请设备、配置参数、调用接口上报数据，和 STM32 外设初始化类似。

### 分配输入设备 {#allocate-the-input-device}

```
    input_dev = devm_input_allocate_device(&client->dev);
    if (!input_dev) {
        dev_err(&client->dev, "Failed to allocate input device.\n");
        return -ENOMEM;
    }
```

### 指定名字与总线类型 {#name-and-bus-type}

```
    input_dev->name = "my touch screen";
    input_dev->id.bustype = BUS_I2C;
```

在板子上用 `cat /proc/bus/input/devices` 或 `getevent`（Android）可以看到 `"my touch screen"`。

### 设置触摸参数 {#touch-parameters}

设置 X 和 Y 的范围。如果在整个触摸屏上滑动，反映到屏幕上却只有一小块区域，就是这里设错了：这个值必须和屏幕大小一致。

```
    input_set_abs_params(input_dev, ABS_MT_POSITION_X, 0, 1280, 0, 0);
    input_set_abs_params(input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);
```

- `input_dev`：要配置的 `struct input_dev` 指针。
- `axis`：轴，这里是 `ABS_MT_POSITION_X`。
- `min`：最小值 0。
- `max`：最大值 1280。
- `fuzz`：允许的偏差范围 0。
- `flat`：平坦区 0。

### 初始化多点触摸 {#multi-touch}

gt9xx 触摸屏支持多点同时触摸。初始化多点触摸槽位：

```
    ret = input_mt_init_slots(input_dev, 5, INPUT_MT_DIRECT);
    if (ret) {
        dev_err(&client->dev, "Input mt init error\n");
        return ret;
    }
```

- `input_dev`：输入设备。
- `num_slots`：5 个点。
- `flags`：`INPUT_MT_DIRECT` 表示触摸屏；`INPUT_MT_POINTER` 表示指针设备。

### 注册输入设备 {#register-the-input-device}

```
    ret = input_register_device(input_dev);
    if (ret)
        return ret;
```

### 注销输入设备 {#unregister-the-input-device}

第一个驱动没有注销函数，所以 `rmmod` 时系统会崩溃。在 `remove` 中加上：

```
static int my_touch_ts_remove(struct i2c_client *client)
{
    MY_DEBUG("locat");
    input_unregister_device(input_dev);
    return 0;
}
```

## 上报触摸数据 {#reporting-touch-data}

### 选择上报的点 {#select-the-slot}

多点触摸屏会同时跟踪多个点（GT9271 支持 10 点），上报时要选择当前是第几个点：

```
input_mt_slot(input_dev, 0);
```

### 状态 {#state}

告诉系统该点是按下还是抬起：

```
//按下
input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, true);
//松开
input_mt_report_slot_state(input_dev, MT_TOOL_FINGER, false);
```

- `input_dev`：输入设备。
- `tool_type`：`MT_TOOL_FINGER`，手指。
- `active`：`true` 表示触摸点活跃（按下），`false` 表示不活跃。

### 坐标 {#coordinates}

按下时上报坐标：

```
    input_report_abs(input_dev, ABS_MT_POSITION_X, x);
    input_report_abs(input_dev, ABS_MT_POSITION_Y, y);
```

### 启用指针仿真 {#pointer-emulation}

把多点触摸事件转换为鼠标或指针事件：

```
input_mt_report_pointer_emulation(input_dev, true);
```

### 同步事件 {#sync}

把通过 `input_report_abs`、`input_mt_report_slot_state` 等函数报告的事件作为一个完整的事件集提交。调用 `input_sync` 之前，这些事件处于挂起状态，系统和用户空间都看不到。

```
input_sync(input_dev);
```

### 定时器 {#timer}

没有真实触摸屏，所以用定时器模拟按下。回调函数中重新设置定时器以实现重复：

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

5 秒后第一次触发：

```
    // 设置定时器，5 秒后第一次触发
mod_timer(&my_timer, jiffies + msecs_to_jiffies(5000));
```

删除定时器：

```
del_timer_sync(&my_timer);
```

下一页：[GT9271 驱动与调试](./gt9271-driver.md)。
