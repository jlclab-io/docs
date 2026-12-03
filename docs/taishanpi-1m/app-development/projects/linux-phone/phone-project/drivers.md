---
title: Phone project drivers
sidebar_label: Drivers
description: GP7101 I2C backlight driver and 3.1-inch MIPI screen parameters for the Linux phone project on the TaishanPi 1M.
---

# Phone project drivers

**Applies to:** the LCKFB Android 11 and Linux SDKs (vendor kernel), not tested on Armbian · **Source:** [LCKFB wiki: 7. Build the Phone](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)

Backlight driver and screen parameters for the 3.1-inch screen expansion board of the Linux phone project on the JLCLab TaishanPi 1M. Touch driver and boot logo: [Touch driver and logo](./touch.md). Hardware: [Phone project](./index.md).

Video: [Linux phone driver debugging, training camp lesson 8](https://www.bilibili.com/video/BV1mJ4m1J7jh/) (Bilibili, Chinese).

## Enable the MIPI device tree

The MIPI device tree is in `tspi-rk3566-dsi-v10.dtsi`. `tspi-rk3566-user-v10.dts` includes it to select the MIPI screen, so enable that include first. Background: [Device tree](../device-tree/index.md) and [Screen bring-up](../screen-bring-up/index.md).

## GP7101 backlight driver

The TaishanPi 1M backlight could use the default PWM backlight driver, but the expansion board powers the screen backlight from its own driver to protect the screen, and that driver's PWM comes from a GP7101 I2C-to-PWM chip. A GP7101 driver is needed.

### Device tree on I2C1

The GP7101 shares I2C1 with the touch controller. Its datasheet address `0xB0` includes the read/write bit; shifted right by one, the 7-bit address is `0x58`.

In `tspi-rk3566-dsi-v10.dtsi`, add a GP7101 child node to I2C1 with the address, maximum and default brightness:

```
&i2c1 {              // reference the node named i2c1
    status = "okay"; // "okay": the node is enabled
    GP7101@58 {      // child node GP7101 at address 58
        compatible = "gp7101-backlight";   // compatible with "gp7101-backlight"
        reg = <0x58>;                      // GP7101 address 0x58
        max-brightness-levels = <255>;     // maximum backlight level 255
        default-brightness-level = <100>;  // default backlight level 100
    };
};
```

### Driver directory and Makefile

Backlight drivers live in `/kernel/drivers/video/backlight`. Create `my_gp7101_bl` there for `Makefile` and `gp7101_bl.c`.

`my_gp7101_bl/Makefile` builds the driver into the kernel (`obj-m` would build a module):

```
obj-y   += gp7101_bl.o
```

Add the directory to the `Makefile` in `backlight`:

```
obj-y += my_gp7101_bl/
```

### I2C driver skeleton

Taken from the touch driver in [Touch driver](../touch-driver/index.md):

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

### Driver data structure

```
/* backlight controller device data */
struct gp7101_backlight_data {
    /* pointer to the i2c_client */
    struct i2c_client *client;
    /*......more members added later when needed........*/
};
```

### probe

Runs when `of_match_table = of_match_ptr(gp7101_bl_of_match)` matches the device tree node. It reads the brightness levels from the device tree and registers the backlight device.

```
// gp7101_bl_probe - probe function, called when a device on the I2C bus matches the driver
static int gp7101_bl_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    struct backlight_device *bl; // the backlight device
    struct gp7101_backlight_data *data; // driver backlight data
    struct backlight_properties props; // backlight device properties
    struct device_node *np = client->dev.of_node; // device tree node

    MY_DEBUG("locat"); // print debug information

    // allocate the backlight data
    data = devm_kzalloc(&client->dev, sizeof(struct gp7101_backlight_data), GFP_KERNEL);
    if (data == NULL){
        dev_err(&client->dev, "Alloc GFP_KERNEL memory failed."); // allocation failed, print an error
        return -ENOMEM; // return the out-of-memory error code
    }

    // initialize the backlight properties
    memset(&props, 0, sizeof(props));
    props.type = BACKLIGHT_RAW; // backlight type: raw
    props.max_brightness = 255; // maximum brightness 255

    // read the maximum brightness level from the device tree
    of_property_read_u32(np, "max-brightness-levels", &props.max_brightness);

    // read the default brightness level from the device tree
    of_property_read_u32(np, "default-brightness-level", &props.brightness);

    // keep the brightness values in range
    if(props.max_brightness>255 || props.max_brightness<0){
        props.max_brightness = 255;
    }
    if(props.brightness>props.max_brightness || props.brightness<0){
        props.brightness = props.max_brightness;
    }

    // register the backlight device
    bl = devm_backlight_device_register(&client->dev, "backlight", &client->dev, data, &gp7101_backlight_ops,&props);
    if (IS_ERR(bl)) {
        dev_err(&client->dev, "failed to register backlight device\n"); // registration failed, print an error
        return PTR_ERR(bl); // return the error code
    }
    data->client = client; // store the i2c_client
    i2c_set_clientdata(client, data); // set the i2c client data

    MY_DEBUG("max_brightness:%d brightness:%d",props.max_brightness, props.brightness); // print maximum and current brightness
    backlight_update_status(bl); // update the backlight state

    return 0; // success
}
```

### devm_backlight_device_register

Creates and registers a `backlight_device`. Resources of `devm_` functions are released automatically when the device goes away, so no `backlight_device_unregister` call is needed.

```
struct backlight_device *devm_backlight_device_register(
    struct device *dev, const char *name, struct device *parent,
    void *devdata, const struct backlight_ops *ops,
    const struct backlight_properties *props);
```

- `dev`: parent device, usually a `struct i2c_client` or `struct platform_device`.
- `name`: backlight device name.
- `parent`: parent of the backlight device, usually the same as `dev`.
- `devdata`: private data passed to the backlight operations.
- `ops`: pointer to `backlight_ops`, the operations (set brightness, get brightness).
- `props`: pointer to `backlight_properties` (maximum and current brightness).

### gp7101_backlight_ops

The `backlight_ops` structure:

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

The driver only sets `.update_status`, pointing to `gp7101_backlight_set`:

```
static struct backlight_ops gp7101_backlight_ops = {
    .update_status = gp7101_backlight_set,
};
```

### gp7101_backlight_set

Called on every brightness change; writes the GP7101 over I2C1. The GP7101 has an 8-bit PWM mode (register `0x03`) and a 16-bit mode (register `0x02`). Brightness runs 0 to 255, so the driver uses 8-bit mode.

```
/* I2C backlight controller registers */
#define BACKLIGHT_REG_CTRL_8  0x03
#define BACKLIGHT_REG_CTRL_16 0x02
/* set the backlight brightness */
static int gp7101_backlight_set(struct backlight_device *bl)
{
    struct gp7101_backlight_data *data = bl_get_data(bl);  // backlight data
    struct i2c_client *client = data->client;  // I2C device
    u8 addr[1] = {BACKLIGHT_REG_CTRL_8};  // register address
    u8 buf[1] = {bl->props.brightness};  // data buffer holding the brightness

    MY_DEBUG("pwm:%d", bl->props.brightness);  // print the brightness

    // write the brightness to the device
    i2c_write(client, addr, sizeof(addr), buf, sizeof(buf));

    return 0;  // success
}
```

### i2c_write

Same as the I2C write function of the touch driver:

```
s32 i2c_write(struct i2c_client *client, u8 *addr, u8 addr_len, u8 *buf, s32 len)
{
    struct i2c_msg msg; // i2c message used for the transfer
    s32 ret = -1; // return value, -1 means failure
    u8 *temp_buf; // temporary buffer

    msg.flags = !I2C_M_RD; // flags: write
    msg.addr = client->addr; // device address
    msg.len = len + addr_len; // total length (address length + data length)

    // allocate the temporary buffer
    temp_buf = kzalloc(msg.len, GFP_KERNEL);
    if (!temp_buf) {
        goto error; // allocation failed, go to error handling
    }

    // copy the address into the buffer
    memcpy(temp_buf, addr, addr_len);
    // copy the data into the buffer (after the address)
    memcpy(temp_buf + addr_len, buf, len);
    msg.buf = temp_buf; // use the temporary buffer for the message

    // send the message
    ret = i2c_transfer(client->adapter, &msg, 1);
    if (ret == 1) {
        kfree(temp_buf); // free the temporary buffer
        return 0; // message sent, return 0 for success
    }

error:
    // write failed, print an error
    if (addr_len == 2) {
        MY_DEBUG("I2C Write: 0x%04X, %d bytes failed, errcode: %d! Process reset.", (((u16)(addr[0] << 8)) | addr[1]), len, ret);
    } else {
        MY_DEBUG("I2C Write: 0x%02X, %d bytes failed, errcode: %d! Process reset.", addr[0], len, ret);
    }
    if (temp_buf) {
        kfree(temp_buf); // free the temporary buffer
    }
    return -1; // return -1 for failure
}
```

### Disable the old backlight node

The new driver registers as `"backlight"` so the upper layers need no change, which conflicts with the existing PWM backlight node. Comment out the old node in `tspi-rk3566-dsi-v10.dtsi`:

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

Also comment out the reference in `dsi1`, or the build fails on the missing node:

```
&dsi1 {
    status = "okay";
    rockchip,lane-rate = <1000>;
    dsi1_panel: panel@0 {
        /*omitted*/
        // backlight = <&backlight>;
        /*omitted*/
    };
};
```

### Patches

From [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`:

- Android: `3.1寸屏幕背光驱动补丁.zip`
- Linux: `3.1寸屏幕背光驱动Linux补丁.zip`

## Screen parameters

Most of `tspi-rk3566-dsi-v10.dtsi` stays as it is. For the 3.1-inch screen change three things: the lane count, the init sequence and the timing. Details of each parameter: [Screen bring-up](../screen-bring-up/index.md).

### Lane count

The screen uses 2 data lanes; the default is 4. Change `dsi,lanes  = <4>;` to:

```
dsi,lanes  = <2>;
```

### Init sequence

Adapted from the screen vendor's sequence:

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

### Timing

From the datasheet and the vendor's reference values:

```
disp_timings1: display-timings {
    native-mode = <&dsi1_timing0>;
    dsi1_timing0: timing0 {
        clock-frequency = <27000000>;
        hactive = <480>;       //LCDTiming.LCDH
        vactive = <800>;       //LCDTiming.LCDV
        hfront-porch = <32>;   //LCDTiming.HFPD
        hsync-len = <4>;       //LCDTiming.HSPW
        hback-porch = <32>;    //LCDTiming.HBPD
        vfront-porch = <9>;    //LCDTiming.VEPD
        vsync-len = <4>;       //LCDTiming.VsPW
        vback-porch = <3>;     //LCDTiming.VBPD
        hsync-active = <0>;
        vsync-active = <0>;
        de-active = <0>;
        pixelclk-active = <0>;
    };
};
```

### Patch

`3.1寸大显MIPI补丁.zip`: [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`.
