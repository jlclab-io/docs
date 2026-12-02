---
title: Wi-Fi access point on Buildroot
sidebar_label: Buildroot Wi-Fi AP
description: Configure the AP6256 Wi-Fi module of the TaishanPi 3M as an access point in the LCKFB Buildroot SDK, with DHCP and optional NAT, started at boot.
---

# Wi-Fi access point on Buildroot

**Applies to:** LCKFB vendor SDK (Buildroot). Not applicable to Armbian (this changes the vendor SDK build). Source: [LCKFB wiki: Buildroot enable Wi-Fi AP mode (AP6256)](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/system-development-compilation/buildroot/wifi-ap-enable.html)

How to configure the `AP6256` Wi-Fi module of the JLCLab TaishanPi 3M as an access point (hotspot) in Buildroot: the hotspot starts at boot, hands out IP addresses over `DHCP`, and can optionally forward traffic with `NAT`.

:::info Environment
- **Board:** TaishanPi 3M (RK3576)
- **Wi-Fi module:** AP6256 (Broadcom BCM43456, SDIO)
- **System:** Buildroot
- **Prerequisites:** the SDK already contains hostapd, dnsmasq, iw and the bcmdhd driver, and the kernel supports NAT
:::

## How it works {#how-it-works}

The AP6256 is based on the Broadcom BCM43456, is connected over SDIO and uses the `bcmdhd` driver on Linux. Unlike Realtek modules, the AMPAK-packaged Broadcom module has no ready `p2p0` interface. A virtual interface for the AP is created on the physical interface with `iw`:

```bash
iw phy0 interface add wlan1 type managed
```

`hostapd` switches this `managed` virtual interface to AP mode when it starts. The boot sequence is:

```text
boot → S36wifibt-init (loads bcmdhd.ko, wlan0 appears)
     → S45wifi-ap (create wlan1 → set IP → hostapd → dnsmasq → NAT)
     → hotspot ready
```

Three user-space components are involved:

| Component | Role |
|---|---|
| hostapd | Runs the hotspot (broadcasts the SSID, handles association and authentication) |
| dnsmasq | Hands out IP addresses (DHCP) and answers DNS for connected devices |
| iptables | NAT forwarding so that connected devices reach the internet through eth0 (optional) |

The SDK already has hostapd, dnsmasq, iw and the bcmdhd driver (built with the AP options), and the kernel supports NAT. The work is: switch the Wi-Fi module to AP6256, add the configuration files and the start scripts, and fix a small problem in the overlay install script.

## Files to change {#files-to-change}

| File | Action | Purpose |
|---|---|---|
| `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig` | change | Set the Wi-Fi module to AP6256 |
| `buildroot/configs/rockchip/wifibt/wireless.config` | change (optional) | Add iptables (for NAT) |
| `device/rockchip/common/scripts/post-overlay.sh` | change | Fix the overlay install script (required) |
| `device/rockchip/common/overlays/rootfs/wifi-ap/etc/init.d/S45wifi-ap` | new | Start at boot |
| `device/rockchip/common/overlays/rootfs/wifi-ap/usr/bin/wifi-ap` | new | AP start and stop script |
| `device/rockchip/common/overlays/rootfs/wifi-ap/etc/hostapd.conf` | new | hostapd configuration |
| `device/rockchip/common/overlays/rootfs/wifi-ap/etc/dnsmasq.ap.conf` | new | DHCP configuration |

