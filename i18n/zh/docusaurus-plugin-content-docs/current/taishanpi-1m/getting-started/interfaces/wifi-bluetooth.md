---
title: TaishanPi 1M Wi-Fi 和蓝牙
sidebar_label: Wi-Fi 和蓝牙
description: 在 LCKFB Buildroot 和 Android 镜像上使用 JLCLab TaishanPi 1M 的 AP6212 Wi-Fi 蓝牙模块。
---

# Wi-Fi 和蓝牙 {#wi-fi-and-bluetooth}

**适用于：** LCKFB Buildroot 和 Android 镜像，未在 Armbian 上测试 · **来源：** [LCKFB wiki：Buildroot系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/buildroot-system-usage.html)，[LCKFB wiki：Android系统使用文档](https://wiki.lckfb.com/zh-hans/tspi-rk3566/system-usage/android-system-usage.html)

JLCLab TaishanPi 1M 板载 Wi-Fi 蓝牙二合一模块，默认是 [AP6212](https://item.szlcsc.com/2941698.html)：

- 802.11b/g/n，单频段。
- 蓝牙 4.1，支持 BLE。
- 蓝牙和 WLAN 可同时工作，共用一根天线。
- WLAN 主机接口：SDIO 2.0，最高 50 MHz。
- 蓝牙主机接口：UART，最高 4 Mbps。

板上 SDMMC1 接模块的 Wi-Fi，UART1 接蓝牙，I2S2 接蓝牙音频（例如蓝牙耳机）。

使用 Wi-Fi 或蓝牙前先装好天线，否则搜不到任何网络。天线座先对准再按下，动作轻一点。

## Buildroot {#buildroot}

### 启动 Wi-Fi {#start-wi-fi}

查看是否有 `wlan0` 节点；没有的话检查驱动。

<details>
<summary><code>ifconfig</code> 输出</summary>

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

查看 `wpa_supplicant` 是否在运行：

```
root@RK356X:/# ps -ef
```

没有的话，先写配置文件。`ssid` 填 Wi-Fi 名称，`psk` 填密码；不加密的网络改为 `key_mgmt=NONE`：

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

启动 `wpa_supplicant`，之后 `wpa_cli` 会和它通信：

```
root@RK356X:/# wpa_supplicant -B -i wlan0 -c /data/cfg/wpa_supplicant.conf
Successfully initialized wpa_supplicant
```

再次查看：

```
root@RK356X:/# ps -ef
root      2006     1  0 13:59 ?        00:00:00 wpa_supplicant -B -i wlan0 -c /d
```

### 扫描 {#scan}

需要 `wpa_supplicant` 在运行。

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

- bssid：接入点的 BSSID。
- frequency：频率，MHz。
- signal level：信号强度，dBm。-20 到 -65 正常，-65 到 -70 偏弱，-70 到 -90 差。信号差时检查距离、天线和模组的射频指标。
- flags：安全和特性标志。
- ssid：网络名称。

### 连接 {#connect}

**方法一**：按上文修改 `/data/cfg/wpa_supplicant.conf`，然后让 `wpa_supplicant` 重新读取配置并发起连接：

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconfigure
OK
```

```
root@RK356X:/# wpa_cli -i wlan0 -p /var/run/wpa_supplicant reconnect
OK
```

测试：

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

**方法二**：较新的 SDK 带有 `wifi_start.sh` 脚本，后面直接跟 Wi-Fi 名称和密码：

```
root@RK356X:/# wifi_start.sh your-wifi-name your-wifi-password
```

### 启动蓝牙 {#start-bluetooth}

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

`hciconfig -h` 列出常用命令（`up`、`down` 等）。

<details>
<summary><code>hciconfig -h</code> 输出</summary>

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

打开蓝牙设备、查看所有蓝牙设备信息、扫描：

```
root@RK356X:/# hciconfig hci0 up
```

```
root@RK356X:/# hciconfig -a
```

正常时 `hciconfig -a` 显示 `hci0` 状态为 `UP RUNNING`，带 BD 地址，厂商为 Broadcom Corporation。

```
root@RK356X:/# hcitool scan
```

扫描结果列出附近设备的地址和名称。

## Android {#android}

- **Wi-Fi**：接了扩展板时，断开 4G 模块和网线，确保测试只走 Wi-Fi。在 Android 设置中像手机一样连接网络，再用浏览器或测试软件测试。wiki 还演示了 Wi-Fi 热点。
- **蓝牙**：接了扩展板并测试蓝牙音频时，确保耳机没有插入。配对和使用与普通 Android 手机相同；wiki 以连接蓝牙音箱为例。
