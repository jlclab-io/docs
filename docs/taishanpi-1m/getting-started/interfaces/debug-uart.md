---
title: Debug UART on the TaishanPi 1M
sidebar_label: Debug UART
description: Connect a USB-serial adapter to the debug UART of the JLCLab TaishanPi 1M, open a serial terminal at 1500000 baud, and log in over SSH.
---

# Debug UART

Applies to: any system for the serial console (boot loader and kernel
messages). The SSH steps were written for the LCKFB vendor Ubuntu image;
not tested on Armbian, which has its own [SSH guide](/system-usage/ssh).
From the LCKFB wiki:
[debugging tools](https://wiki.lckfb.com/zh-hans/tspi-rk3566/tool-use/debug-tools-use.html).

## Connector and cable

The JLCLab TaishanPi 1M has a debug connector marked DEBUG, a GH1.25 4-pin
socket. The wiki names its pins GND, TX, RX and VCC.

VCC on this connector is tied to the board's 5 V, so leave it unconnected.
Only TX, RX and GND go to the USB-serial adapter.

A practical cable is a GH1.25 4-pin lead with a plug on one end only; the
free wires take Dupont connectors for the adapter.

:::warning Baud rate
The console runs at **1500000 baud**, 8N1. Check that the USB-serial
adapter supports 1500000 baud or more; many do not.
:::

## Serial terminal

LCKFB describes two terminal programs.

### Electerm

[electerm](https://github.com/electerm/electerm) is an open-source
terminal for SSH and serial. Download it from its
[releases](https://github.com/electerm/electerm/releases) (on Windows, the
`win-x64-installer.exe` file) or [electerm.html5beta.com](https://electerm.html5beta.com/).

1. Create a new connection and choose the serial type.
2. Choose the COM port of the adapter.
3. Set the baud rate to 1500000. With a wrong rate the output is garbled
   or missing.
4. Connect. The board's log appears.

### MobaXterm

Download from [mobaxterm.mobatek.net](https://mobaxterm.mobatek.net/download.html).

1. Start MobaXterm as administrator.
2. Open a new session and choose Serial.
3. Choose the adapter's COM port.
4. Type 1500000 into the speed field. The drop-down list does not offer
   this value, so type it.
5. Confirm with OK. An empty window opens; press Enter to get the prompt.

## SSH

SSH needs a network connection to the board: USB networking
([RNDIS](../../app-development/usb-rndis-network.md)), Ethernet through an
expansion board, or Wi-Fi. The steps below run on the board, over the
serial console, and need Internet access.

1. Install the SSH client and server:

   ```bash
   sudo apt-get update
   sudo apt-get install openssh-client
   sudo apt-get install openssh-server
   ```

2. Check that they run:

   ```bash
   ps -e|grep ssh
   ```

   `sshd` and `ssh-agent` should be listed. Without `sshd`, the server is
   not installed or not running. If only `ssh-agent` is missing, start it
   with:

   ```bash
   eval ssh-agent
   ```

3. Optional: change the port. Open the configuration:

   ```bash
   vim /etc/ssh/sshd_config
   ```

   Remove the `#` in front of `Port` and set a port number. The default is
   22; LCKFB suggests a port above 6000 and uses 8080 in its example. The
   wiki also uncomments one more line in this file, shown only in a
   screenshot.

4. Restart the server:

   ```bash
   sudo /etc/init.d/ssh restart
   ```

5. Find the board's address:

   ```bash
   sudo ifconfig
   ```

   With USB networking the interface is `usb0`; in LCKFB's example its
   address is 192.168.137.190. `lo` (127.0.0.1) is the loopback address and
   cannot be used from outside.

6. On the PC, open an SSH session to that address and port, user `root`,
   password `lckfb` (the password does not echo).

The PC must be able to ping the board. If it cannot, check that both are
on the same network and that no firewall blocks the connection.

### SSH to a build virtual machine

The same tools connect to a Linux build VM. On the VM, install and start
the SSH server, then find its address:

```bash
apt-get update

sudo apt-get install openssh-client
sudo apt-get install openssh-server
```

```bash
/etc/init.d/ssh start
```

```bash
sudo ps -e | grep ssh
```

```bash
ifconfig
```

In electerm, add a connection with the VM's IP address, user name and
password, keep the other defaults, test and connect.