:::warning
The change to `post-overlay.sh` is **required**. Without it, the overlay files do not end up in the built rootfs even when they are all correct. The reason is in [Appendix A](#appendix-a-the-overlay-install-script-problem).
:::

## Steps {#steps}

All paths are relative to the SDK root.

### Set the Wi-Fi module to AP6256 {#set-the-wi-fi-module-to-ap6256}

Open `device/rockchip/.chips/rk3576/tspi_3m_rk3576_buildroot_defconfig`, find the Wi-Fi/BT module section and replace it with:

```text
############################################################
# WiFi/BT Module (AP6256, SDIO)
############################################################
RK_WIFIBT_CHIP="AP6256"
RK_WIFIBT_ON_BOARD=y
```

The SDK selects the on-board module through `RK_WIFIBT_CHIP` and `RK_WIFIBT_ON_BOARD`. When the build scripts see `"AP6"`, they build the bcmdhd SDIO driver and add the AP6256 firmware (`fw_bcm43456c5_ag.bin`, `nvram_ap6256.txt`) to the rootfs. The device tree already contains the SDIO Wi-Fi node and needs no change.

### Add iptables (optional) {#add-iptables-optional}

For devices on the hotspot to reach the internet through the board's `eth0` port, open `buildroot/configs/rockchip/wifibt/wireless.config` and add a line at the end:

```text
BR2_PACKAGE_IPTABLES=y
```

:::tip
For a LAN-only hotspot (devices only talk to each other), skip this step.
:::

### Fix the overlay install script {#fix-the-overlay-install-script}

Open `device/rockchip/common/scripts/post-overlay.sh` and find these two lines near the top:

```bash
RK_RSYNC="rsync -av --chmod=u=rwX,go=rX --copy-unsafe-links --exclude .empty --exclude .git"
RK_OVERLAY_ALLOWED="$@"
```

Replace the second line with:

```bash
RK_RSYNC="rsync -av --chmod=u=rwX,go=rX --copy-unsafe-links --exclude .empty --exclude .git"

RK_OVERLAY_ALLOWED=""
for arg in "$@"; do
	for d in "$RK_COMMON_DIR" "$RK_CHIP_DIR"; do
		[ -d "$d/overlays/rootfs/$arg" ] && \
			RK_OVERLAY_ALLOWED="$RK_OVERLAY_ALLOWED $arg"
	done
done
```

### Create the overlay files {#create-the-overlay-files}

Create the directories:

```bash
mkdir -p device/rockchip/common/overlays/rootfs/wifi-ap/etc/init.d
mkdir -p device/rockchip/common/overlays/rootfs/wifi-ap/usr/bin
```

Then create the four files below. After that, make the two scripts executable:

```bash
chmod +x device/rockchip/common/overlays/rootfs/wifi-ap/etc/init.d/S45wifi-ap
chmod +x device/rockchip/common/overlays/rootfs/wifi-ap/usr/bin/wifi-ap
```

#### etc/init.d/S45wifi-ap {#etcinitds45wifi-ap}

The boot service; it runs `wifi-ap start` after the driver is loaded:

```bash
#!/bin/sh
### BEGIN INIT INFO
# Provides:          wifi-ap
# Required-Start:    wifibt-init
# Required-Stop:
# Default-Start:     S
# Default-Stop:
# Description:       Start WiFi AP mode (AP6256)
### END INIT INFO

WIFI_AP_AUTOSTART="${WIFI_AP_AUTOSTART:-yes}"
WIFI_AP_SSID="${WIFI_AP_SSID:-TaishanPi-3M}"
WIFI_AP_PASSWORD="${WIFI_AP_PASSWORD:-12345678}"

case "$1" in
    start)
        if [ "$WIFI_AP_AUTOSTART" = "yes" ]; then
            echo "Starting WiFi AP (autostart)..."
            /usr/bin/wifi-ap start "$WIFI_AP_SSID" "$WIFI_AP_PASSWORD"
        else
            echo "WiFi AP autostart disabled."
        fi
        ;;
    stop)
        /usr/bin/wifi-ap stop
        ;;
    restart)
        "$0" stop
        "$0" start
        ;;
    *)
        echo "Usage: $0 {start|stop|restart}"
        exit 1
        ;;
esac

exit 0
```

The number `S45` places it after `S36wifibt-init` (which loads the Wi-Fi driver), so the AP starts once `wlan0` is ready.

#### usr/bin/wifi-ap {#usrbinwifi-ap}

The AP start and stop script, the core of the AP function:

```bash
#!/bin/sh -e
#
# WiFi AP mode control script for AP6256
#
# Usage:
#   wifi-ap start [SSID] [PASSWORD]
#   wifi-ap stop
#   wifi-ap status
#

AP_CONF="/etc/hostapd.conf"
AP_DNSMASQ_CONF="/etc/dnsmasq.ap.conf"
AP_IFACE="wlan1"
AP_IP="192.168.88.1"
AP_NETMASK="255.255.255.0"
AP_DHCP_RANGE_START="192.168.88.100"
AP_DHCP_RANGE_END="192.168.88.200"
UPLINK_IFACE="eth0"

wait_for_wifi()
{
    # S36wifibt-init loads the Wi-Fi driver asynchronously; wait until wlan0 exists and can be brought up
    for i in $(seq 1 100); do
        ip link show wlan0 >/dev/null 2>&1 && \
            ip link set wlan0 up >/dev/null 2>&1 && return 0
        sleep 0.2
    done
    echo "ERROR: wlan0 not ready, WiFi driver not loaded?"
    return 1
}

ap_start()
{
    SSID="${1:-TaishanPi-3M}"
    PASSWORD="$2"

    wait_for_wifi || return 1

    # The SDK's S80dnsmasq reads /etc/dnsmasq.conf at boot and starts a
    # STA-mode dnsmasq that conflicts with the AP DHCP; rename that file
    if [ -f /etc/dnsmasq.conf ] && [ ! -f /etc/dnsmasq.conf.bak ]; then
        mv /etc/dnsmasq.conf /etc/dnsmasq.conf.bak
    fi

    killall dnsmasq 2>/dev/null || true

    echo "Setting up AP interface $AP_IFACE ..."
    # bcmdhd may already have created wlan1 when it loaded; use it if present, create it otherwise
    if ! ip link show "$AP_IFACE" >/dev/null 2>&1; then
        iw phy0 interface add "$AP_IFACE" type managed
    fi
    sleep 1

    ifconfig "$AP_IFACE" "$AP_IP" netmask "$AP_NETMASK"
    ip link set "$AP_IFACE" up

    generate_hostapd_conf "$SSID" "$PASSWORD"

    echo "Starting hostapd ..."
    hostapd -B "$AP_CONF"

    for i in $(seq 1 30); do
        [ -d /var/run/hostapd ] && break
        sleep 0.3
    done

    echo "Starting dnsmasq ..."
    dnsmasq --conf-file="$AP_DNSMASQ_CONF" --interface="$AP_IFACE"

    setup_nat

    echo ""
    echo "============================================"
    echo " WiFi AP started successfully!"
    echo "   SSID      : $SSID"
    [ -n "$PASSWORD" ] && echo "   Password  : $PASSWORD"
    echo "   AP IP     : $AP_IP"
    echo "   DHCP range: $AP_DHCP_RANGE_START - $AP_DHCP_RANGE_END"
    echo "   Interface : $AP_IFACE"
    echo "============================================"
}

ap_stop()
{
    echo "Stopping WiFi AP ..."

    killall hostapd 2>/dev/null || true
    killall dnsmasq 2>/dev/null || true
    sleep 1

    # Only bring the interface down, do not delete it (an interface created by bcmdhd does not come back once deleted)
    ip link set "$AP_IFACE" down 2>/dev/null || true

    iptables -t nat -D POSTROUTING -o "$UPLINK_IFACE" \
        -s "${AP_IP%.*}.0/24" -j MASQUERADE 2>/dev/null || true
    iptables -D FORWARD -i "$AP_IFACE" -o "$UPLINK_IFACE" \
        -j ACCEPT 2>/dev/null || true
    iptables -D FORWARD -i "$UPLINK_IFACE" -o "$AP_IFACE" \
        -m state --state RELATED,ESTABLISHED -j ACCEPT 2>/dev/null || true

    sysctl -w net.ipv4.ip_forward=0 >/dev/null 2>&1 || true
}

setup_nat()
{
    which iptables >/dev/null 2>&1 || {
        echo "INFO: iptables not found, skipping NAT (LAN-only mode)"
        return 0
    }

    sysctl -w net.ipv4.ip_forward=1 >/dev/null 2>&1 || true

    iptables -t nat -A POSTROUTING -o "$UPLINK_IFACE" \
        -s "${AP_IP%.*}.0/24" -j MASQUERADE 2>/dev/null || true
    iptables -A FORWARD -i "$AP_IFACE" -o "$UPLINK_IFACE" \
        -j ACCEPT 2>/dev/null || true
    iptables -A FORWARD -i "$UPLINK_IFACE" -o "$AP_IFACE" \
        -m state --state RELATED,ESTABLISHED -j ACCEPT 2>/dev/null || true
}

generate_hostapd_conf()
{
    SSID="$1"
    PASSWORD="$2"

    cat > "$AP_CONF" <<EOF
interface=$AP_IFACE
ctrl_interface=/var/run/hostapd
driver=nl80211
ssid=$SSID
channel=6
hw_mode=g
ieee80211n=1
ignore_broadcast_ssid=0
wmm_enabled=1
EOF

    if [ -n "$PASSWORD" ]; then
        if [ ${#PASSWORD} -lt 8 ]; then
            echo "WARNING: WPA password < 8 chars, AP will be OPEN"
            return 0
        fi
        cat >> "$AP_CONF" <<EOF
auth_algs=1
wpa=2
wpa_passphrase=$PASSWORD
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
EOF
    fi
}

ap_status()
{
    echo "=== WiFi AP Status ==="
    if pgrep -x hostapd >/dev/null 2>&1; then
        echo "  hostapd : RUNNING"
    else
        echo "  hostapd : STOPPED"
    fi

    if ip link show "$AP_IFACE" >/dev/null 2>&1; then
        echo "  $AP_IFACE : UP"
        ip addr show "$AP_IFACE" 2>/dev/null | grep inet || true
    else
        echo "  $AP_IFACE : NOT FOUND"
    fi

    echo "  Connected stations:"
    iw dev "$AP_IFACE" station dump 2>/dev/null || echo "    (none)"
}

case "$1" in
    start)
        ap_start "$2" "$3"
        ;;
    stop)
        ap_stop
        ;;
    restart)
        ap_stop
        sleep 1
        ap_start "$2" "$3"
        ;;
    status)
        ap_status
        ;;
    *)
        echo "Usage: $0 {start [ssid] [password] | stop | restart | status}"
        echo ""
        echo "Examples:"
        echo "  $0 start                      # open hotspot, SSID=TaishanPi-3M"
        echo "  $0 start MyAP mypassword123    # WPA2 hotspot"
        echo "  $0 stop"
        echo "  $0 status"
        exit 1
        ;;
esac

exit 0
```

#### etc/hostapd.conf {#etchostapdconf}

The `hostapd` configuration with the hotspot parameters:

```ini
interface=wlan1
ctrl_interface=/var/run/hostapd
driver=nl80211

ssid=TaishanPi-3M
channel=6
hw_mode=g
ieee80211n=1
ignore_broadcast_ssid=0
wmm_enabled=1

# WPA2; comment out the lines below for an open hotspot
auth_algs=1
wpa=2
wpa_passphrase=12345678
wpa_key_mgmt=WPA-PSK
rsn_pairwise=CCMP
```

#### etc/dnsmasq.ap.conf {#etcdnsmasqapconf}

The `dnsmasq` DHCP configuration that hands out addresses to connected devices:

```ini
user=root
interface=wlan1
listen-address=192.168.88.1
bind-interfaces

dhcp-range=192.168.88.100,192.168.88.200,255.255.255.0,12h

dhcp-option=option:router,192.168.88.1
dhcp-option=option:dns-server,192.168.88.1,8.8.8.8

no-hosts
no-resolv
```

## Build and flash {#build-and-flash}

### Build the image {#build-the-image}

Build as described in [Buildroot SDK](./buildroot-sdk.md#build-the-image).

:::warning
If another system (Ubuntu, for example) was built before, or the Buildroot package configuration changed, clean first:

```bash
rm -rf buildroot/output/
```

:::

### Check the build {#check-the-build}

Before flashing, check that the overlay files are in the rootfs:

```bash
ls buildroot/output/rockchip_rk3576/target/etc/init.d/S45wifi-ap
ls buildroot/output/rockchip_rk3576/target/usr/bin/wifi-ap
ls buildroot/output/rockchip_rk3576/target/etc/hostapd.conf
ls buildroot/output/rockchip_rk3576/target/etc/dnsmasq.ap.conf
```

All four files must be there. If not, check the [overlay install script fix](#fix-the-overlay-install-script).

### Flash the image {#flash-the-image}

Flash as described in [Full image](../getting-started/install-system.md#full-image).

## Test {#test}

### On the board {#on-the-board}

Log in over the serial console or SSH and check:

```bash
# Is the Wi-Fi driver loaded
ip link show wlan0

# Is the AP6256 firmware working
dmesg | grep -i bcmdhd

# Was the virtual AP interface created
ip link show wlan1

# Are hostapd and dnsmasq running
pgrep -a hostapd
pgrep -a dnsmasq

# AP status
wifi-ap status
```

### Connect a phone {#connect-a-phone}

1. Turn on Wi-Fi on the phone and find the hotspot `TaishanPi-3M`.
2. Connect with the password `12345678`.
3. The phone gets an address between `192.168.88.100` and `192.168.88.200`.
4. If the board's `eth0` is connected and iptables was included in the build, the phone can reach the internet.

### Manual control {#manual-control}

Control the hotspot with the `wifi-ap` command:

```bash
wifi-ap stop                          # turn the hotspot off
wifi-ap start                         # start with the default parameters
wifi-ap start MyHotspot MyPass123     # custom SSID and password
wifi-ap status                        # status and connected devices
```

## Customize {#customize}

### SSID and password {#ssid-and-password}

Edit `/etc/init.d/S45wifi-ap` on the board and change the two variables:

```bash
WIFI_AP_SSID="YourSSID"
WIFI_AP_PASSWORD="YourPassword"
```

Or pass them on the command line: `wifi-ap start <SSID> <password>`.

### IP subnet {#ip-subnet}

Change two files and keep them consistent.

The variables at the top of `/usr/bin/wifi-ap`:

```bash
AP_IP="192.168.1.1"
AP_NETMASK="255.255.255.0"
AP_DHCP_RANGE_START="192.168.1.100"
AP_DHCP_RANGE_END="192.168.1.200"
```

`/etc/dnsmasq.ap.conf`:

```ini
listen-address=192.168.1.1
dhcp-range=192.168.1.100,192.168.1.200,255.255.255.0,12h
dhcp-option=option:router,192.168.1.1
dhcp-option=option:dns-server,192.168.1.1,8.8.8.8
```

### Turn off autostart {#turn-off-autostart}

Set `WIFI_AP_AUTOSTART` in `/etc/init.d/S45wifi-ap` to `no`, then start the hotspot by hand with `wifi-ap start`.

### Back to STA mode {#back-to-sta-mode}

To connect the board to a router (STA mode), stop the hotspot first, then connect:

```bash
wifi-ap stop
wifi-connect.sh "WiFiName" "WiFiPassword"
```

:::tip
For STA mode in detail, see [Wi-Fi and Bluetooth](../getting-started/interfaces/wifi-bluetooth.md).
:::

## Common problems {#common-problems}

**No wifi-ap files in the rootfs after the build**

Check the build log:

```bash
grep -A5 "90-overlay" output/log/latest/post-rootfs.log
```

If it shows only `Running 90-overlay.sh` and no `Installing overlay`, the `post-overlay.sh` change from [Fix the overlay install script](#fix-the-overlay-install-script) did not take effect.

**No wlan0 interface**

```bash
dmesg | grep -i "bcmdhd\|wifi\|wlan"
```

Check that `/lib/modules/bcmdhd.ko`, `/lib/firmware/fw_bcm43456c5_ag.bin` and `/lib/firmware/nvram_ap6256.txt` all exist. If the firmware is missing, check that the defconfig sets the Wi-Fi module to AP6256.

**`iw phy0 interface add wlan1` fails**

```bash
iw phy                    # check that phy0 exists
ip link set wlan0 up      # make sure wlan0 is up
```

Right after the driver loads the interface may not be fully ready; wait a few seconds and try again.

**hostapd does not start**

Run it in the foreground to see the error:

```bash
hostapd -dd /etc/hostapd.conf
dmesg | tail -30
```

**The phone connects but gets no IP address**

```bash
pgrep -a dnsmasq                         # is dnsmasq running
ip addr show wlan1                       # is the address 192.168.88.1
dnsmasq --test --conf-file=/etc/dnsmasq.ap.conf   # is the configuration syntax correct
```

If two dnsmasq instances are running (the SDK's S80dnsmasq was not disabled):

```bash
killall dnsmasq
mv /etc/dnsmasq.conf /etc/dnsmasq.conf.bak
wifi-ap restart
```

**The phone has an IP address but no internet**

```bash
cat /proc/sys/net/ipv4/ip_forward        # should be 1
iptables -t nat -L POSTROUTING -n         # should contain a MASQUERADE rule
ping -c 3 8.8.8.8                         # does eth0 itself reach the internet
```

Without the iptables package in the build, NAT is not available, but traffic inside the LAN still works.

## Appendix A: the overlay install script problem {#appendix-a-the-overlay-install-script-problem}

The SDK's `post-overlay.sh` installs the directories under `device/rockchip/common/overlays/rootfs/` into the rootfs. The original script contains:

```bash
RK_OVERLAY_ALLOWED="$@"
```

This variable was meant for manual debugging, to install only selected overlays given as arguments. In the normal build, however, the build system passes the defconfig name (for example `rockchip_rk3576_defconfig`) in addition to the target directory. After `shift`, the script assigns the remaining arguments to `RK_OVERLAY_ALLOWED` unchanged, so the install step filters by `rockchip_rk3576_defconfig`. No overlay directory has that name, so every overlay (wifi-ap, irqbalance, fstrim and others) is skipped.

The fix adds only the arguments that name an existing directory under `overlays/rootfs/` to the filter list and ignores the rest.

## Appendix B: boot order {#appendix-b-boot-order}

```text
power on
 │
 ├─ S36wifibt-init    loads bcmdhd.ko, wlan0 appears
 ├─ S40network        ifup -a
 ├─ S45wifi-ap        wifi-ap start
 │    ├─ create the wlan1 virtual interface
 │    ├─ set the static IP of wlan1
 │    ├─ start hostapd (AP daemon)
 │    ├─ start dnsmasq (DHCP)
 │    └─ set up iptables NAT (if available)
 ├─ S80dnsmasq        /etc/dnsmasq.conf was renamed → exits
 │
 └─ hotspot ready, waiting for devices
```

## Appendix C: file map {#appendix-c-file-map}

| Function | Location in the SDK | Path on the board |
|---|---|---|
| Wi-Fi driver | `external/rkwifibt/drivers/bcmdhd/bcmdhd.ko` | `/lib/modules/bcmdhd.ko` |
| Wi-Fi firmware | `external/rkwifibt/firmware/broadcom/AP6256/wifi/` | `/lib/firmware/` |
| AP control script | `overlays/rootfs/wifi-ap/usr/bin/wifi-ap` | `/usr/bin/wifi-ap` |
| AP boot service | `overlays/rootfs/wifi-ap/etc/init.d/S45wifi-ap` | `/etc/init.d/S45wifi-ap` |
| hostapd configuration | `overlays/rootfs/wifi-ap/etc/hostapd.conf` | `/etc/hostapd.conf` |
| dnsmasq configuration | `overlays/rootfs/wifi-ap/etc/dnsmasq.ap.conf` | `/etc/dnsmasq.ap.conf` |
