---
title: Buildroot 40-pin header tests
sidebar_label: 40-pin header
description: Test GPIO, UART, infrared, I2C, SPI and PWM on the 40-pin header of the TaishanPi 1M with the LCKFB Buildroot image.
---

# Buildroot 40-pin header tests {#buildroot-40-pin-header-tests}

Applies to: the LCKFB vendor Buildroot image. Not tested on Armbian. From the LCKFB wiki: [Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html).

The JLCLab TaishanPi 1M has a 40-pin, 2.54 mm pitch SMD header. Its default pin functions follow the Raspberry Pi layout, and the GPIO driver in the default image is set up to match. Many pins also support other functions (UART, PWM, audio and more); those need your own driver changes. The default functions and the alternative functions are listed in [Hardware: 40-pin header](../../hardware/index.md#40-pin-header).

![Schematic of the TaishanPi 1M 40-pin header with default signal names](/img/taishanpi-1m/other-systems/buildroot-5.webp)

The tests below use the default functions. Write an LCKFB Buildroot, Ubuntu or Debian image first (cloud drive: `第06章.【立创·泰山派】系统镜像`, see [Downloads](../../downloads.md)). The command examples are copied from the wiki and show the Android prompt `rk3566_tspi:/ #`; the commands are the same on Buildroot.

## GPIO {#gpio}

Besides 12 power pins, the header has 28 I/O pins. All 28 can work as plain GPIO, but some are already assigned to other functions by the drivers, which leaves 14 pins free for GPIO tests (marked in red in the wiki's pin table). The example uses GPIO0_B7 (pin 37); the others work the same way.

:::warning
For the input test, put a 10 kΩ resistor in series and connect only to GND or 3.3 V. Never connect a GPIO to 5 V.
:::

### Wiring {#gpio-wiring}

Output test: measure pin 37 (GPIO0_B7) against pin 39 (GND) with a logic analyzer or multimeter.

![GPIO0_B7 output test: pin 37 and GND to a logic analyzer](/img/taishanpi-1m/other-systems/buildroot-6.webp)

Input test: connect pin 37 through a 10 kΩ resistor to GND (pin 39) for a low level, or to VCC_3V3 (pin 1) for a high level.

![GPIO0_B7 input low test: 10 kΩ resistor from pin 37 to GND](/img/taishanpi-1m/other-systems/buildroot-7.webp)

![GPIO0_B7 input high test: 10 kΩ resistor from pin 37 to 3.3 V](/img/taishanpi-1m/other-systems/buildroot-8.webp)

### Pin number {#pin-number}

The sysfs interface needs the pin number. An RK3566 GPIO name such as GPIO0_B7 has three parts:

- Bank: the RK3566 has five GPIO controllers, GPIO0 to GPIO4. Each has four ports with eight pins, so 32 pins per bank.
- Port: A, B, C, D, numbered 0 to 3.
- Pin: 0 to 7.

Number = 32 x bank + 8 x port + pin. For GPIO0_B7: 32 x 0 + 1 x 8 + 7 = 15.

### Output {#gpio-output}

```
rk3566_tspi:/ # su
rk3566_tspi:/ # echo 15 > /sys/class/gpio/export
rk3566_tspi:/ # echo out > /sys/class/gpio/gpio15/direction
rk3566_tspi:/ # echo 1 > /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 0 > /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 15> /sys/class/gpio/unexport
```

In order: get root, export pin 15, set it as output, drive it high, drive it low, release it. The logic analyzer shows the level change.

### Input {#gpio-input}

```
rk3566_tspi:/ # su
rk3566_tspi:/ # echo 15 > /sys/class/gpio/export
rk3566_tspi:/ # echo in > /sys/class/gpio/gpio15/direction
rk3566_tspi:/ # cat /sys/class/gpio/gpio15/value
rk3566_tspi:/ # echo 15> /sys/class/gpio/unexport
```

`value` reads 1 or 0, following the level on the pin.

If a pin is already used by a device driver, `export` fails and no `gpioN` directory appears.

## UART {#uart}

Many header pins can be muxed to UART (see the pin table); with the default functions, UART3 is on the header.

:::note
The wiki text names pins 8 and 9 in one place and pins 9 and 10 in another, and its wiring table lists pin 9 as UART3_RX_M1. The wiki's header schematic (above) shows UART3_TX_M1 on pin 8 and UART3_RX_M1 on pin 10, with pin 9 as GND. Check the schematic before wiring.
:::

### Wiring {#uart-wiring}

Use a USB to TTL adapter such as a CH340: UART3_TX_M1 to the adapter's RXD, UART3_RX_M1 to its TXD, and GND (pin 39) to GND.

![CH340 USB to TTL adapter wired to UART3 on the 40-pin header](/img/taishanpi-1m/other-systems/buildroot-9.webp)

When the CH340 is plugged in, Device Manager on the PC shows a new serial port. Open it in a serial terminal (the wiki uses electerm, on COM34) at 9600 baud, other settings default.

### Test {#uart-test}

UART3 is `/dev/ttyS3`:

<details>
<summary><code>ls /dev/</code> output</summary>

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

The port settings must match the terminal on the PC, or the data is garbled or missing. The general form:

```
stty -F /dev/ttyS3 <baud> cs<data bits> <parity> <stop bits> <flow control>
```

- baud: commonly 9600 or 115200.
- data bits: 5, 6, 7 or 8; usually 8.
- parity: `-parity` (none), `even` or `odd`.
- stop bits: `-cstopb` for 1, `cstopb` for 2.
- flow control: `crtscts` enables RTS/CTS, `-crtscts` disables it.

Only the baud rate needs setting here:

```
rk3566_tspi:/ # stty -F /dev/ttyS3 9600
```

Send `lckfb-tspi`; it appears in the PC terminal:

```
rk3566_tspi:/ # echo "lckfb-tspi" > /dev/ttyS3
```

Receive: run `cat` on the board, then type text in the PC terminal (the wiki sends `abcdefg1234567`) and press Enter. The text appears on the board.

```
rk3566_tspi:/ # cat /dev/ttyS3
```

## Infrared receiver {#infrared-receiver}

Pin 32 (PWM15_IR_M0) works as an infrared remote receiver input. You need an IR remote and a receiver such as the [IRM-56384](https://item.szlcsc.com/73157.html).

### Wiring {#ir-wiring}

| Header pin | Function | IRM-56384 |
|---|---|---|
| 32 | PWM15_IR_M0 | 1 (OUT) |
| 39 | GND | 2 (GND) |
| 1 | VCC_3V3 | 3 (Vs) |

Do not reverse or misplace the wires.

![IRM-56384 infrared receiver wired to pins 1, 32 and 39](/img/taishanpi-1m/other-systems/buildroot-10.webp)

### Test {#ir-test}

The key codes in the default image are not fixed; they can be changed in the driver. Point the remote at the domed face of the receiver.

Open a shell (`adb shell` from the PC, or the serial console) and run `evtest`. The receiver is `fe700030.pwm`, here `event0`:

```
root@RK356X:/# evtest
No device specified, trying to scan all of /dev/input/event*
Available devices:
/dev/input/event0:      fe700030.pwm
/dev/input/event1:      rk805 pwrkey
/dev/input/event2:      adc-keys
/dev/input/event3:      SEM USB Keyboard
/dev/input/event4:      SEM USB Keyboard Consumer Control
/dev/input/event5:      SEM USB Keyboard System Control
/dev/input/event6:       USB OPTICAL MOUSE
Select the device event number [0-6]: 0
```

`evtest` lists the supported events and waits. Each key press reports a key event:

<details>
<summary><code>evtest</code> output, keys 1 to 9 and the other keys pressed</summary>

```
Input driver version is 1.0.1
Input device ID: bus 0x19 vendor 0x524b product 0x6 version 0x100
Input device name: "fe700030.pwm"
Supported events:
  Event type 0 (EV_SYN)
  Event type 1 (EV_KEY)
    Event code 2 (KEY_1)
    Event code 3 (KEY_2)
    Event code 4 (KEY_3)
    Event code 5 (KEY_4)
    Event code 6 (KEY_5)
    Event code 7 (KEY_6)
    Event code 8 (KEY_7)
    Event code 9 (KEY_8)
    Event code 10 (KEY_9)
    Event code 11 (KEY_0)
    Event code 28 (KEY_ENTER)
    Event code 103 (KEY_UP)
    Event code 105 (KEY_LEFT)
    Event code 106 (KEY_RIGHT)
    Event code 108 (KEY_DOWN)
    Event code 139 (KEY_MENU)
    Event code 143 (KEY_WAKEUP)
    Event code 158 (KEY_BACK)
Properties:
Testing ... (interrupt to exit)
Event: time 1501837310.364775, type 1 (EV_KEY), code 2 (KEY_1), value 1
Event: time 1501837310.364775, -------------- SYN_REPORT ------------
Event: time 1501837310.452543, type 1 (EV_KEY), code 2 (KEY_1), value 0
Event: time 1501837310.452543, -------------- SYN_REPORT ------------
Event: time 1501837311.467120, type 1 (EV_KEY), code 3 (KEY_2), value 1
Event: time 1501837311.467120, -------------- SYN_REPORT ------------
Event: time 1501837311.555874, type 1 (EV_KEY), code 3 (KEY_2), value 0
Event: time 1501837311.555874, -------------- SYN_REPORT ------------
Event: time 1501837312.385465, type 1 (EV_KEY), code 4 (KEY_3), value 1
Event: time 1501837312.385465, -------------- SYN_REPORT ------------
Event: time 1501837312.472543, type 1 (EV_KEY), code 4 (KEY_3), value 0
Event: time 1501837312.472543, -------------- SYN_REPORT ------------
Event: time 1501837313.361106, type 1 (EV_KEY), code 5 (KEY_4), value 1
Event: time 1501837313.361106, -------------- SYN_REPORT ------------
Event: time 1501837313.449207, type 1 (EV_KEY), code 5 (KEY_4), value 0
Event: time 1501837313.449207, -------------- SYN_REPORT ------------
Event: time 1501837314.189838, type 1 (EV_KEY), code 6 (KEY_5), value 1
Event: time 1501837314.189838, -------------- SYN_REPORT ------------
Event: time 1501837314.279211, type 1 (EV_KEY), code 6 (KEY_5), value 0
Event: time 1501837314.279211, -------------- SYN_REPORT ------------
Event: time 1501837315.092537, type 1 (EV_KEY), code 7 (KEY_6), value 1
Event: time 1501837315.092537, -------------- SYN_REPORT ------------
Event: time 1501837315.179209, type 1 (EV_KEY), code 7 (KEY_6), value 0
Event: time 1501837315.179209, -------------- SYN_REPORT ------------
Event: time 1501837316.033009, type 1 (EV_KEY), code 8 (KEY_7), value 1
Event: time 1501837316.033009, -------------- SYN_REPORT ------------
Event: time 1501837316.215876, type 1 (EV_KEY), code 8 (KEY_7), value 0
Event: time 1501837316.215876, -------------- SYN_REPORT ------------
Event: time 1501837316.618831, type 1 (EV_KEY), code 9 (KEY_8), value 1
Event: time 1501837316.618831, -------------- SYN_REPORT ------------
Event: time 1501837316.705897, type 1 (EV_KEY), code 9 (KEY_8), value 0
Event: time 1501837316.705897, -------------- SYN_REPORT ------------
Event: time 1501837317.125009, type 1 (EV_KEY), code 10 (KEY_9), value 1
Event: time 1501837317.125009, -------------- SYN_REPORT ------------
Event: time 1501837317.415869, type 1 (EV_KEY), code 10 (KEY_9), value 0
Event: time 1501837317.415869, -------------- SYN_REPORT ------------
Event: time 1501837318.266577, type 1 (EV_KEY), code 158 (KEY_BACK), value 1
Event: time 1501837318.266577, -------------- SYN_REPORT ------------
Event: time 1501837318.355877, type 1 (EV_KEY), code 158 (KEY_BACK), value 0
Event: time 1501837318.355877, -------------- SYN_REPORT ------------
Event: time 1501837319.090688, type 1 (EV_KEY), code 158 (KEY_BACK), value 1
Event: time 1501837319.090688, -------------- SYN_REPORT ------------
Event: time 1501837319.179209, type 1 (EV_KEY), code 158 (KEY_BACK), value 0
Event: time 1501837319.179209, -------------- SYN_REPORT ------------
Event: time 1501837319.699848, type 1 (EV_KEY), code 11 (KEY_0), value 1
Event: time 1501837319.699848, -------------- SYN_REPORT ------------
Event: time 1501837319.789204, type 1 (EV_KEY), code 11 (KEY_0), value 0
Event: time 1501837319.789204, -------------- SYN_REPORT ------------
Event: time 1501837320.142705, type 1 (EV_KEY), code 139 (KEY_MENU), value 1
Event: time 1501837320.142705, -------------- SYN_REPORT ------------
Event: time 1501837320.229168, type 1 (EV_KEY), code 139 (KEY_MENU), value 0
Event: time 1501837320.229168, -------------- SYN_REPORT ------------
Event: time 1501837321.620284, type 1 (EV_KEY), code 105 (KEY_LEFT), value 1
Event: time 1501837321.620284, -------------- SYN_REPORT ------------
Event: time 1501837321.709208, type 1 (EV_KEY), code 105 (KEY_LEFT), value 0
Event: time 1501837321.709208, -------------- SYN_REPORT ------------
Event: time 1501837322.118815, type 1 (EV_KEY), code 103 (KEY_UP), value 1
Event: time 1501837322.118815, -------------- SYN_REPORT ------------
Event: time 1501837322.205869, type 1 (EV_KEY), code 103 (KEY_UP), value 0
Event: time 1501837322.205869, -------------- SYN_REPORT ------------
Event: time 1501837322.636656, type 1 (EV_KEY), code 106 (KEY_RIGHT), value 1
Event: time 1501837322.636656, -------------- SYN_REPORT ------------
Event: time 1501837322.819202, type 1 (EV_KEY), code 106 (KEY_RIGHT), value 0
Event: time 1501837322.819202, -------------- SYN_REPORT ------------
Event: time 1501837323.318256, type 1 (EV_KEY), code 108 (KEY_DOWN), value 1
Event: time 1501837323.318256, -------------- SYN_REPORT ------------
Event: time 1501837323.405873, type 1 (EV_KEY), code 108 (KEY_DOWN), value 0
Event: time 1501837323.405873, -------------- SYN_REPORT ------------
Event: time 1501837323.817954, type 1 (EV_KEY), code 28 (KEY_ENTER), value 1
Event: time 1501837323.817954, -------------- SYN_REPORT ------------
Event: time 1501837323.905869, type 1 (EV_KEY), code 28 (KEY_ENTER), value 0
Event: time 1501837323.905869, -------------- SYN_REPORT ------------
```

</details>

## I2C {#i2c}

The header carries two I2C buses, I2C2 and I2C3. A proper test needs a device on the bus, pull-up resistors and a device driver. The wiki does a crude test instead: the board has no pull-up resistors on these pins, so only I2C2 can be tested, because its pins are pulled up by default. In the schematic, GPIO0_B5/6_u has `u` for pull-up, while GPIO3_B5/6_d (I2C3) has `d` for pull-down.

### Wiring {#i2c-wiring}

| Header pin | Function | Logic analyzer |
|---|---|---|
| 3 | I2C2_SDA_M0 | channel 0 |
| 5 | I2C2_SCL_M0 | channel 1 |
| 39 | GND | GND |

The wiki's table labels pin 5 as I2C2_SDA_M0; its schematic shows I2C2_SCL_M0 on pin 5.

![Pins 3, 5 and GND of the 40-pin header wired to a logic analyzer](/img/taishanpi-1m/other-systems/buildroot-11.webp)

### Test {#i2c-test}

List the I2C buses:

```
rk3566_tspi:/ # ls /sys/class/i2c-dev/
i2c-0/  i2c-2/  i2c-3/  i2c-4/  i2c-6/
```

Write any data to bus 2; the logic analyzer captures the waveform:

```
rk3566_tspi:/ # echo -n " " > /dev/i2c-2
```

## SPI {#spi}

One SPI bus, SPI3, is on the header.

### Wiring {#spi-wiring}

| Header pin | Function | Logic analyzer |
|---|---|---|
| 23 | SPI3_CLK_M1 | channel 0 |
| 21 | SPI3_MISO_M1 | channel 1 |
| 19 | SPI3_MOSI_M1 | channel 2 |
| 24 | SPI3_CS_M1 | channel 3 |
| 39 | GND | GND |

![SPI3 pins of the 40-pin header wired to a logic analyzer](/img/taishanpi-1m/other-systems/buildroot-12.webp)

### Test {#spi-test}

The test device `/dev/spi_misc_test` takes `echo <type> <id> <loops> <length>`, and `echo setspeed <id> <frequency in Hz>`:

```
echo write 0 10 255 > /dev/spi_misc_test
echo write 0 10 255 init.rc > /dev/spi_misc_test
echo read 0 10 255 > /dev/spi_misc_test
echo loop 0 10 255 > /dev/spi_misc_test
echo setspeed 0 1000000 > /dev/spi_misc_test
```

Write test: start sampling on the logic analyzer, then write bytes 0 to 255 once to ID 0. The analyzer captures the data.

```
rk3566_tspi:/ # echo write 0 1 255 > /dev/spi_misc_test
```

## PWM {#pwm}

Many header pins can be muxed to PWM (see the pin table). With the default functions, pins 12, 33 and 35 carry PWM.

### Wiring {#pwm-wiring}

| Header pin | Function | Logic analyzer |
|---|---|---|
| 35 | PWM9_M0 | channel 0 |
| 33 | PWM8_M0 | channel 1 |
| 12 | PWM14_M0 | channel 2 |
| 39 | GND | GND |

![PWM pins of the 40-pin header wired to a logic analyzer](/img/taishanpi-1m/other-systems/buildroot-13.webp)

### Use PWM from the shell {#use-pwm-from-the-shell}

Find the PWM devices. pwm4 (`fe6e0000`) drives the eDP backlight; pwm14 is `fe700020`, pwm9 `fe6f0010`, pwm8 `fe6f0000`:

```
rk3566_tspi:/ # find . -name "pwm"
./sys/devices/platform/fe6e0000.pwm/pwm
./sys/devices/platform/fe700020.pwm/pwm
./sys/devices/platform/fe6f0010.pwm/pwm
./sys/devices/platform/fe6f0000.pwm/pwm
```

The example uses pwm8:

```
rk3566_tspi:/ # ls /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/
device  export  npwm  power  subsystem  uevent  unexport
```

Export the channel. Channels start at 0 and match the `mx` in `pwmx_mx` in the schematic; pwm8_m0 is channel 0. A `pwm0` directory appears:

```
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/export
rk3566_tspi:/ # ls /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/
device  export  npwm  power  pwm0  subsystem  uevent  unexport
```

Set the period (in ns; 1000000000 is one second), the duty cycle (50 % here) and the polarity. With `normal`, the high level is the active part of the duty cycle; `inverted` is the reverse.

```
rk3566_tspi:/ # echo 1000000000> /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/period
rk3566_tspi:/ # echo 500000000> /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/duty_cycle
rk3566_tspi:/ # echo 'normal' > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/polarity
```

Start and stop:

```
rk3566_tspi:/ # echo 1 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/enable
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/pwm0/enable
```

Release the channel:

```
rk3566_tspi:/ # echo 0 > /sys/devices/platform/fe6f0000.pwm/pwm/pwmchip1/unexport
```

### Test {#pwm-test}

Three channels at once, captured with the logic analyzer (the wiki calls them PWM8, PWM9 and PWM10; the third is the `fe700020` device, pwm14):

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
