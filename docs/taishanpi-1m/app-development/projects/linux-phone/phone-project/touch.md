---
title: Phone project touch driver and boot logo
sidebar_label: Touch driver and logo
description: Touch driver for the 3.1-inch screen and boot logo replacement in the Linux phone project on the TaishanPi 1M.
---

# Phone project touch driver and boot logo

**Applies to:** the LCKFB Android 11 and Linux SDKs (vendor kernel), not tested on Armbian · **Source:** [LCKFB wiki: 7. Build the Phone](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/mobile-phone-integrated-project.html)

Touch driver of the 3.1-inch screen expansion board in the Linux phone project on the JLCLab TaishanPi 1M, and the boot logo. Backlight driver and screen parameters: [Drivers](./drivers.md). Hardware: [Phone project](./index.md).

## Device tree on I2C1

The touch controller shares I2C1 with the GP7101. Add a `myts@38` node:

```
&i2c1 {
    status = "okay";             // this i2c1 device is enabled
    clock-frequency = <400000>;  // i2c1 clock frequency 400 kHz
    myts@38 {                    // an i2c device at address 0x38, named myts
        compatible = "my,touch"; // touch screen device, matched by the my,touch driver
        reg = <0x38>;            // i2c device address
        tp-size = <89>;          // touch screen size
        max-x = <480>;           // maximum X coordinate of the touch screen
        max-y = <800>;           // maximum Y coordinate of the touch screen
        touch-gpio = <&gpio1 RK_PA0 IRQ_TYPE_LEVEL_LOW>; // touch interrupt pin: gpio1 pin 0, triggered on low level
        reset-gpio = <&gpio1 RK_PA1 GPIO_ACTIVE_HIGH>;   // touch reset pin: gpio1 pin 1, active high
    };
   /****omitted****/
};
```

## Driver directory and Makefile

Touch drivers live in `/kernel/drivers/input/touchscreen`. Create `my_touch` there for `Makefile` and `my_touch.c`. The Makefile builds the driver in (`obj-m` for a module):

```
obj-y   += my_touch.o
```

## I2C driver skeleton

