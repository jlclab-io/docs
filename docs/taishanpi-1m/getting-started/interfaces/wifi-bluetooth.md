---
title: Wi-Fi and Bluetooth on the TaishanPi 1M
sidebar_label: Wi-Fi and Bluetooth
description: Use the AP6212 Wi-Fi and Bluetooth module of the JLCLab TaishanPi 1M on the LCKFB Buildroot and Android images.
---

# Wi-Fi and Bluetooth {#wi-fi-and-bluetooth}

**Applies to:** LCKFB Buildroot and Android images, not tested on Armbian · **Source:** [LCKFB wiki: Buildroot system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html), [LCKFB wiki: Android system user manual](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

The JLCLab TaishanPi 1M carries a Wi-Fi and Bluetooth combo module, by default an [AP6212](https://item.szlcsc.com/2941698.html):

- 802.11b/g/n, single band.
- Bluetooth 4.1 with BLE.
- Bluetooth and WLAN can run at the same time on one antenna.
- WLAN host interface: SDIO 2.0, up to 50 MHz.
- Bluetooth host interface: UART, up to 4 Mbps.

On the board, SDMMC1 connects to the Wi-Fi function, UART1 to Bluetooth, and I2S2 to Bluetooth audio (for example a Bluetooth headset).

Fit the antenna before using Wi-Fi or Bluetooth; without it no network is found. Align the antenna connector, then press it down gently.

## Buildroot {#buildroot}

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

If it is not, write its configuration first. For an open network use `key_mgmt=NONE`:

```
root@RK356X:/#  vi /data/cfg/wpa_supplicant.conf
ctrl_interface=/var/run/wpa_supplicant
ap_scan=1
update_config=1
network={
        ssid="your-wifi-name"
        psk="your-wifi-password"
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
root@RK356X:/# wifi_start.sh your-wifi-name your-wifi-password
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

## Android {#android}

- **Wi-Fi**: with an expansion board attached, disconnect the 4G module and the Ethernet cable so the test uses Wi-Fi only. Connect to a network in Android Settings as on a phone, then browse or run a test app. The wiki also shows the Wi-Fi hotspot working.
- **Bluetooth**: to test Bluetooth audio with an expansion board, make sure no headphones are plugged in. Pair and use devices as on any Android phone; the wiki pairs a Bluetooth speaker.
