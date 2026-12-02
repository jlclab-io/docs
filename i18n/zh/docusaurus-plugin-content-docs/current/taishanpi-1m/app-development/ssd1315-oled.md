---
title: 0.96 寸 SSD1315 OLED 模块
sidebar_label: SSD1315 OLED
description: 用 Adafruit CircuitPython 在 TaishanPi 1M 上驱动 0.96 寸 SSD1315 I2C OLED。
---

# 0.96 寸 SSD1315 OLED 模块 {#096-inch-ssd1315-oled-module}

适用于：移植到板上的树莓派系统（见[树莓派系统与 OpenCV](./opencv-from-raspberry-pi.md)），配合 Adafruit Blinka。未在 Armbian 上公开测试。来源：LCKFB wiki [0.96寸 OELD单色模块移植](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-ssd1315-oled-module.html)。

由 PY学习笔记 贡献到 LCKFB wiki。

## 模块 {#module}

wiki 使用的是这款 [0.96 寸 SSD1315 OLED 模块](https://item.taobao.com/item.htm?id=743386093210)。资料下载：[https://pan.baidu.com/s/13AM3v12Xt1yOui30IHUl5w?pwd=52ku](https://pan.baidu.com/s/13AM3v12Xt1yOui30IHUl5w?pwd=52ku)，提取码 `52ku`。

| 参数 | 值 |
|---|---|
| 工作电压 | 3.3 V |
| 工作电流 | 9 mA |
| 模块尺寸 | 27.3 x 27.8 mm |
| 分辨率 | 128 x 64 |
| 驱动芯片 | SSD1315 |
| 通信协议 | I2C |
| 管脚 | 4 Pin（2.54 mm 排针） |

SSD1315 除滚动功能外，驱动方式与 SSD1306 相同。它有两个 I2C 地址 0x78 和 0x7A，可通过外部设置选择。控制器区分指令（对比度、寻址等显示参数）和显示数据。

## 接线 {#wiring}

| SSD1315 | JLCLab TaishanPi 1M | 40 针排针 |
|---|---|---|
| VCC | 3V3 | 1 |
| GND | GND | 9 |
| SCL | GPIO0_B5（I2C2_SCL_M0） | 5 |
| SDA | GPIO0_B6（I2C2_SDA_M0） | 3 |

## 安装驱动 {#install-the-driver}

先参考公众号文章[泰山派适配Adafruit Blinka，轻松接入CircuitPython传感器库](http://mp.weixin.qq.com/s?__biz=MzkzNDQzMTc0OA==&mid=2247484745&idx=1&sn=ceaccc85ecf4d0c110950e97c124cce8&chksm=c2bc1822f5cb91349331b3ec7fcdac7c82f4730b0a3b2b640b3555c34a0408d318dbbb7d4f4d&scene=21#wechat_redirect)，为 TaishanPi 1M 适配 Adafruit Blinka。

Adafruit 的 SSD1306 驱动库是 `Adafruit_CircuitPython_SSD1306`，在板上终端安装：

```
sudo pip3 install adafruit-circuitpython-ssd1306
```

## 测试屏幕 {#test-the-display}

wiki 在 PC 上的 Thonny 里通过 SSH 使用远程 Python 3 运行代码。下面的测试代码点亮整屏：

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

`I2C2_SCL`、`I2C2_SDA` 是 Blinka 板级定义中的 I2C 引脚名。wiki 代码里把屏幕设为 128 x 32，而模块实际是 128 x 64 像素。

## 显示系统信息 {#show-system-information}

[https://github.com/adafruit/Adafruit_CircuitPython_SSD1306](https://github.com/adafruit/Adafruit_CircuitPython_SSD1306) 仓库里有不少示例，wiki 称测试均可正常运行。下面这个基于 `ssd1306_stats.py`，显示 IP、CPU 负载、内存和存储用量：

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

![面包板上的 SSD1315 OLED 接到 40 针排针，显示 IP、CPU、内存和存储用量](/img/taishanpi-1m/app-development/ssd1315-oled-1.webp)