```
static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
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

## Driver data structure

```
// structure that represents the touch device
struct my_touch_dev {
    struct i2c_client *client; // I2C client used to talk to the touch device
    struct input_dev *input_dev; // input_dev of the associated input device, used to report input events
    int rst_pin; // reset pin number of the touch device
    int irq_pin; // interrupt pin number of the touch device
    u32 abs_x_max; // maximum absolute X value of the touch device
    u32 abs_y_max; // maximum absolute Y value of the touch device
    int irq; // interrupt number of the touch device
};
```

## probe

Runs when `of_match_table = of_match_ptr(my_touch_of_match)` matches. The functions are explained in [Touch driver](../touch-driver/index.md).

```
static int my_touch_ts_probe(struct i2c_client *client,
            const struct i2c_device_id *id)
{
    int ret; // return value
    struct my_touch_dev *ts; // pointer to the my_touch_dev structure
    struct device_node *np = client->dev.of_node; // device tree node
    // print debug information
    MY_DEBUG("locat"); // print debug information, here "locat"

    ts = devm_kzalloc(&client->dev, sizeof(*ts), GFP_KERNEL); // allocate memory with devm_kzalloc (freed automatically)
    if (ts == NULL){ // check the allocation
        dev_err(&client->dev, "Alloc GFP_KERNEL memory failed."); // allocation failed, print an error
        return -ENOMEM; // return the out-of-memory error code
    }
    ts->client = client; // store the i2c_client in the device structure
    i2c_set_clientdata(client, ts); // set my_touch_dev as the i2c client data

    // read the maximum X and Y values from the device tree
    if (of_property_read_u32(np, "max-x", &ts->abs_x_max)) {
        dev_err(&client->dev, "no max-x defined\n"); // reading max X failed, print an error
        return -EINVAL; // return the invalid-argument error code
    }
    MY_DEBUG("abs_x_max:%d",ts->abs_x_max); // print the X value

    if (of_property_read_u32(np, "max-y", &ts->abs_y_max)) {
        dev_err(&client->dev, "no max-y defined\n"); // reading max Y failed, print an error
        return -EINVAL; // return the invalid-argument error code
    }
    MY_DEBUG("abs_x_max:%d",ts->abs_y_max); // print the Y value

    // get and request the reset GPIO
    ts->rst_pin = of_get_named_gpio(np, "reset-gpio", 0); // reset pin from the device tree
    ret = devm_gpio_request(&client->dev,ts->rst_pin,"my touch touch gpio"); // request the reset pin
    if (ret < 0){ // request failed
        dev_err(&client->dev, "gpio request failed."); // print an error
        return -ENOMEM;                                 // return the out-of-memory error code
    }

    ts->irq_pin = of_get_named_gpio(np, "touch-gpio", 0); // interrupt pin from the device tree
    ret = devm_gpio_request_one(&client->dev, ts->irq_pin, // request the interrupt pin
                GPIOF_IN, "my touch touch gpio");
    if (ret < 0)
        return ret; // request failed, return the error code

    // reset the touch device
    gpio_direction_output(ts->rst_pin,0); // drive the reset pin low
    msleep(20); // wait 20 ms
    gpio_direction_output(ts->irq_pin,0); // drive the interrupt pin low
    msleep(2); // wait 2 ms
    gpio_direction_output(ts->rst_pin,1); // drive the reset pin high
    msleep(6); // wait 6 ms
    gpio_direction_output(ts->irq_pin, 0); // drive the interrupt pin low
    msleep(50); // wait 50 ms

    // request the interrupt
    ts->irq = gpio_to_irq(ts->irq_pin); // convert the GPIO to an interrupt number
    if(ts->irq){ // check the interrupt number
        ret = devm_request_threaded_irq(&(client->dev), ts->irq, // request a threaded interrupt
                NULL, my_touch_irq_handler,                      // interrupt handler
                IRQF_TRIGGER_FALLING | IRQF_ONESHOT,             // trigger on falling edge, one shot
                client->name, ts);
        if (ret != 0) {
            MY_DEBUG("Cannot allocate ts INT!ERRNO:%d\n", ret); // interrupt request failed, print an error
            return ret; // return the error code
        }
    }

    // allocate the input device with devm_input_allocate_device
    ts->input_dev = devm_input_allocate_device(&client->dev);
    if (!ts->input_dev) { // check the input device allocation
        dev_err(&client->dev, "Failed to allocate input device.\n"); // print an error
        return -ENOMEM; // return the out-of-memory error code
    }

    // input device name
    ts->input_dev->name = "my touch screen";
    // input device bus type: I2C
    ts->input_dev->id.bustype = BUS_I2C;

    // X axis maximum 480
    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_X, 0, 480, 0, 0);
    // Y axis maximum 800
    input_set_abs_params(ts->input_dev, ABS_MT_POSITION_Y, 0, 800, 0, 0);

    // initialize 5 multi-touch slots, direct mode
    ret = input_mt_init_slots(ts->input_dev, 5, INPUT_MT_DIRECT);
    if (ret) {
        dev_err(&client->dev, "Input mt init error\n"); // print an error
        return ret; // return the error code
    }

    // register the input device
    ret = input_register_device(ts->input_dev); // register the input device
    if (ret)
        return ret; // return the error code

    // read the version
    gt9271_read_version(client);

    return 0; // success, return 0
}
```

## Interrupt

Polling would be wasteful, so the driver reads touch data on the interrupt the screen raises on the IRQ pin when touched:

```
devm_request_threaded_irq(&(client->dev), ts->irq,   // request a threaded interrupt
                NULL, my_touch_irq_handler,          // interrupt handler
                IRQF_TRIGGER_FALLING | IRQF_ONESHOT, // trigger on falling edge, one shot
                client->name, ts);
