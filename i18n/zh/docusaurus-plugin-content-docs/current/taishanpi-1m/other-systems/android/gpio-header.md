---
title: Android 40 针排针测试
sidebar_label: 40 针排针
description: 在 LCKFB Android 镜像上测试 TaishanPi 1M 40 针排针的 GPIO、串口、红外、I2C、SPI 和 PWM。
---

# Android 40 针排针测试 {#android-40-pin-header-tests}

适用于：LCKFB 官方 Android 镜像。来源：LCKFB wiki [Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)。

JLCLab TaishanPi 1M 板载一个 40 针、2.54 mm 间距的贴片排针。默认引脚功能按树莓派排列，默认固件中的 GPIO 驱动也按此分配。很多引脚还支持其他复用功能（串口、PWM、音频等），需要自己改驱动。默认功能和复用功能见[硬件信息：40 针排针](../../hardware/index.md#40-pin-header)。

![TaishanPi 1M 40 针排针原理图及默认信号名](/img/taishanpi-1m/other-systems/buildroot-5.webp)

以下测试基于默认功能，板子已烧录 LCKFB Android 镜像。命令在 `adb shell` 中运行。

## GPIO {#gpio}

排针上除 12 个电源引脚外还有 28 个 IO 引脚，都可以作普通 GPIO 使用，但其中一些已被驱动默认配置为其他功能，剩下 14 个可用于 GPIO 测试（wiki 引脚表中标红）。下面以 GPIO0_B7（37 脚）为例，其他引脚类似。

:::warning
输入测试时必须串一个 10 kΩ 电阻，另一端只接 GND 或 3.3 V。不要接到 5 V，以免烧坏 GPIO。
:::

### 接线 {#gpio-wiring}

输出测试：用逻辑分析仪或万用表测 37 脚（GPIO0_B7）对 39 脚（GND）的电平。

![GPIO0_B7 输出测试：37 脚和 GND 接逻辑分析仪](/img/taishanpi-1m/other-systems/buildroot-6.webp)

输入测试：37 脚经 10 kΩ 电阻接 GND（39 脚）模拟低电平，或接 VCC_3V3（1 脚）模拟高电平。

![GPIO0_B7 输入低电平测试：37 脚经 10 kΩ 电阻接 GND](/img/taishanpi-1m/other-systems/buildroot-7.webp)

![GPIO0_B7 输入高电平测试：37 脚经 10 kΩ 电阻接 3.3 V](/img/taishanpi-1m/other-systems/buildroot-8.webp)

### 引脚 ID {#pin-number}

sysfs 需要引脚 ID。RK3566 的 GPIO 名称（如 GPIO0_B7）由三部分组成：

- 控制器（bank）：RK3566 有 GPIO0 到 GPIO4 五个控制器，每个有 A、B、C、D 四个端口，每个端口 8 个引脚，共 32 个。
- 端口（port）：A、B、C、D 分别对应 0 到 3。
- 索引（pin）：0 到 7。

ID = 32 x bank + 8 x port + pin。GPIO0_B7：32 x 0 + 1 x 8 + 7 = 15。

### 输出 {#gpio-output}

```
rk3566_tspi:/ # su
rk3566_tspi:/ # echo 15 > /sys/class/gpio/export
rk3566_tspi:/ # echo out > /sys/class/gpio/gpio15/direction
rk3566_tspi:/ # echo 1 > /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 0 > /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 15> /sys/class/gpio/unexport
```

依次为：获取 root 权限，导出 15 号引脚，设为输出，输出高电平，输出低电平，解除导出。逻辑分析仪上可以看到电平变化。

### 输入 {#gpio-input}

```
rk3566_tspi:/ # su
rk3566_tspi:/ # echo 15 > /sys/class/gpio/export
rk3566_tspi:/ # echo in > /sys/class/gpio/gpio15/direction
rk3566_tspi:/ # cat /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 15> /sys/class/gpio/unexport
```

`value` 读出 1 或 0，取决于引脚上的实际电平。

如果引脚已被设备驱动复用，`export` 会失败，看不到 `gpioN` 目录。

## 串口 {#uart}

排针上很多引脚可以复用为串口（见复用表）；按默认功能，排针上引出的是 UART3。

:::note
wiki 正文写的是 8、9 脚，接线表把 9 脚列为 UART3_RX_M1。而 wiki 的排针原理图（上图）显示 UART3_TX_M1 在 8 脚、UART3_RX_M1 在 10 脚，9 脚是 GND。接线前请以原理图为准核对。
:::

### 接线 {#uart-wiring}

使用 USB 转 TTL 工具，例如 CH340：UART3_TX_M1 接 CH340 的 RXD，UART3_RX_M1 接 TXD，GND（39 脚）共地。

![CH340 USB 转 TTL 工具接到 40 针排针上的 UART3](/img/taishanpi-1m/other-systems/buildroot-9.webp)

CH340 插入电脑后，设备管理器多出一个串口。用串口终端打开它（wiki 用 electerm，端口 COM34），波特率 9600，其他默认。

### 测试 {#uart-test}

UART3 对应 `/dev/ttyS3`：

<details>
<summary><code>ls /dev/</code> 输出</summary>

```
rk3566_tspi:/ # ls /dev/
__properties__                              fscklogs     kmsg                rga            usb-ffs
ashmem                                      full         kmsg_debug          rtc0           usb_accessory
ashmeme02e9dfb-e7c9-4b5a-93ea-453a4d62e115  fuse         loop-control        snd            v4l-subdev0
binder                                      gpiochip0    mali0               socket         v4l-subdev1
binderfs                                    gpiochip1    media0              spi_misc_test  v4l-subdev2
blkio                                       gpiochip2    memcg               stderr         vendor_storage
block                                       gpiochip3    memory_bandwidth    stdin          video0
boringssl                                   gpiochip4    mmcblk2rpmb         stdout         video1
bus                                         gpiochip5    mpp_service         stune          video2
cgroup_info                                 graphics     net                 sw_sync        video3
console                                     hw_random    network_latency     tee0           video4
cpu_dma_latency                             hwbinder     network_throughput  teepriv0       video5
cpu_variant:arm                             i2c-0        null                tty            video6
cpu_variant:arm64                           i2c-2        opteearmtz00        ttyFIQ0        video7
cpuctl                                      i2c-3        pmsg0               ttyS1          video8
cpuset                                      i2c-4        ppp                 ttyS3          vndbinder
device-mapper                               i2c-6        ptmx                tun            watchdog
dri                                         iio:device0  pts                 uhid           watchdog0
event-log-tags                              input        random              uinput         zero
fd                                          ion          rfkill              urandom
```

</details>

板子的串口参数必须与电脑上的串口工具一致，否则会乱码或收不到。一般格式：

```
stty -F /dev/ttyS3 <波特率> cs<数据位> <奇偶校验> <停止位> <流控制>
```

- 波特率：常用 9600、115200。
- 数据位：5、6、7、8，一般为 8。
- 奇偶校验：`-parity`（无校验）、`even`（偶校验）、`odd`（奇校验）。
- 停止位：`-cstopb` 为 1 位，`cstopb` 为 2 位。
- 流控制：`crtscts` 启用 RTS/CTS 硬件流控，`-crtscts` 禁用。

这里只需设置波特率：

```
rk3566_tspi:/ # stty -F /dev/ttyS3 9600
```

发送 `lckfb-tspi`，电脑串口终端中正常显示：

```
rk3566_tspi:/ # echo "lckfb-tspi" > /dev/ttyS3
```

接收：在板子上运行 `cat`，然后在电脑串口终端输入任意字符（wiki 输入 `abcdefg1234567`）并回车发送，板子上即可收到。

```
rk3566_tspi:/ # cat /dev/ttyS3
```

## 红外接收 {#infrared-receiver}

32 脚（PWM15_IR_M0）可用作红外遥控接收。需要一个红外遥控器和一个红外接收头，例如 [IRM-56384](https://item.szlcsc.com/73157.html)。

### 接线 {#ir-wiring}

| 排针引脚 | 功能 | IRM-56384 |
|---|---|---|
| 32 | PWM15_IR_M0 | 1（OUT） |
| 39 | GND | 2（GND） |
| 1 | VCC_3V3 | 3（Vs） |

注意不要接反或接错。

![IRM-56384 红外接收头接到 1、32、39 脚](/img/taishanpi-1m/other-systems/buildroot-10.webp)

### 测试 {#ir-test}

默认固件中的按键值不是固定的，可以在驱动中修改。遥控时对准接收头凸起的一面，在 ADB 中查看事件：

```
rk3566_tspi:/ # getevent
add device 1: /dev/input/event2
  name:     "adc-keys"
add device 2: /dev/input/event0
  name:     "fe700030.pwm"
add device 3: /dev/input/event1
  name:     "rk805 pwrkey"
/dev/input/event0: 0001 0002 00000001
....................................
```

每行格式为 `/dev/input/eventX: EV_TYPE CODE VALUE`：上报事件的设备、事件类型、事件代码（哪个按键或事件）、事件值（状态，例如按下或松开）。每按一个键，`fe700030.pwm` 就上报事件。`getevent` 会上报所有输入事件，包括触摸、鼠标等，测试时最好先断开这些设备。

## I2C {#i2c}

排针上引出了 I2C2 和 I2C3 两组 I2C。正常测试需要总线上挂设备、IO 接上拉电阻并写好设备驱动。wiki 用的是简单粗暴的方法：板上这些 I2C 引脚没有上拉电阻，所以只能测 I2C2，因为它的引脚默认上拉。原理图中 GPIO0_B5/6_u 的 `u` 表示上拉，GPIO3_B5/6_d（I2C3）的 `d` 表示下拉。

### 接线 {#i2c-wiring}

| 排针引脚 | 功能 | 逻辑分析仪 |
|---|---|---|
| 3 | I2C2_SDA_M0 | 通道 0 |
| 5 | I2C2_SCL_M0 | 通道 1 |
| 39 | GND | GND |

wiki 的接线表把 5 脚标为 I2C2_SDA_M0；其原理图中 5 脚是 I2C2_SCL_M0。

![40 针排针的 3、5 脚和 GND 接逻辑分析仪](/img/taishanpi-1m/other-systems/buildroot-11.webp)

### 测试 {#i2c-test}

列出 I2C 总线：

```
rk3566_tspi:/ # ls /sys/class/i2c-dev/
i2c-0/  i2c-2/  i2c-3/  i2c-4/  i2c-6/
```

往 i2c-2 总线写任意数据，逻辑分析仪可以抓到波形：

```
rk3566_tspi:/ # echo -n " " > /dev/i2c-2
```

## SPI {#spi}

排针上引出了一组 SPI（SPI3）。

### 接线 {#spi-wiring}

| 排针引脚 | 功能 | 逻辑分析仪 |
|---|---|---|
| 23 | SPI3_CLK_M1 | 通道 0 |
| 21 | SPI3_MISO_M1 | 通道 1 |
| 19 | SPI3_MOSI_M1 | 通道 2 |
| 24 | SPI3_CS_M1 | 通道 3 |
| 39 | GND | GND |

![40 针排针的 SPI3 引脚接逻辑分析仪](/img/taishanpi-1m/other-systems/buildroot-12.webp)

### 测试 {#spi-test}

测试节点 `/dev/spi_misc_test` 的格式是 `echo 类型 id 循环次数 传输长度`，以及 `echo setspeed id 频率（Hz）`：

```
echo write 0 10 255 > /dev/spi_misc_test
echo write 0 10 255 init.rc > /dev/spi_misc_test
echo read 0 10 255 > /dev/spi_misc_test
echo loop 0 10 255 > /dev/spi_misc_test
echo setspeed 0 1000000 > /dev/spi_misc_test
```

写测试：先让逻辑分析仪开始采样，再对 ID 0 写入一次 0 到 255，逻辑分析仪即可抓到数据：

```
rk3566_tspi:/ # echo write 0 1 255 > /dev/spi_misc_test
```

## PWM {#pwm}

排针上很多引脚可以复用为 PWM（见复用表）。按默认功能，12、33、35 脚是 PWM。

### 接线 {#pwm-wiring}

| 排针引脚 | 功能 | 逻辑分析仪 |
|---|---|---|
| 35 | PWM9_M0 | 通道 0 |
| 33 | PWM8_M0 | 通道 1 |
| 12 | PWM14_M0 | 通道 2 |
| 39 | GND | GND |

![40 针排针的 PWM 引脚接逻辑分析仪](/img/taishanpi-1m/other-systems/buildroot-13.webp)

### 命令行使用 PWM {#use-pwm-from-the-shell}

找到 PWM 设备。pwm4（`fe6e0000`）是 eDP 屏背光；pwm14 是 `fe700020`，pwm9 是 `fe6f0010`，pwm8 是 `fe6f0000`：

```
rk3566_tspi:/ # find . -name "pwm"
./sys/devices/platform/fe6e0000.pwm/pwm
./sys/devices/platform/fe700020.pwm/pwm
./sys/devices/platform/fe6f0010.pwm/pwm
./sys/devices/platform/fe6f0000.pwm/pwm
```

以 pwm8 为例：

```
rk3566_tspi:/ # ls /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/
device  export  npwm  power  subsystem  uevent  unexport
```

导出通道。通道从 0 开始，对应原理图上 `pwmx_mx` 中的 `mx`；pwm8_m0 即通道 0。导出后多出一个 `pwm0` 目录：

```
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/export
rk3566_tspi:/ # ls /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/
device  export  npwm  power  pwm0  subsystem  uevent  unexport
```

设置周期（单位 ns，1000000000 即 1 秒）、占空比（这里 50%）和极性。`normal` 时高电平为占空部分，`inverted` 相反。

```
rk3566_tspi:/ # echo 1000000000> /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/period
rk3566_tspi:/ # echo 500000000> /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/duty_cycle
rk3566_tspi:/ # echo 'normal' > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/polarity
```

启动和停止：

```
rk3566_tspi:/ # echo 1 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/enable
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/enable
```

解除导出：

```
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/unexport
```

### 测试 {#pwm-test}

三个通道同时输出，用逻辑分析仪抓波形（wiki 称为 PWM8、PWM9、PWM10；第三个是 `fe700020`，即 pwm14）：

```
echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/export
echo 0 > /sys/devices/platform/fe6f0010.pwm/pwm/pwmchip2/export
echo 0 > /sys/devices/platform/fe700020.pwm/pwm/pwmchip3/export
echo 1000000000> /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/period
echo 1000000000 > /sys/devices/platform/fe6f0010.pwm/pwm/pwmchip2/pwm0/period
echo 1000000000 > /sys/devices/platform/fe700020.pwm/pwm/pwmchip3/pwm0/period
echo 500000000 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/duty_cycle
echo 250000000 > /sys/devices/platform/fe6f0010.pwm/pwm/pwmchip2/pwm0/duty_cycle
echo 100000000 > /sys/devices/platform/fe700020.pwm/pwm/pwmchip3/pwm0/duty_cycle
echo 'normal' > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/polarity
echo 'normal' > /sys/devices/platform/fe6f0010.pwm/pwm/pwmchip2/pwm0/polarity
echo 'normal' > /sys/devices/platform/fe700020.pwm/pwm/pwmchip3/pwm0/polarity
echo 1 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/enable
echo 1 > /sys/devices/platform/fe6f0010.pwm/pwm/pwmchip2/pwm0/enable
echo 1 > /sys/devices/platform/fe700020.pwm/pwm/pwmchip3/pwm0/enable
```
