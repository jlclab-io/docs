---
title: Ethernet on the TaishanPi 4M
sidebar_label: Ethernet
description: The two Gigabit Ethernet ports of the JLCLab TaishanPi 4M on the LCKFB images.
---

# Ethernet

**Applies to:** LCKFB vendor images (Android 14, Buildroot, Debian 12,
Ubuntu). No public test result on Armbian.
**Source:** LCKFB wiki, Ethernet pages for [Android 14](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/android14/ethernet.html), [Buildroot](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/buildroot/ethernet.html), [Debian](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/debian/ethernet.html), [Ubuntu](https://wiki.lckfb.com/zh-hans/tspi-4-rk3588/quick/ubuntu/ethernet.html).

The JLCLab TaishanPi 4M has two Gigabit Ethernet ports on the top edge.
They cannot both be connected to the same IP address.

Connect a port to a LAN port of a router. The system gets an address by
DHCP. If you connect to a switch, check that something on that network
hands out addresses.

On Buildroot, Debian and Ubuntu, check the address and the connection:

```bash
ifconfig
ping www.baidu.com
```
