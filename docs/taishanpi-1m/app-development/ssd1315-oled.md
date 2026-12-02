---
title: 0.96 inch SSD1315 OLED module
sidebar_label: SSD1315 OLED
description: Drive a 0.96 inch SSD1315 I2C OLED from the TaishanPi 1M with Adafruit CircuitPython.
---

# 0.96 inch SSD1315 OLED module

Applies to: Raspberry Pi OS ported to the board (see [Raspberry Pi OS and OpenCV](./opencv-from-raspberry-pi.md)) with Adafruit Blinka. Not tested on Armbian. From the LCKFB wiki: [0.96-inch OLED monochrome module porting](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module.html).

Contributed to the LCKFB wiki by PY学习笔记.

## Module

The wiki used this [0.96 inch SSD1315 OLED module](https://item.taobao.com/item.htm?id=743386093210). Its documents: [https://pan.baidu.com/s/13AM3v12Xt1yOui30IHUl5w?pwd=52ku](https://pan.baidu.com/s/13AM3v12Xt1yOui30IHUl5w?pwd=52ku), extraction code `52ku`.

| Parameter | Value |
|---|---|
| Supply voltage | 3.3 V |
| Supply current | 9 mA |
| Module size | 27.3 x 27.8 mm |
| Resolution | 128 x 64 |
| Driver chip | SSD1315 |
| Interface | I2C |
| Pins | 4 (2.54 mm header) |

The SSD1315 drives the same way as the SSD1306, except for scrolling. It has two I2C addresses, 0x78 and 0x7A, selected externally. The controller separates commands (display settings such as contrast and addressing) from display data.

## Wiring

| SSD1315 | JLCLab TaishanPi 1M | 40-pin header |
|---|---|---|
| VCC | 3V3 | 1 |
| GND | GND | 9 |
| SCL | GPIO0_B5 (I2C2_SCL_M0) | 5 |
| SDA | GPIO0_B6 (I2C2_SDA_M0) | 3 |

## Install the driver

First set up Adafruit Blinka on the TaishanPi 1M as in the WeChat article [泰山派适配Adafruit Blinka，轻松接入CircuitPython传感器库](http://mp.weixin.qq.com/s?__biz=MzkzNDQzMTc0OA==&mid=2247484745&idx=1&sn=ceaccc85ecf4d0c110950e97c124cce8&chksm=c2bc1822f5cb91349331b3ec7fcdac7c82f4730b0a3b2b640b3555c34a0408d318dbbb7d4f4d&scene=21#wechat_redirect) (Chinese).

Adafruit's SSD1306 driver is `Adafruit_CircuitPython_SSD1306`. Install it in a terminal on the board:

```
sudo pip3 install adafruit-circuitpython-ssd1306
```

## Test the display

The wiki ran the code from Thonny on the PC with a remote Python 3 interpreter over SSH. This test fills the screen:

```
import time
from board import *
import busio
import adafruit_ssd1306

#定义I2C
i2c = busio.I2C(I2C2_SCL, I2C2_SDA)

#建立显示模块
disp = adafruit_ssd1306.SSD1306_I2C(128, 32, i2c)

#亮屏
disp.fill(1)
disp.show()
```

The pins `I2C2_SCL` and `I2C2_SDA` are the I2C pin names of the Blinka board definition. The wiki's code sets the display to 128 x 32 although the module has 128 x 64 pixels.

## Show system information

The repository [https://github.com/adafruit/Adafruit_CircuitPython_SSD1306](https://github.com/adafruit/Adafruit_CircuitPython_SSD1306) has more examples; the wiki reports they all run. This one, based on `ssd1306_stats.py`, shows the IP address, CPU load, memory and disk use:

```
import time
import subprocess

from board import *
import busio
from PIL import Image, ImageDraw, ImageFont
import adafruit_ssd1306

i2c = busio.I2C(I2C2_SCL, I2C2_SDA)
disp = adafruit_ssd1306.SSD1306_I2C(128, 32, i2c)

#清屏
disp.fill(0)
disp.show()

width = disp.width
height = disp.height
#单色位图
image = Image.new("1", (width, height))

#定义绘图对象
draw = ImageDraw.Draw(image)

#绘制一个黑色填充的矩形以清屏
draw.rectangle((0, 0, width, height), outline=0, fill=0)

#定义一些常量
padding = -2
top = padding
bottom = height - padding
x = 0

#定义字体
font = ImageFont.load_default()

while True:
    draw.rectangle((0, 0, width, height), outline=0, fill=0)

    # 调用命令显示IP、CPU、内存、存储等信息
    cmd = "hostname -I | cut -d' ' -f1"
    IP = subprocess.check_output(cmd, shell=True).decode("utf-8")
    cmd = 'cut -f 1 -d " " /proc/loadavg'
    CPU = subprocess.check_output(cmd, shell=True).decode("utf-8")
    cmd = "free -m | awk 'NR==2{printf \"Mem: %s/%s MB  %.2f%%\", $3,$2,$3*100/$2 }'"
    MemUsage = subprocess.check_output(cmd, shell=True).decode("utf-8")
    cmd = 'df -h | awk \'$NF=="/"{printf "Disk: %d/%d GB  %s", $3,$2,$5}\''
    Disk = subprocess.check_output(cmd, shell=True).decode("utf-8")

    draw.text((x, top + 0), "IP: " + IP, font=font, fill=255)
    draw.text((x, top + 8), "CPU: " + CPU, font=font, fill=255)
    draw.text((x, top + 16), MemUsage, font=font, fill=255)
    draw.text((x, top + 25), Disk, font=font, fill=255)

    # 显示信息
    disp.image(image)
    disp.show()
    time.sleep(0.1)
```

![SSD1315 OLED on a breadboard, wired to the 40-pin header, showing IP, CPU, memory and disk use](/img/taishanpi-1m/app-development/ssd1315-oled-1.webp)
