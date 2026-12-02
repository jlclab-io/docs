---
title: Android on-board peripherals
sidebar_label: On-board peripherals
description: Use the LED, buttons, USB host, Wi-Fi, Bluetooth, displays, panel parameters, audio, camera, microSD card, 4G module and RTC of the TaishanPi 1M on the LCKFB Android image.
---

# Android on-board peripherals {#android-on-board-peripherals}

Applies to: the LCKFB vendor Android image. From the LCKFB wiki: [Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html).

Run the commands on the JLCLab TaishanPi 1M through `adb shell` or the serial console (see [Android image](./index.md#debug-connections)). For schematics of each block, see [Hardware](../../hardware/index.md) and the [open-source hardware project](../../hardware/open-source-hardware.md). The hardware details (connectors, power, pinouts) are the same as on the [Buildroot peripherals](../buildroot/peripherals.md) page; this page repeats what is needed and adds the Android steps.

## RGB LED {#rgb-led}

The board has one [RGB LED](https://item.szlcsc.com/347869.html) at the lower right. It starts blinking shortly after power-on to show the system is running. The three colors are `rgb-led-b` (blue), `rgb-led-g` (green) and `rgb-led-r` (red).

```
rk3566_tspi:/ # ls /sys/class/leds/
mmc2::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
  rk3566_tspi:/ # ls /sys/class/leds/rgb-led-b
  brightness  device  invert  max_brightness  power  subsystem  trigger  uevent
```

- `brightness`: LED brightness, from 0 to `max_brightness`.
- `invert`: polarity. 0 is normal, 1 inverts the LED.
- `trigger`: what drives the LED. Common values: `none` (off), `default-on` (on), `heartbeat`, `timer`.

Supported triggers; the active one is in brackets:

```
130|rk3566_tspi:/ # cat /sys/class/leds/rgb-led-b/trigger
[none] rfkill-any rfkill-none test_ac-online test_battery-charging-or-full test_battery-charging test_battery-full test_bat
tery-charging-blink-full-solid test_usb-online mmc0 mmc1 mmc2 timer heartbeat backlight default-on rfkill0 rfkill1 rfkill2
```

- `rfkill-any`, `rfkill-none`, `rfkill0` to `rfkill2`: follow RF kill state (Wi-Fi or Bluetooth on or off).
- `test_ac-online`, `test_battery-charging-or-full`, `test_battery-charging`, `test_battery-full`, `test_battery-charging-blink-full-solid`, `test_usb-online`: follow the (test) power supply state.
- `mmc0`, `mmc1`, `mmc2`: follow activity on that MMC device.
- `backlight`: follows the display backlight.

All LEDs off:

```
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "none" > /sys/class/leds/rgb-led-r/trigger
```

All LEDs on:

```
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "default-on" > /sys/class/leds/rgb-led-r/trigger
```

Heartbeat:

```
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "heartbeat" > /sys/class/leds/rgb-led-r/trigger
```

Timed blinking:

```
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-b/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-g/trigger
rk3566_tspi:/ # echo "timer" > /sys/class/leds/rgb-led-r/trigger
```

## Buttons {#buttons}

- **PWR**: power button.
- **RST**: reset. Hold REC, then press RST, to enter Loader (flashing) mode.
- **REC**: recovery. It connects to the SARADC_VIN0 input (10-bit) and is used to enter Loader mode.

## USB host {#usb-host}

The board has one USB 2.0 host port for a USB hub, mouse, keyboard, USB drive and other devices. The wiki shows a USB mouse, a USB drive and a USB camera working under Android (screenshots only).

## Wi-Fi and Bluetooth {#wi-fi-and-bluetooth}

The board carries an [AP6212](https://item.szlcsc.com/2941698.html) Wi-Fi and Bluetooth module (802.11b/g/n single band, Bluetooth 4.1 with BLE; WLAN on SDMMC1 over SDIO 2.0, Bluetooth on UART1, Bluetooth audio on I2S2).

- **Wi-Fi**: fit the antenna first. With an expansion board attached, disconnect the 4G module and the Ethernet cable so the test is not mixed up with other links. Connect to a network in Android Settings as on a phone, then browse or run a test app. The wiki also shows the Wi-Fi hotspot working.
- **Bluetooth**: fit the antenna first. To test Bluetooth audio with an expansion board, make sure no headphones are plugged in. Pair and use devices as on any Android phone; the wiki pairs a Bluetooth speaker.

## HDMI {#hdmi}

The board has a Micro HDMI port; use a Micro HDMI to HDMI adapter or a Micro HDMI cable.

- The factory image supports HDMI. If another image was written, write an image with HDMI output first.
- With HDMI connected, the board shows the logo and boots into Android.
- HDMI reads the monitor's resolution automatically, up to 4K 60 Hz, and supports hot plug. A fixed output resolution is a driver topic in the LCKFB SDK.
- HDMI carries audio; a monitor with speakers plays it.
- Android display settings set the HDMI resolution and screen scaling, for when the picture does not fill the screen or overflows it.

Check the HDMI state. `Connector: HDMI-A-1` means HDMI works; if it is missing, check the driver, the cable and the image.

<details>
<summary><code>cat /d/dri/0/summary</code> output</summary>

```
rk3566_tspi:/ # cat /d/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Esmart0-win0: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 48]
        dst: pos[0, 0] rect[1920 x 48]
        buf[0]: addr: 0x000000000168a000 pitch: 7680 offset: 0
    Esmart0-win1: ACTIVE
        win_id: 3
        format: AB24 little-endian (0x34324241) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 1
        src: pos[0, 0] rect[1920 x 96]
        dst: pos[0, 984] rect[1920 x 96]
        buf[0]: addr: 0x000000000539e000 pitch: 7680 offset: 0
    Cluster0-win0: ACTIVE
        win_id: 4
        format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x0000000004a78000 pitch: 7680 offset: 0
```

</details>

## eDP {#edp}

The eDP connector is at the top of the board (30-pin, 0.5 mm pitch, bottom-contact FPC). Connect the cable with the gold contacts facing down, then close the latch.

![eDP FPC cable inserted in the TaishanPi 1M eDP connector](/img/taishanpi-1m/other-systems/buildroot-2.webp)

:::warning
Pins 26 to 29 are the backlight supply and connect to VCC12V_DCIN, so an eDP panel needs the 12 V external power supply. For another panel, follow its maker's supply requirements, or the panel can be damaged. See [Buildroot peripherals: eDP](../buildroot/peripherals.md#edp).
:::

### 15.6 inch 1920x1080 panel {#156-inch-1920x1080-panel}

LCKFB bought this panel and brought it up; it gives no after-sales support for it.

1. Write the 15.6 inch image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `hdmi_edp1920X1080_20230912_update.img`.
2. Connect the panel and power the board from the 12 V external supply. The panel lights up.
3. Check the eDP state:

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1920x1080p66
           clk[150000] real_clk[150000] type[48] flag[a]
           H: 1920 2070 2075 2080
           V: 1080 1083 1084 1093
       Cluster0-win0: ACTIVE
           win_id: 4
           format: XB24 little-endian (0x34324258)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[58, 313] rect[1164 x 654]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x0000000001001000 pitch: 5120 offset: 0
       Cluster0-win1: ACTIVE
           win_id: 5
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 1
           src: pos[0, 0] rect[1920 x 1080]
           dst: pos[0, 0] rect[1920 x 1080]
           buf[0]: addr: 0x00000000007e9000 pitch: 7680 offset: 0
   ```

4. Set the backlight (0 to 255), or use the brightness control in Android as on a phone:

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

## MIPI DSI {#mipi-dsi}

The MIPI DSI connector is on the back of the board (31-pin, 0.3 mm pitch, bottom-contact FPC). Connect the cable with the gold contacts facing down, then close the latch.

![MIPI DSI FPC cable inserted in the TaishanPi 1M DSI connector](/img/taishanpi-1m/other-systems/buildroot-3.webp)

### 10.1 inch 800x1280 panel {#101-inch-800x1280-panel}

Panel: [LCKFB 10.1 inch 31-pin MIPI display and touch assembly](https://item.szlcsc.com/43215251.html).

1. Write the panel image: `第06章.【立创·泰山派】系统镜像\【镜像】Android\立创10.1寸31PIN MIPI屏幕总成镜像\LCKFB-TSPI-10.1inch-MIPI-TP_20241024.img`. (The wiki calls it the "8 inch" image in the same sentence; the file name says 10.1 inch.)
2. Connect the panel and power the board. If the supply is too weak the board may not boot and the screen keeps lighting up in a loop.
3. Check the DSI state:

   ```
   rk3566_tspi:/ # cat /d/dri/0/summary
   Video Port1: ACTIVE
       Connector: DSI-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[0] color_space[0]
       Display mode: 800x1280p59
           clk[66000] real_clk[66000] type[48] flag[a]
           H: 800 818 830 848
           V: 1280 1304 1308 1320
       Cluster0-win0: ACTIVE
           win_id: 4
           format: AB24 little-endian (0x34324241)[AFBC] SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[800 x 1280]
           dst: pos[0, 0] rect[800 x 1280]
           buf[0]: addr: 0x00000000003e8000 pitch: 3200 offset: 0
   ```

4. Set the backlight (0 to 255):

   ```
   rk3566_tspi:/ # echo "16" > /sys/class/backlight/backlight/brightness
   ```

## Update panel parameters from a USB drive or microSD card {#update-panel-parameters}

The board supports HDMI, eDP and MIPI displays. eDP and MIPI panels need panel parameters; without the right ones the panel stays dark or shows tearing, splitting, flicker or ripples. Normally each new panel means building the whole Android SDK, tuning the parameters in the kernel and flashing again. The LCKFB image below instead reads a parameter file from a USB drive or microSD card and restarts with the new parameters.

### Use it {#use-it}

1. Write the image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Android` -> `udisk_screen_20231030.img` ([Downloads](../../downloads.md)).
2. Put the parameter file on a USB drive or microSD card. It must be named `rk3568_11_0_1_parameters.txt`.
3. Boot the board into Android, then insert the drive. If the board finds an updated parameter file, it restarts a few seconds later with the new parameters.
4. To clear the parameters: hold REC and press RST. The system LED blinks red slowly, then green quickly while erasing; when it turns solid blue the board is in update mode. Press RST to return to normal operation.

Reference files: cloud drive `第04章.【立创·泰山派】参考资料` -> `ScreenParameter文件夹`; unpack after download.

### Parameter file {#parameter-file}

```
# wucaicheng update screen parameters versions 0.1
#【0:DSI】 1:eDP ;2:HDMI; 3:HDMI+EDP; 4:HDMI+DSI
panel-type = 0;
# panel info
unprepare-delay-ms = 20;
enable-delay-ms = 100;
disable-delay-ms = 60;
prepare-delay-ms = 20;
reset-delay-ms = 30;
init-delay-ms = 10;
width-mm = 217;
height-mm = 135;
# panel timing
clock-frequency = 71000000;
hactive = 800;
hfront-porch = 52;
hsync-len = 8;
hback-porch = 48;
vactive = 1280;
vfront-porch = 415;
vsync-len = 6;
vback-porch = 16;
hsync-active = 0;
vsync-active = 0;
de-active = 0;
pixelclk-active = 0;
# for dsi panel
dsi,flags = 2563;
dsi,format = 0;
dsi,lanes = 4;
# panel-type = 2 is valid 0:Single; 1:dual-link-odd-even-pixels; 2:ual-link-even-odd-pixels; 3:ual-link-even-odd-pixels; 4:ual-link-even-odd-pixels;
rockchip,link-type = 0;
# panel-type = 0 is valid with a value greater than zero
rockchip,lane-rate = 500;
# panel-type = 4 is valid with a value greater than zero
rockchip,division-mode = 0;
# panel-type = 4 is valid with a value greater than zero
rockchip,exchange-channel = 0;
panel-init-sequence =
      05 78 01 11
      05 14 01 29;
```

**Display type** (`panel-type`):

| Value | Display |
|---|---|
| 0 | MIPI |
| 1 | eDP |
| 2 | HDMI |
| 3 | HDMI and eDP, same picture |
| 4 | HDMI and MIPI, same picture. Both share one source, so a landscape HDMI screen with a portrait MIPI screen stretches the picture; use two screens with the same aspect ratio. |

**Delays and size:**

| Key | Example | Meaning |
|---|---|---|
| `unprepare-delay-ms` | 20 | delay at power-down, ms |
| `enable-delay-ms` | 100 | delay to enable the display, ms |
| `disable-delay-ms` | 60 | delay to disable the display, ms |
| `prepare-delay-ms` | 20 | delay until ready to receive video, ms |
| `reset-delay-ms` | 30 | reset delay, ms |
| `init-delay-ms` | 10 | delay from reset to the init sequence, ms |
| `width-mm` | 217 | physical width, mm |
| `height-mm` | 135 | physical height, mm |

**Timing:**

| Key | Example | Meaning |
|---|---|---|
| `clock-frequency` | 71000000 | pixel clock, Hz |
| `hactive` | 800 | horizontal resolution |
| `hfront-porch` | 52 | horizontal front porch |
| `hsync-len` | 8 | horizontal sync width |
| `hback-porch` | 48 | horizontal back porch |
| `vactive` | 1280 | vertical resolution |
| `vfront-porch` | 415 | vertical front porch |
| `vsync-len` | 6 | vertical sync width |
| `vback-porch` | 16 | vertical back porch |
| `hsync-active` | 0 | horizontal sync active low |
| `vsync-active` | 0 | vertical sync active low |
| `de-active` | 0 | DE active low |
| `pixelclk-active` | 0 | pixel clock active low |

**Panel interface:**

| Key | Example | Meaning |
|---|---|---|
| `dsi,flags` | 2563 | DSI flags |
| `dsi,format` | 0 | DSI video mode pixel format |
| `dsi,lanes` | 4 | number of DSI lanes |
| `rockchip,link-type` | 0 | Rockchip link type |
| `rockchip,lane-rate` | 500 | Rockchip lane rate |

**Init sequence:** `panel-init-sequence` is the MIPI panel initialization sequence, MIPI only; other panel types can leave it empty. Some panels are initialized by the panel maker, but most need this sequence.

## Audio {#audio}

A 4-pin GH1.25 connector on the front, and 2.54 mm pads on the back, carry the microphone and speaker (pin 1 MIC1P, pin 2 microphone GND, pins 3 and 4 speaker). The RK809 provides a stereo Class-D speaker amplifier, 1.3 W into 8 Ω BTL from 5 V.

Before testing the audio expansion module:

- Write the LCKFB Android image; test with an eDP or MIPI image.
- With the HDMI image, the GH1.25 audio connector may stay silent while HDMI is plugged in, because stock routing sends audio to HDMI. The wiki author changed the system to output to both; if it still fails, unplug HDMI.
- With the LCKFB multimedia expansion board, make sure no headphones are plugged in (check the headphone icon at the top right).

The wiki's Android recording and playback sections are not written yet (marked TODO). The commands on the [Buildroot peripherals](../buildroot/peripherals.md#audio-expansion-module) page are for Buildroot.

## Camera {#camera}

The MIPI CSI camera connector is on the back of the board (30-pin). The wiki tests an OV5695 module (5 MP, MIPI, 30-pin 0.5 mm FPC) that LCKFB bought and brought up; it gives no after-sales support for it.

![OV5695 camera module connected to the TaishanPi 1M CSI connector](/img/taishanpi-1m/other-systems/buildroot-4.webp)

- Photo: open the Camera app and take a picture; the gallery thumbnail at the top right opens it.
- Video: swipe right with the mouse to open the photo and video switch, then record.

## microSD card {#microsd-card}

The microSD (TF) slot is on the back of the board. Insert the card with the metal contacts facing down (toward the PCB) and press until it clicks. Android shows a storage icon. Press the card in again to eject it; the icon disappears.

Speed test from ADB. Find the card under `storage/` first; compare `ls` before and after inserting it if unsure:

```
rk3566_tspi:/ # ls storage/
366E-1622  emulated  self
rk3566_tspi:/ # ls storage/366E-1622/
Alarms   Audiobooks  Documents  LOST.DIR  Music          Pictures  Ringtones
Android  DCIM        Download   Movies    Notifications  Podcasts
```

Write test (replace `366E-1622` with your card; 10 MB/s here):

```
rk3566_tspi:/ # dd if=/dev/zero of=/storage/366E-1622/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 9.667978 s, 10 M/s
```

Drop the caches first, or the read test shows cache speed (over 800 MB/s). Read test (18 MB/s here):

```
rk3566_tspi:/ # echo 3 > /proc/sys/vm/drop_caches
rk3566_tspi:/ # dd if=/storage/366E-1622/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (100 M) copied, 5.593068 s, 18 M/s
```

## 4G module {#4g-module}

Most 4G modules use the mini PCIe form factor but connect over USB. Plug the module into a mini PCIe to USB adapter, and the adapter into a USB hub (the board has one USB port) or the LCKFB multimedia expansion board. Fit the antennas the module needs; a module with GPS needs two.

### EC20 {#ec20}

The LCKFB Android image includes the Quectel EC20 driver.

1. Connect the module, boot, and look for the signal icon. Unplug Ethernet and turn off Wi-Fi so the test uses 4G.
2. Turn on mobile data and test browsing.
3. In ADB, `ifconfig` shows the 4G link as `ppp0`. It disappears in airplane mode or with mobile data off.

<details>
<summary><code>ifconfig</code> output</summary>

```
rk3566_tspi:/ # ifconfig
dummy0    Link encap:Ethernet  HWaddr 16:65:6a:52:af:54
          inet6 addr: fe80::1465:6aff:fe52:af54/64 Scope: Link
          UP BROADCAST RUNNING NOARP  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:10 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 TX bytes:700
lo        Link encap:Local Loopback
          inet addr:127.0.0.1  Mask:255.0.0.0
          inet6 addr: ::1/128 Scope: Host
          UP LOOPBACK RUNNING  MTU:65536  Metric:1
          RX packets:2 errors:0 dropped:0 overruns:0 frame:0
          TX packets:2 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:100 TX bytes:100
ppp0      Link encap:Point-to-Point Protocol
          inet addr:10.133.172.244  P-t-P:10.64.64.64  Mask:255.255.255.255
          UP POINTOPOINT RUNNING NOARP MULTICAST  MTU:1500  Metric:1
          RX packets:980 errors:0 dropped:0 overruns:0 frame:0
          TX packets:1173 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:3
          RX bytes:650115 TX bytes:253027
```

</details>

4. Ping a host; this needs mobile data on and `ppp0` present:

<details>
<summary><code>ping www.baidu.com</code> output</summary>

```
rk3566_tspi:/ # ping www.baidu.com
PING www.a.shifen.com (120.232.145.144) 56(84) bytes of data.
64 bytes from 120.232.145.144: icmp_seq=1 ttl=53 time=20.1 ms
64 bytes from 120.232.145.144: icmp_seq=2 ttl=53 time=36.6 ms
64 bytes from 120.232.145.144: icmp_seq=3 ttl=53 time=43.3 ms
64 bytes from 120.232.145.144: icmp_seq=4 ttl=53 time=37.6 ms
64 bytes from 120.232.145.144: icmp_seq=5 ttl=53 time=25.6 ms
64 bytes from 120.232.145.144: icmp_seq=6 ttl=53 time=56.2 ms
64 bytes from 120.232.145.144: icmp_seq=7 ttl=53 time=41.8 ms
64 bytes from 120.232.145.144: icmp_seq=8 ttl=53 time=33.0 ms
64 bytes from 120.232.145.144: icmp_seq=9 ttl=53 time=24.2 ms
64 bytes from 120.232.145.144: icmp_seq=10 ttl=53 time=44.5 ms
64 bytes from 120.232.145.144: icmp_seq=11 ttl=53 time=30.9 ms
64 bytes from 120.232.145.144: icmp_seq=12 ttl=53 time=35.2 ms
64 bytes from 120.232.145.144: icmp_seq=13 ttl=53 time=35.1 ms
64 bytes from 120.232.145.144: icmp_seq=14 ttl=53 time=46.0 ms
64 bytes from 120.232.145.144: icmp_seq=15 ttl=53 time=34.4 ms
64 bytes from 120.232.145.144: icmp_seq=16 ttl=53 time=41.3 ms
^C64 bytes from 120.232.145.144: icmp_seq=17 ttl=53 time=44.2 ms
--- www.a.shifen.com ping statistics ---
17 packets transmitted, 17 received, 0% packet loss, time 28248ms
rtt min/avg/max/mdev = 20.196/37.114/56.250/8.700 ms
rk3566_tspi:/ #
```

</details>

## RTC {#rtc}

The RK809 RTC is brought out on 2.54 mm pads on the back; there is no coin cell holder. Solder a charged coin cell (about 3 V): black (negative) wire to GND, red (positive) wire to RTC. Battery used by LCKFB: [LCSC part](https://item.szlcsc.com/5782992.html).

Android has a system clock and the hardware clock. With a network connection Android syncs the time from the network; without one, it takes the time from the RTC at boot. Automatic network time and manual time are set in Android Settings.

```
rk3566_tspi:/ # date "2002-01-01 11:22:33"
Tue Jan  1 11:22:33 CST 2002
rk3566_tspi:/ # date
Tue Jan  1 11:23:39 CST 2002
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Aug 29 20:19:44 2023  0.000000 seconds
rk3566_tspi:/ # hwclock -f /dev/rtc0 -w
rk3566_tspi:/ # hwclock -f /dev/rtc0
Tue Jan  1 11:24:16 2002  0.000000 seconds
```

In order: set the Android time, read it, read the RK809 RTC, write the system time to the RTC, read the RTC again (now equal to the system time).
