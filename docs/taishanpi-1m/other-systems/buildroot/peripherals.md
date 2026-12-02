---
title: Buildroot on-board peripherals
sidebar_label: On-board peripherals
description: Use the LED, buttons, USB host, Wi-Fi, Bluetooth, displays, audio, camera, microSD card, 4G module and RTC of the TaishanPi 1M on the LCKFB Buildroot image.
---

# Buildroot on-board peripherals {#buildroot-on-board-peripherals}

Applies to: the LCKFB vendor Buildroot image. Not tested on Armbian. From the LCKFB wiki: [Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html).

Run the commands on the JLCLab TaishanPi 1M from the serial console or `adb shell` (see [Buildroot image](./index.md#debug-connections)). For schematics of each block, see [Hardware](../../hardware/index.md) and the [open-source hardware project](../../hardware/open-source-hardware.md).

## RGB LED {#rgb-led}

The board has one [RGB LED](https://item.szlcsc.com/347869.html) at the lower right. It starts blinking shortly after power-on to show the system is running.

The three colors are separate LED nodes: `rgb-led-b` (blue), `rgb-led-g` (green), `rgb-led-r` (red).

```
root@RK356X:/# ls /sys/class/leds/
mmc0::  rgb-led-b  rgb-led-g  rgb-led-r
```

```
root@RK356X:/# ls /sys/class/leds/rgb-led-b
brightness  delay_on  max_brightness  subsystem  uevent
delay_off   device    power           trigger
```

- `brightness`: LED brightness, from 0 to `max_brightness`.
- `max_brightness`: the highest brightness value.
- `trigger`: what drives the LED. Common values: `none` (off), `default-on` (on), `heartbeat` (heartbeat blink), `timer` (blink at an interval).
- `device`, `power`, `subsystem`, `uevent`: the standard sysfs device attributes.

List the supported triggers; the active one is in brackets:

```
root@RK356X:/#  cat /sys/class/leds/rgb-led-b/trigger
none rfkill-any rfkill-none kbd-scrolllock kbd-numlock kbd-capslock kbd-kanalock kbd-shiftlock kbd-altgrlock kbd-ctrllock kbd-altloc
k kbd-shiftllock kbd-shiftrlock kbd-ctrlllock kbd-ctrlrlock mmc2 mmc0 [timer] rfkill0 mmc1 rfkill1 rfkill2
```

`rfkill-any` and `rfkill-none` follow RF kill state (Wi-Fi or Bluetooth on or off), `mmc0` to `mmc2` follow activity on that MMC device, and `rfkill0` to `rfkill2` follow one RF kill device.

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

The board has three buttons:

- **PWR**: power button.
- **RST**: reset. Pressing it resets the board in hardware. Hold REC, then press RST, to enter Loader (flashing) mode.
- **REC**: recovery. It connects to the SARADC_VIN0 input (10-bit) and is used to enter Loader mode.

## USB host {#usb-host}

The board has one USB 2.0 host port for a USB hub, mouse, keyboard, USB drive and other devices.

Test with a USB mouse. The system detects it as a new input device; the wiki's example is a PixArt "USB Optical Mouse" (idVendor `093a`, idProduct `2510`) that appears as `/dev/input/event2`. The node number depends on the system and hardware: compare `ls /dev/input/` before and after plugging in.

```
root@RK356X:/# ls /dev/input/
by-path  event0  event1  event3
root@RK356X:/# ls /dev/input/
by-id  by-path  event0  event1  event2  event3
```

Read the raw events while moving the mouse. The data is binary, so it prints as garbage:

```
root@RK356X:/# cat /dev/input/event2
```

## Wi-Fi and Bluetooth {#wi-fi-and-bluetooth}

The board carries a Wi-Fi and Bluetooth combo module, by default an [AP6212](https://item.szlcsc.com/2941698.html):

- 802.11b/g/n, single band.
- Bluetooth 4.1 with BLE.
- Bluetooth and WLAN can run at the same time on one antenna.
- WLAN host interface: SDIO 2.0, up to 50 MHz.
- Bluetooth host interface: UART, up to 4 Mbps.

On the board, SDMMC1 connects to the Wi-Fi function, UART1 to Bluetooth, and I2S2 to Bluetooth audio (for example a Bluetooth headset).

Fit the antenna before using Wi-Fi; without it no network is found. Align the antenna connector, then press it down gently.

### Start Wi-Fi {#start-wi-fi}

Check for the `wlan0` interface. If it is missing, check the driver.

<details>
<summary><code>ifconfig</code> output</summary>

```
root@RK356X:/# ifconfig
eth0      Link encap:Ethernet  HWaddr 26:72:9E:FE:24:65
          UP BROADCAST MULTICAST  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:0 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 (0.0 B)  TX bytes:0 (0.0 B)
          Interrupt:37
lo        Link encap:Local Loopback
          inet addr:127.0.0.1  Mask:255.0.0.0
          inet6 addr: ::1/128 Scope:Host
          UP LOOPBACK RUNNING  MTU:65536  Metric:1
          RX packets:1072 errors:0 dropped:0 overruns:0 frame:0
          TX packets:1072 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:64768 (63.2 KiB)  TX bytes:64768 (63.2 KiB)
wlan0     Link encap:Ethernet  HWaddr 70:F7:54:CB:3E:31
          inet addr:169.254.248.50  Bcast:169.254.255.255  Mask:255.255.0.0
          inet6 addr: fe80::299e:7ced:b6d0:505f/64 Scope:Link
          UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1
          RX packets:0 errors:0 dropped:0 overruns:0 frame:0
          TX packets:88 errors:0 dropped:0 overruns:0 carrier:0
          collisions:0 txqueuelen:1000
          RX bytes:0 (0.0 B)  TX bytes:26392 (25.7 KiB)
```

</details>

Check whether `wpa_supplicant` is running:

```
root@RK356X:/# ps -ef
```

If it is not, write its configuration first. Set `ssid` to the network name and `psk` to the password; for an open network use `key_mgmt=NONE`:

```
root@RK356X:/#  vi /data/cfg/wpa_supplicant.conf
ctrl_interface=/var/run/wpa_supplicant
ap_scan=1
update_config=1
network={
        ssid="wucaicheng"
        psk="1234567890"
        key_mgmt=WPA-PSK
}
```

Start `wpa_supplicant`; `wpa_cli` talks to it:

```
root@RK356X:/# wpa_supplicant -B -i wlan0 -c /data/cfg/wpa_supplicant.conf
Successfully initialized wpa_supplicant
```

Check again:

```
root@RK356X:/# ps -ef
root      2006     1  0 13:59 ?        00:00:00 wpa_supplicant -B -i wlan0 -c /d
```

### Scan {#scan}

`wpa_supplicant` must be running.

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant scan
OK
```

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant scan_results
bssid / frequency / signal level / flags / ssid
94:14:57:0b:f0:9a       2437    -79     [WPA-EAP-CCMP][WPA2-EAP-CCMP][ESS]     Jlc-STAFF
94:14:57:13:f0:9a       2437    -78     [WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]     Jlc_Devices
94:14:57:03:f0:9a       2437    -77     [WPA-PSK-CCMP][WPA2-PSK-CCMP][ESS]     jlc_office
94:14:57:23:f0:9a       2437    -80     [ESS]   Jlc-Visitor
94:14:57:2b:f0:9a       2437    -76     [ESS]   Jlc-Mobile device
42:bf:1d:03:71:48       2412    -45     [WPA2-PSK-CCMP][ESS]    wucaicheng
root@RK356X:/#
```

- bssid: the access point's BSSID.
- frequency: in MHz.
- signal level: in dBm. -20 to -65 is normal, -65 to -70 weak, -70 to -90 poor. When poor, check the distance, the antenna and the module's RF performance.
- flags: security and capability flags.
- ssid: the network name.

### Connect {#connect}

**Method 1.** Edit `/data/cfg/wpa_supplicant.conf` as above, then make `wpa_supplicant` reread it and connect:

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconfigure
OK
```

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconnect
OK
```

Test:

```
root@RK356X:/# ping lckfb.com
PING hzphdjjz7hjf3bsdzaa4uwdihfykpgam.yundunwaf4.com (47.113.24.127) 56(84) bytes of data.
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=1 ttl=38 time=32.2 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=2 ttl=38 time=71.5 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=3 ttl=38 time=65.3 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=4 ttl=38 time=68.1 ms
64 bytes from 47.113.24.127 (47.113.24.127): icmp_seq=5 ttl=38 time=60.8 ms
^C
--- hzphdjjz7hjf3bsdzaa4uwdihfykpgam.yundunwaf4.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4006ms
rtt min/avg/max/mdev = 32.222/59.591/71.536/14.131 ms
```

**Method 2.** Newer SDKs include a `wifi_start.sh` script that takes the network name and password:

```
root@RK356X:/# wifi_start.sh wucaicheng 1234567890
connect to WiFi ssid: wucaicheng, Passwd: 1234567890
Successfully initialized wpa_supplicant
```

### Start Bluetooth {#start-bluetooth}

```
root@RK356X:/# ./usr/bin/bt_pcba_test
killall: brcm_patchram_plus1: no process killed
###AMPAK FW Auto detection patch version = [v1.1 20161117]###
Can't get device info: No such device
root@RK356X:/# cp: cannot stat '/data/cfg/device_info.txt': No such file or directory
FW folder path = /system/etc/firmware
proc_resetchip id = BCM43430A1
FW path = /system/etc/firmware/BCM43430A1.hcd
send hci_download_minidriverproc_resetDone setting line discpline
```

`hciconfig -h` lists the commands (`up`, `down` and others).

<details>
<summary><code>hciconfig -h</code> output</summary>

```
root@RK356X:/# hciconfig -h
hciconfig - HCI device configuration utility
Usage:
        hciconfig
        hciconfig [-a] hciX [command ...]
Commands:
        up                      Open and initialize HCI device
        down                    Close HCI device
        reset                   Reset HCI device
        rstat                   Reset statistic counters
        auth                    Enable Authentication
        noauth                  Disable Authentication
        encrypt                 Enable Encryption
        noencrypt               Disable Encryption
        piscan                  Enable Page and Inquiry scan
        noscan                  Disable scan
        iscan                   Enable Inquiry scan
        pscan                   Enable Page scan
        ptype      [type]       Get/Set default packet type
        lm         [mode]       Get/Set default link mode
        lp         [policy]     Get/Set default link policy
        name       [name]       Get/Set local name
        class      [class]      Get/Set class of device
        voice      [voice]      Get/Set voice setting
        iac        [iac]        Get/Set inquiry access code
        inqtpl     [level]      Get/Set inquiry transmit power level
        inqmode    [mode]       Get/Set inquiry mode
        inqdata    [data]       Get/Set inquiry data
        inqtype    [type]       Get/Set inquiry scan type
        inqparms   [win:int]    Get/Set inquiry scan window and interval
        pageparms  [win:int]    Get/Set page scan window and interval
        pageto     [to]         Get/Set page timeout
        afhmode    [mode]       Get/Set AFH mode
        sspmode    [mode]       Get/Set Simple Pairing Mode
        aclmtu     <mtu:pkt>    Set ACL MTU and number of packets
        scomtu     <mtu:pkt>    Set SCO MTU and number of packets
        delkey     <bdaddr>     Delete link key from the device
        oobdata                 Get local OOB data
        commands                Display supported commands
        features                Display device features
        version                 Display version information
        revision                Display revision information
        block      <bdaddr>     Add a device to the blacklist
        unblock    <bdaddr>     Remove a device from the blacklist
        lerandaddr <bdaddr>     Set LE Random Address
        leadv      [type]       Enable LE advertising
                        0 - Connectable undirected advertising (default)
                        3 - Non connectable undirected advertising
        noleadv                 Disable LE advertising
        lestates                Display the supported LE states
```

</details>

Bring up the adapter, show all Bluetooth devices, and scan:

```
root@RK356X:/# hciconfig hci0 up
```

```
root@RK356X:/# hciconfig -a
```

When the adapter works, `hciconfig -a` shows `hci0` with `UP RUNNING`, a BD address and the manufacturer Broadcom Corporation.

```
root@RK356X:/# hcitool scan
```

The scan lists the address and name of each nearby device.

## HDMI {#hdmi}

The board has a Micro HDMI port. With a standard HDMI cable, use a Micro HDMI to HDMI adapter, or use a Micro HDMI cable.

HDMI output needs the HDMI image: `第06章.【立创·泰山派】系统镜像\【镜像】Buildroot\hdmi_20230915_update.img`. With the image and cable in place, the board shows its output on HDMI after power-on.

Check the HDMI state. `Connector: HDMI-A-1` means HDMI works. If no HDMI connector is listed, the display was not attached: check the driver, the cable and the image.

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
Video Port0: ACTIVE
    Connector: HDMI-A-1
        bus_format[100a]: RGB888_1X24
        overlay_mode[0] output_mode[f] color_space[0]
    Display mode: 1920x1080p60
        clk[148500] real_clk[148500] type[48] flag[5]
        H: 1920 2008 2052 2200
        V: 1080 1084 1089 1125
    Smart0-win0: ACTIVE
        win_id: 0
        format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
        rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
        csc: y2r[0] r2y[0] csc mode[0]
        zpos: 0
        src: pos[0, 0] rect[1920 x 1080]
        dst: pos[0, 0] rect[1920 x 1080]
        buf[0]: addr: 0x00000000007f1000 pitch: 7680 offset: 0
```

## eDP {#edp}

The eDP connector is at the top of the board: a 30-pin, 0.5 mm pitch, bottom-contact FPC connector. The 30-pin layout is common in the industry, so other eDP panels with the same pinout can be used after tuning the panel parameters. See the [open-source hardware project](../../hardware/open-source-hardware.md) for the pin definition.

:::warning
Pins 26 to 29 are the backlight supply and connect to VCC12V_DCIN, so an eDP panel needs the external power supply. The LCKFB eDP panel accepts 7 V to 21 V backlight voltage, and the board's 5 V converter accepts 5 V to 18 V, so LCKFB uses 12 V. For another panel, follow its maker's supply requirements, or the panel can be damaged.
:::

To connect the LCKFB panel (check the pin order for other panels): open the FPC latch, insert the cable with the gold contacts facing down (the connector is bottom-contact) until it stops, then close the latch.

![eDP FPC cable inserted in the TaishanPi 1M eDP connector](/img/taishanpi-1m/other-systems/buildroot-2.webp)

### 11.6 inch 1366x768 panel {#116-inch-1366x768-panel}

LCKFB bought this panel and brought it up; it gives no after-sales support for it.

1. Write the 11.6 inch image: `第06章.【立创·泰山派】系统镜像` -> `【镜像】Buildroot` -> `edp1366X768_20230912_update.img`.
2. Connect the panel and power the board from the 12 V external supply. The panel lights up.
3. Check the eDP state:

   ```
   root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
   Video Port0: ACTIVE
       Connector: eDP-1
           bus_format[100a]: RGB888_1X24
           overlay_mode[0] output_mode[f] color_space[0]
       Display mode: 1366x768p61
           clk[72300] real_clk[72300] type[48] flag[a]
           H: 1366 1516 1521 1526
           V: 768 771 772 781
       Smart0-win0: ACTIVE
           win_id: 0
           format: XR24 little-endian (0x34325258) SDR[0] color_space[0] glb_alpha[0xff]
           rotate: xmirror: 0 ymirror: 0 rotate_90: 0 rotate_270: 0
           csc: y2r[0] r2y[0] csc mode[0]
           zpos: 0
           src: pos[0, 0] rect[1366 x 768]
           dst: pos[0, 0] rect[1366 x 768]
           buf[0]: addr: 0x0000000000811000 pitch: 5504 offset:
   ```

4. Set the backlight with a value from 0 to 255:

   ```
   root@RK356X:/# echo "16" > /sys/class/backlight/backlight/brightness
   ```

## MIPI DSI {#mipi-dsi}

The MIPI DSI connector is on the back of the board: a 31-pin, 0.3 mm pitch, bottom-contact FPC connector. The 31-pin layout is common in the industry. See the [open-source hardware project](../../hardware/open-source-hardware.md) for the pin definition.

To connect the LCKFB panel: open the FPC latch, insert the cable with the gold contacts facing down until it stops, then close the latch.

![MIPI DSI FPC cable inserted in the TaishanPi 1M DSI connector](/img/taishanpi-1m/other-systems/buildroot-3.webp)

### 10.1 inch 800x1280 panel {#101-inch-800x1280-panel}

Panel: [LCKFB 10.1 inch 31-pin MIPI display and touch assembly](https://item.szlcsc.com/43215251.html).

Check the DSI state:

```
root@RK356X:/# cat /sys/kernel/debug/dri/0/summary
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

Set the backlight (0 to 255):

```
root@RK356X:/ # echo "16" > /sys/class/backlight/backlight/brightness
```

## Audio {#audio}

A 4-pin GH1.25 connector on the front, and 2.54 mm pads on the back, carry the microphone and speaker.

- Audio is handled by the RK809, which integrates a speaker amplifier, headphone output and I2S. The speaker amplifier is a stereo Class-D type that delivers 1.3 W into an 8 Ω BTL load from 5 V, with overcurrent protection. It is meant for basic sound; for better quality use an expansion board with a separate amplifier.
- GH1.25 4-pin connector: pin 1 MIC1P (microphone positive), pin 2 microphone GND, pins 3 and 4 speaker.

### Audio expansion module {#audio-expansion-module}

Before testing:

- Write an LCKFB Buildroot, Ubuntu or Debian image (cloud drive: `第06章.【立创·泰山派】系统镜像`).
- With the HDMI image, the GH1.25 audio connector may stay silent while HDMI is plugged in: the stock audio routing sends sound to HDMI instead of the external amplifier when HDMI is connected. The wiki author changed the system to output to both; if it still fails, unplug HDMI and test again.
- With the LCKFB multimedia expansion board, make sure no headphones are plugged in (check the headphone icon at the top right of the desktop). With headphones in, audio does not go to the external output.

Record, Ctrl+C to stop:

```
root@RK356X:/# arecord -c 1 -r 44100 -f S16_LE /tmp/record.wav
Recording WAVE '/tmp/record.wav' : Signed 16 bit Little Endian, Rate 44100 Hz, Stereo
^CAborted by signal Interrupt...
```

- `-c 1`: one channel.
- `-r 44100`: 44100 samples per second (CD quality).
- `-f S16_LE`: signed 16-bit little-endian samples.
- `/tmp/record.wav`: the output file.

Play the recording through the speaker; Ctrl+C stops it:

```
root@RK356X:/# aplay /tmp/record.wav
```

## Camera {#camera}

The MIPI CSI camera connector is on the back of the board. The power circuits are on the board, and the 30-pin layout follows the definition most camera makers use, so cameras with the same pin order can be used without an expansion board. Other cameras need the right cable pin order and a matching driver.

![OV5695 camera module connected to the TaishanPi 1M CSI connector](/img/taishanpi-1m/other-systems/buildroot-4.webp)

### OV5695 {#ov5695}

LCKFB bought this module and brought it up; it gives no after-sales support for it.

- Sensor: OV5695, 5 MP.
- Interface: MIPI, 30-pin 0.5 mm FPC.

Capture video and show it on the screen. Use a single-display image (MIPI only or eDP only), not a dual-display image:

```
root@RK356X:/# gst-launch-1.0 v4l2src device=/dev/video0 ! video/x-raw,format=NV12,width=1920,height=1080,framerate=30/1 ! kmssink
Setting pipeline to PAUSED ...
Using mplane plugin for capture
Pipeline is live and does not need PREROLL ...
Pipeline is PREROLLED ...
Setting pipeline to PLAYING ...
New clock: GstSystemClock
Redistribute latency...
0:01:34.3 / 99:99:99.
```

- `v4l2src` reads video from `/dev/video0`.
- `video/x-raw` sets the raw format: `NV12` (a YUV format), 1920x1080, `framerate=30/1` (30 fps).
- `kmssink` shows the video on the DRM device.

## microSD card {#microsd-card}

The microSD (TF) slot is on the back of the board. It can hold files or a boot system; this section covers file storage. The image is normally written to eMMC; to boot from microSD, see [Install a system](../../getting-started/install-system.md).

Insert the card with the metal contacts facing down (toward the PCB), aligned with the slot, and press gently until it clicks and locks. The kernel logs a message when the card is inserted or removed.

Find the device name:

```
root@RK356X:/# dmesg | grep mmc
[ 6057.688498] mmc_host mmc1: Bus speed (slot 0) = 375000Hz (slot req 400000Hz, actual 375000HZ div = 0)
[ 6057.924089] mmc_host mmc1: Bus speed (slot 0) = 50000000Hz (slot req 50000000Hz, actual 50000000HZ div = 0)
[ 6057.924289] mmc1: new high speed SDHC card at address 59b4
[ 6057.928290] mmcblk1: mmc1:59b4 SMI   948 MiB
[ 6057.931342]  mmcblk1: p1
```

The card is `/dev/mmcblk1`. Mount it:

```
root@RK356X:/# mkdir /media/sdcard
```

```
root@RK356X:/# mount /dev/mmcblk1p1 /media/sdcard
```

For other partitions use `/dev/mmcblk1p2`, `/dev/mmcblk1p3` and so on. The card is now at `/media/sdcard`:

```
root@RK356X:/media/sdcard# mkdir www.lckfb.com
root@RK356X:/media/sdcard# ls
www.lckfb.com
root@RK356X:/media/sdcard#
```

Write test:

```
root@RK356X:/media/sdcard# dd if=/dev/zero of=/media/sdcard/testtf.txt bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.481621 s, 218 MB/s
root@RK356X:/media/sdcard# ls
testtf.txt  www.lckfb.com
```

Drop the caches, then read test:

```
root@RK356X:/media/sdcard# echo 3 > /proc/sys/vm/drop_caches
```

```
root@RK356X:/# dd if=/media/sdcard/testtf.txt  of=/dev/null bs=1M count=100
100+0 records in
100+0 records out
104857600 bytes (105 MB, 100 MiB) copied, 0.142593 s, 735 MB/s
```

Unmount:

```
root@RK356X:/# umount /media/sdcard
```

## 4G module {#4g-module}

Most 4G modules use the mini PCIe form factor but connect over USB, so a mini PCIe to USB adapter plugged into the board's USB port gives 4G access. Fit the antennas the module needs; a module with GPS needs two, and each antenna must go to its matching connector.

The board has only one USB port, so add a USB hub (or use the LCKFB multimedia expansion board) to connect the 4G adapter together with a mouse or other devices. The wiki names the Quectel EC20 as the tested module; it gives no test steps for Buildroot.

## RTC {#rtc}

The RTC built into the RK809 is brought out on 2.54 mm pads on the back of the board. There is no coin cell holder. To use the RTC, solder a coin cell with enough charge (about 3 V on a multimeter) to the pads: the black (negative) wire to GND, the red (positive) wire to RTC. Battery used by LCKFB: [LCSC part](https://item.szlcsc.com/5782992.html).

Buildroot has a system clock and a hardware clock. Set the system clock:

```
root@RK356X:/# date -s "2023-09-022 22:22:33"
Fri Sep 22 22:22:33 UTC 2023
```

Read the system clock:

```
root@RK356X:/# date
Fri Sep 22 22:23:06 UTC 2023
```

Read the RK809 RTC. It differs from the system clock:

```
root@RK356X:/#  hwclock -f /dev/rtc0
Fri Aug  4 12:43:03 2017  0.000000 seconds
```

Write the system time to the RTC and read it back:

```
root@RK356X:/# hwclock -f /dev/rtc0 -w
```

```
root@RK356X:/# hwclock -f /dev/rtc0
Fri Sep 22 22:24:51 2023  0.000000 seconds
```