```

## Threaded interrupt handler

`my_touch_irq_handler` reads the touch registers over I2C and reports the points:

```
static irqreturn_t my_touch_irq_handler(int irq, void *dev_id)
{
    s32 ret = -1;                        // return value, initialized to -1
    struct my_touch_dev *ts = dev_id;    // device data
    u8 addr[1] = {0x02};                 // register address, TD_STATUS in the datasheet
    u8 point_data[1+6*5]={0};            // point data buffer with room for 5 touch points
    u8 touch_num = 0;                    // number of touch points
    u8 *touch_data;                       // pointer into the point data
    int i = 0;                           // loop counter
    int event_flag, touch_id, input_x, input_y; // event information

    MY_DEBUG("irq");                    // print interrupt information

    ret = my_touch_i2c_read(ts->client, addr, sizeof(addr), point_data, sizeof(point_data)); // read the touch data
    if (ret < 0){                        // read failed
        MY_DEBUG("I2C write end_cmd error!"); // print an error
    }
    touch_num = point_data[0]&0x0f;     // get the number of touch points
    MY_DEBUG("touch_num:%d",touch_num); // print the number of touch points

    // walk through the touch points
    for(i=0; i<5; i++){
        // data of this touch point
        touch_data = &point_data[1+6*i];
        /*
        event flag of the touch point
        00b: press
        01b: release
        10b: contact
        11b: reserved
        */
        event_flag = touch_data[0] >> 6;
        if(event_flag == 0x03)continue; // reserved flag, skip this point
        touch_id = touch_data[2] >> 4;    // get the touch point ID

        MY_DEBUG("i:%d touch_id:%d event_flag:%d",i,touch_id,event_flag); // print debug information
        input_x  = ((touch_data[0]&0x0f)<<8) | touch_data[1]; // compute X
        input_y  = ((touch_data[2]&0x0f)<<8) | touch_data[3]; // compute Y

        // MY_SWAP(input_x,input_y); // uncomment to swap X and Y
        MY_DEBUG("i:%d,x:%d,y:%d",i,input_x,input_y); // print debug information
        // select the touch slot of the input device
        input_mt_slot(ts->input_dev, touch_id);

        if(event_flag == 0){ // press
            // report the press and the coordinates
            input_mt_report_slot_state(ts->input_dev, MT_TOOL_FINGER, true); // set to pressed
            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x); // report X
            input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y); // report Y
        }else if (event_flag == 2){ // held
            // report the data directly
            input_report_abs(ts->input_dev, ABS_MT_POSITION_X, 480-input_x); // report X
            input_report_abs(ts->input_dev, ABS_MT_POSITION_Y, input_y); // report Y
        }else if(event_flag == 1){ // release
            // report the event
            input_mt_report_slot_state(ts->input_dev, MT_TOOL_FINGER, false); // set to released
        }
    }
    // report pointer emulation
    input_mt_report_pointer_emulation(ts->input_dev, true);
    // sync the input events
    input_sync(ts->input_dev);
    // IRQ_HANDLED: the interrupt was handled
    return IRQ_HANDLED;
}
```

## Touch registers

**TD_STATUS.** Reading starts at `TD_STATUS` (`0x02`). The registers of each touch point include `TOUCH1_XH`, `TOUCH1_XL`, `TOUCH1_YH`, `TOUCH1_YL` and `TOUCH1_WEIGHT`; up to 5 points are read:

```
ret = my_touch_i2c_read(ts->client, addr, sizeof(addr), point_data, sizeof(point_data));
```

The low four bits of `TD_STATUS` (mask `0x0f`) hold the number of touch points:

```
touch_num = point_data[0]&0x0f;     // get the number of touch points
```

**TOUCHn_XH / TOUCHn_XL.** Bits [7:6] of `TOUCHn_XH` are the event flag: 00b press, 01b release, 10b contact (held), 11b reserved.

```
event_flag = touch_data[0] >> 6;
```

Bits [3:0] of `TOUCHn_XH` are X bits [11:8]; combine with `TOUCHn_XL` [7:0]:

```
input_x  = ((touch_data[0]&0x0f)<<8) | touch_data[1];
```

**TOUCHn_YH / TOUCHn_YL.** Bits [7:4] of `TOUCHn_YH` are the touch ID:

```
touch_id = touch_data[2] >> 4;    // get the touch point ID
```

Bits [3:0] of `TOUCHn_YH` are Y bits [11:8]; combine with `TOUCHn_YL` [7:0]:

```
input_y  = ((touch_data[2]&0x0f)<<8) | touch_data[3]; // compute Y
```

The handler then reports the data through the input subsystem calls shown above.

## Patches

From [Downloads](../../../../downloads.md), `第09章.【立创·泰山派】项目案例` > `【智能小手机】项目资料` > `7.手机综合项目` > `代码补丁`:

- Android: `3.1寸屏幕触摸驱动补丁.zip`
- Linux: `3.1寸屏幕触摸Linxu驱动补丁.zip`

## Boot logo

1. Pick an image, ideally the same size as the screen (480 x 800).
2. Convert it to BMP (an image editor, which can also resize and rotate, or an online converter such as [onlineconvertfree.com](https://onlineconvertfree.com/zh/convert-format/png-to-bmp/)).
3. Replace `logo.bmp` and `logo_kernel.bmp` in the `kernel` directory with it.
4. Rebuild and flash the kernel. A logo-related build error almost always means the BMP format is wrong; regenerate the BMP and build again.
