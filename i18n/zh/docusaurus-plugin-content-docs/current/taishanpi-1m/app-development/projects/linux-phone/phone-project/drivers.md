---
title: 手机综合项目驱动
sidebar_label: 驱动
description: Linux 小手机项目在 TaishanPi 1M 上的 GP7101 I2C 背光驱动和 3.1 寸 MIPI 屏参数。
---

# 手机综合项目驱动 {#phone-project-drivers}

适用于：LCKFB Android 11 和 Linux SDK（厂商内核）。来源：LCKFB wiki [7. 手机综合项目](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)“软件开发”部分。

JLCLab TaishanPi 1M 上 Linux 小手机项目 3.1 寸屏幕扩展板的背光驱动和屏幕参数。触摸驱动和开机 logo 见[触摸驱动与 logo](./touch.md)，硬件见[手机综合项目](./index.md)。

视频：[【Linux手机驱动调试】立创·泰山派RK3566 Linux开发板训练营第八课](https://www.bilibili.com/video/BV1mJ4m1J7jh/)（Bilibili）。

## 打开 MIPI 设备树 {#enable-the-mipi-device-tree}

MIPI 相关设备树都在 `tspi-rk3566-dsi-v10.dtsi` 中。`tspi-rk3566-user-v10.dts` 通过包含它来选择 MIPI 屏，所以使用前先打开这个包含。背景知识见[设备树](../device-tree/index.md)和[屏幕调试](../screen-bring-up/index.md)。

## GP7101 背光驱动 {#gp7101-backlight-driver}

如果用 TaishanPi 1M 的背光电路，直接用默认的 PWM 背光驱动即可。但为了保护屏幕，扩展板用板载背光电路给屏幕背光供电，其 PWM 由 GP7101 I2C 转 PWM 芯片产生，所以需要写一个 GP7101 驱动。

### I2C1 设备树 {#device-tree-on-i2c1}

GP7101 与触摸共同挂在 I2C1 上。数据手册中的地址 `0xB0` 包含读写位，右移一位得到 7 位地址 `0x58`。

在 `tspi-rk3566-dsi-v10.dtsi` 中引用 I2C1，添加 GP7101 子节点并指定地址、最大背光和默认背光：

```
&i2c1 {              // 引用名为i2c1的节点
    status = "okay"; // 状态为"okay"，表示此节点是可用和配置正确的
    GP7101@58 {      // 定义一个子节点，名字为GP7101，地址为58
        compatible = "gp7101-backlight";   // 该节点与"gp7101-backlight"兼容，
        reg = <0x58>;                      // GP7101地址0x58
        max-brightness-levels = <255>;     // 背光亮度的最大级别是255
        default-brightness-level = <100>;  // 默认的背光亮度级别是100
    };
};
```

### 驱动目录和 Makefile {#driver-directory-and-makefile}

背光驱动一般放在 `/kernel/drivers/video/backlight`。在此创建 `my_gp7101_bl` 目录，存放 `Makefile` 和 `gp7101_bl.c`。

`my_gp7101_bl/Makefile` 把驱动编进内核（也可以用 `obj-m` 编成模块）：

```
obj-y   += gp7101_bl.o
```

在 `backlight` 目录的 `Makefile` 中加入该目录：

```
obj-y += my_gp7101_bl/
```

### I2C 驱动框架 {#i2c-driver-skeleton}

直接沿用[触摸驱动](../touch-driver/index.md)中的框架：

```
#include "linux/stddef.h"
#include <linux/kernel.h>
#include <linux/hrtimer.h>
#include <linux/i2c.h>
#include <linux/input.h>
#include <linux/module.h>
#include <linux/delay.h>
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
#define MY_DEBUG(fmt,arg...)  printk("gp7101_bl:%s %d "fmt"",__FUNCTION__,__LINE__,##arg);
#else
#define MY_DEBUG(fmt,arg...)
#endif

#define BACKLIGHT_NAME "gp7101-backlight"

static int gp7101_bl_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    MY_DEBUG("locat");
    return 0;
}

static int gp7101_bl_remove(struct i2c_client *client)
{
    MY_DEBUG("locat");
    return 0;
}

static const struct of_device_id gp7101_bl_of_match[] = {
    { .compatible = BACKLIGHT_NAME, },
    { /* sentinel */ }
};
MODULE_DEVICE_TABLE(of, gp7101_bl_of_match);

static struct i2c_driver gp7101_bl_driver = {
    .probe      = gp7101_bl_probe,
    .remove     = gp7101_bl_remove,
    .driver = {
        .name     = BACKLIGHT_NAME,
     .of_match_table = of_match_ptr(gp7101_bl_of_match),
    },
};

static int __init my_init(void)
{
    MY_DEBUG("locat");
    return i2c_add_driver(&gp7101_bl_driver);
}

static void __exit my_exit(void)
{
    MY_DEBUG("locat");
    i2c_del_driver(&gp7101_bl_driver);
}

module_init(my_init);
module_exit(my_exit);

MODULE_LICENSE("GPL");
MODULE_DESCRIPTION("My touch driver");
MODULE_AUTHOR("wucaicheng@qq.com");
```

### 驱动中的结构体 {#driver-data-structure}

```
/* 背光控制器设备数据结构 */
struct gp7101_backlight_data {
    /* 指向一个i2c_client结构体的指针*/
    struct i2c_client *client;
    /*......其他成员后面有用到再添加........*/
};
```

### probe 函数 {#probe}

驱动中 `of_match_table = of_match_ptr(gp7101_bl_of_match)` 与设备树匹配后执行。它从设备树读取亮度级别并注册背光设备。

```
// gp7101_bl_probe - 探测函数，当I2C总线上的设备与驱动匹配时会被调用
static int gp7101_bl_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    struct backlight_device *bl; // backlight_device结构用于表示背光设备
    struct gp7101_backlight_data *data; // 自定义的背光数据结构
    struct backlight_properties props; // 背光设备的属性
    struct device_node *np = client->dev.of_node; // 设备树中的节点

    MY_DEBUG("locat"); // 打印调试信息

    // 为背光数据结构动态分配内存
    data = devm_kzalloc(&client->dev, sizeof(struct gp7101_backlight_data), GFP_KERNEL);
    if (data == NULL){
        dev_err(&client->dev, "Alloc GFP_KERNEL memory failed."); // 内存分配失败，打印错误信息
        return -ENOMEM; // 返回内存分配错误码
    }

    // 初始化背光属性结构
    memset(&props, 0, sizeof(props));
    props.type = BACKLIGHT_RAW; // 设置背光类型为原始类型
    props.max_brightness = 255; // 设置最大亮度为255

    // 从设备树中读取最大亮度级别
    of_property_read_u32(np, "max-brightness-levels", &props.max_brightness);

    // 从设备树中读取默认亮度级别
    of_property_read_u32(np, "default-brightness-level", &props.brightness);

    // 确保亮度值在有效范围内
    if(props.max_brightness>255 || props.max_brightness<0){
        props.max_brightness = 255;
    }
    if(props.brightness>props.max_brightness || props.brightness<0){
        props.brightness = props.max_brightness;
    }

    // 注册背光设备
    bl = devm_backlight_device_register(&client->dev, "backlight", &client->dev, data, &gp7101_backlight_ops,&props);
    if (IS_ERR(bl)) {
        dev_err(&client->dev, "failed to register backlight device\n"); // 注册失败，打印错误信息
        return PTR_ERR(bl); // 返回错误码
    }
    data->client = client; // 保存i2c_client指针
    i2c_set_clientdata(client, data); // 设置i2c_client的客户端数据

    MY_DEBUG("max_brightness:%d brightness:%d",props.max_brightness, props.brightness); // 打印最大亮度和当前亮度
    backlight_update_status(bl); // 更新背光设备的状态

    return 0; // 返回成功
}
```

### devm_backlight_device_register {#devm_backlight_device_register}

创建并注册一个 `backlight_device`。带 `devm_` 前缀的函数在设备销毁时自动释放资源，无需调用 `backlight_device_unregister`。

```
struct backlight_device *devm_backlight_device_register(
    struct device *dev, const char *name, struct device *parent,
    void *devdata, const struct backlight_ops *ops,
    const struct backlight_properties *props);
```

- `dev`：父设备，通常是 `struct i2c_client` 或 `struct platform_device`。
- `name`：背光设备名称。
- `parent`：背光设备的父设备，通常与 `dev` 相同。
- `devdata`：私有数据，传给背光操作函数。
- `ops`：指向 `backlight_ops`，即背光操作（设置亮度、获取亮度）。
- `props`：指向 `backlight_properties`（最大亮度、当前亮度）。

### gp7101_backlight_ops {#gp7101_backlight_ops}

`backlight_ops` 结构体原型：

```
struct backlight_ops {
    unsigned int options;

#define BL_CORE_SUSPENDRESUME   (1 << 0)

    /* Notify the backlight driver some property has changed */
    int (*update_status)(struct backlight_device *);
    /* Return the current backlight brightness (accounting for power,
       fb_blank etc.) */
    int (*get_brightness)(struct backlight_device *);
    /* Check if given framebuffer device is the one bound to this backlight;
       return 0 if not, !=0 if it is. If NULL, backlight always matches the fb. */
    int (*check_fb)(struct backlight_device *, struct fb_info *);
};
```

驱动只初始化了 `.update_status`，指向 `gp7101_backlight_set`：

```
static struct backlight_ops gp7101_backlight_ops = {
    .update_status = gp7101_backlight_set,
};
```

### gp7101_backlight_set {#gp7101_backlight_set}

每次背光变化时被回调，通过 I2C1 写 GP7101。GP7101 有 8 位 PWM 模式（寄存器 `0x03`）和 16 位模式（寄存器 `0x02`）。背光范围是 0 到 255，所以用 8 位模式。

```
/* I2C 背光控制器寄存器定义 */
#define BACKLIGHT_REG_CTRL_8  0x03
#define BACKLIGHT_REG_CTRL_16 0x02
/* 设置背光亮度 */
static int gp7101_backlight_set(struct backlight_device *bl)
{
    struct gp7101_backlight_data *data = bl_get_data(bl);  // 获取背光数据结构指针
    struct i2c_client *client = data->client;  // 获取I2C设备指针
    u8 addr[1] = {BACKLIGHT_REG_CTRL_8};  // 定义I2C地址数组
    u8 buf[1] = {bl->props.brightness};  // 定义数据缓冲区，用于存储背光亮度值

    MY_DEBUG("pwm:%d", bl->props.brightness);  // 输出背光亮度值

    // 将背光亮度值写入设备
    i2c_write(client, addr, sizeof(addr), buf, sizeof(buf));

    return 0;  // 返回成功
}
```

### i2c_write {#i2c_write}

与触摸驱动的 I2C 写函数相同：

```
s32 i2c_write(struct i2c_client *client, u8 *addr, u8 addr_len, u8 *buf, s32 len)
{
    struct i2c_msg msg; // 定义i2c消息结构，用于传输数据
    s32 ret = -1; // 初始化返回值为-1，表示失败
    u8 *temp_buf; // 定义临时缓冲区指针

    msg.flags = !I2C_M_RD; // 标志位，表示写操作
    msg.addr = client->addr; // 设备地址
    msg.len = len + addr_len; // 写入数据的总长度（地址长度+数据长度）

    // 分配临时缓冲区
    temp_buf = kzalloc(msg.len, GFP_KERNEL);
    if (!temp_buf) {
        goto error; // 如果分配失败，跳转到错误处理
    }

    // 装填地址到临时缓冲区
    memcpy(temp_buf, addr, addr_len);
    // 装填数据到临时缓冲区（紧随地址之后）
    memcpy(temp_buf + addr_len, buf, len);
    msg.buf = temp_buf; // 设置消息的缓冲区为临时缓冲区

    // 发送消息并写入数据
    ret = i2c_transfer(client->adapter, &msg, 1);
    if (ret == 1) {
        kfree(temp_buf); // 释放临时缓冲区
        return 0; // 如果消息成功传输，返回0表示成功
    }

error:
    // 如果写入失败，打印错误信息
    if (addr_len == 2) {
        MY_DEBUG("I2C Write: 0x%04X, %d bytes failed, errcode: %d! Process reset.", (((u16)(addr[0] << 8)) | addr[1]), len, ret);
    } else {
        MY_DEBUG("I2C Write: 0x%02X, %d bytes failed, errcode: %d! Process reset.", addr[0], len, ret);
    }
    if (temp_buf) {
        kfree(temp_buf); // 释放临时缓冲区
    }
    return -1; // 返回-1表示失败
}
```

### 屏蔽原有背光节点 {#disable-the-old-backlight-node}

新驱动注册的也是 `"backlight"`，这样上层无需修改，但会与原有 PWM 背光节点冲突。在 `tspi-rk3566-dsi-v10.dtsi` 中注释掉原节点：

```
/ {

    /*backlight: backlight {
        compatible = "pwm-backlight";
        pwms = <&pwm5 0 25000 0>;
        brightness-levels = <
              0  20  20  21  21  22  22  23
             23  24  24  25  25  26  26  27
             27  28  28  29  29  30  30  31
             31  32  32  33  33  34  34  35
             35  36  36  37  37  38  38  39
             40  41  42  43  44  45  46  47
             48  49  50  51  52  53  54  55
             56  57  58  59  60  61  62  63
             64  65  66  67  68  69  70  71
             72  73  74  75  76  77  78  79
             80  81  82  83  84  85  86  87
             88  89  90  91  92  93  94  95
             96  97  98  99 100 101 102 103
            104 105 106 107 108 109 110 111
            112 113 114 115 116 117 118 119
            120 121 122 123 124 125 126 127
            128 129 130 131 132 133 134 135
            136 137 138 139 140 141 142 143
            144 145 146 147 148 149 150 151
            152 153 154 155 156 157 158 159
            160 161 162 163 164 165 166 167
            168 169 170 171 172 173 174 175
            176 177 178 179 180 181 182 183
            184 185 186 187 188 189 190 191
            192 193 194 195 196 197 198 199
            200 201 202 203 204 205 206 207
            208 209 210 211 212 213 214 215
            216 217 218 219 220 221 222 223
            224 225 226 227 228 229 230 231
            232 233 234 235 236 237 238 239
            240 241 242 243 244 245 246 247
            248 249 250 251 252 253 254 255
        >;
        default-brightness-level = <255>;
    };*/
};
```

`dsi1` 中的引用也要注释掉，否则编译时找不到节点会报错：

```
&dsi1 {
    status = "okay";
    rockchip,lane-rate = <1000>;
    dsi1_panel: panel@0 {
        /*省略*/
        // backlight = <&backlight>;
        /*省略*/
    }；
}；
```

:::note
wiki 原文这段代码末尾是全角分号（`；`），此处照原样保留。实际 `.dtsi` 文件中必须是半角 `;`。
:::

### 补丁 {#patches}

[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`：

- Android：`3.1寸屏幕背光驱动补丁.zip`
- Linux：`3.1寸屏幕背光驱动Linux补丁.zip`

## 屏幕参数 {#screen-parameters}

`tspi-rk3566-dsi-v10.dtsi` 大部分保持默认。适配 3.1 寸屏只改三处：lanes 数、初始化序列和时序。各参数的详细说明见[屏幕调试](../screen-bring-up/index.md)。

### lanes 数 {#lane-count}

屏幕只用了 2 lanes，默认配置是 4。

```
dsi,lanes  = <4>;
改为
dsi,lanes  = <2>;
```

### 初始化序列 {#init-sequence}

参考屏幕厂商提供的序列修改而来：

```
panel-init-sequence = [
    // init code
    05 78 01 01
    05 78 01 11
    39 00 06 FF 77 01 00 00 11
    15 00 02 D1 11
    15 00 02 55 B0 // 80 90 b0
    39 00 06 FF 77 01 00 00 10
    39 00 03 C0 63 00
    39 00 03 C1 09 02
    39 00 03 C2 37 08
    15 00 02 C7 00 // x-dir rotate 0:0x00,rotate 180:0x04
    15 00 02 CC 38
    39 00 11 B0 00 11 19 0C 10 06 07 0A 09 22 04 10 0E 28 30 1C
    39 00 11 B1 00 12 19 0D 10 04 06 07 08 23 04 12 11 28 30 1C
    39 00 06 FF 77 01 00 00 11 // enable  bk fun of  command 2  BK1
    15 00 02 B0 4D
    15 00 02 B1 60 // 0x56  0x4a  0x5b
    15 00 02 B2 07
    15 00 02 B3 80
    15 00 02 B5 47
    15 00 02 B7 8A
    15 00 02 B8 21
    15 00 02 C1 78
    15 00 02 C2 78
    15 64 02 D0 88
    39 00 04 E0 00 00 02
    39 00 0C E1 01 A0 03 A0 02 A0 04 A0 00 44 44
    39 00 0D E2 00 00 00 00 00 00 00 00 00 00 00 00
    39 00 05 E3 00 00 33 33
    39 00 03 E4 44 44
    39 00 11 E5 01 26 A0 A0 03 28 A0 A0 05 2A A0 A0 07 2C A0 A0
    39 00 05 E6 00 00 33 33
    39 00 03 E7 44 44
    39 00 11 E8 02 26 A0 A0 04 28 A0 A0 06 2A A0 A0 08 2C A0 A0
    39 00 08 EB 00 01 E4 E4 44 00 40
    39 00 11 ED FF F7 65 4F 0B A1 CF FF FF FC 1A B0 F4 56 7F FF
    39 00 06 FF 77 01 00 00 00
    15 00 02 36 00 //U&D  Y-DIR rotate 0:0x00,rotate 180:0x10
    15 00 02 3A 55
    05 78 01 11
    05 14 01 29
];
```

### 时序 {#timing}

根据数据手册和厂家参考值得出：

```
disp_timings1: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
        clock-frequency = <27000000>;
        hactive = <480>;       //与 LCDTiming.LCDH 对应
        vactive = <800>;       //与 LCDTiming.LCDV 对应
        hfront-porch = <32>;   //与 LCDTiming.HFPD 对应
        hsync-len = <4>;       //与 LCDTiming.HSPW 对应
        hback-porch = <32>;    //与 LCDTiming.HBPD 对应
        vfront-porch = <9>;    //与 LCDTiming.VEPD 对应
        vsync-len = <4>;       //与 LCDTiming.VsPW 对应
        vback-porch = <3>;     //与 LCDTiming.VBPD 对应
        hsync-active = <0>;
        vsync-active = <0>;
        de-active = <0>;
        pixelclk-active = <0>;
    };
};
```

### 补丁 {#patch}

`3.1寸大显MIPI补丁.zip`：[下载](../../../../downloads.md)，`第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`。
