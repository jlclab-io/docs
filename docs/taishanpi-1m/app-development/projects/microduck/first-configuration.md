---
title: MicroDuck first configuration
sidebar_label: First configuration
description: Connect to the MicroDuck setup page over USB, set up Wi-Fi, and pair a Bluetooth gamepad.
---

# MicroDuck first configuration

**Applies to:** the LCKFB MicroDuck robot image (Debian 12); not tested on Armbian · **Source:** [LCKFB wiki: First-time configuration](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/first-configuration.html)

With the image flashed and the robot assembled, the next steps are testing and tuning. A Type-C cable left plugged in holds the robot back after a few steps, so this page first sets up wireless control: Wi-Fi, and optionally a Bluetooth gamepad.

- **Why Wi-Fi:** the robot does not need the internet. Wi-Fi puts it in the same local network as your PC or phone, so you can open the control page, log in over SSH and upload motion files at its wireless IP while it moves freely.
- **Why a gamepad:** the web page suits tuning and single-step operation; for continuous walking and turning a gamepad responds more directly. Without one you can still assemble and tune the robot.

The first configuration is done from a PC browser over a Type-C cable.

## Connect the board with a USB cable

The image includes a USB network adapter, so no router or home Wi-Fi is needed. Connect the JLCLab TaishanPi 1M to the PC with a Type-C data cable; a new network connection appears on the PC, and the setup page is at the fixed address:

```
192.168.7.1
```

This is the USB network address preset in the image. After Wi-Fi is set up, the same page is also reachable at the wireless IP.

:::tip
As for flashing, the Type-C cable must carry data. With a charge-only cable the PC sees no new network.
:::

## Open the setup page and log in

1. Connect the board to the PC with the Type-C data cable.
2. Wait for the system to finish booting. The first boot takes a while; do not refresh the page too early.
3. Open a browser on the PC and enter `192.168.7.1`.
4. Log in with the default account:

| Item | Default |
|---|---|
| User name | `lckfb` |
| Password | `lckfb` |

:::warning If the page does not open
Check that the cable carries data, then that the board has finished booting. Another USB port or another cable usually solves it.
:::

## Set up Wi-Fi

After login, the connection settings page opens. Set up Wi-Fi first: afterwards any PC or phone in the same local network can control the robot without a cable, and SSH logins work over Wi-Fi.

Wi-Fi connects the robot to your local network, not to the internet. The PC or phone must be in the **same local network** (same router or same phone hotspot), otherwise the robot cannot be reached even with Wi-Fi set up.

SSH is a remote login protocol: over Wi-Fi it lets you look at logs, code and files on the board as on a local PC, without a cable.

After a successful setup the page shows the wireless IP of the robot. Note it down; SSH and web control need it.

## Same local network required

With Wi-Fi set up, the robot gets a local address, usually of the form `192.168.x.x`, valid only inside the current router. A PC or phone must be connected to the same router or the same phone hotspot to control it; otherwise neither SSH nor web control connects.

- Home router: the PC or phone uses this router's Wi-Fi (a PC may also use a network cable), and the robot uses the same router's Wi-Fi.
- Phone hotspot: the PC and the robot both connect to the hotspot.
- Company or school network: if the router has AP isolation enabled (devices cannot reach each other), turn it off or use another network.
- PC or phone in a different network from the robot: needs port forwarding or a tunnel; not covered by this project.

:::warning Do not mix up the addresses
`192.168.7.1` is the fixed address over the USB cable and works only while the cable is connected. After Wi-Fi setup, use the wireless IP of the board.
:::

## Pair a Bluetooth gamepad (optional)

If you have a Bluetooth gamepad and want to drive the robot with it, pair it on the same page. Once paired, the robot recognizes the gamepad and it does not need pairing again. The [Start the robot](./start-robot.md) page uses a PS5 gamepad.

A gamepad is optional: the robot can be controlled from the web page, and skipping this step does not affect assembly or tuning.

## Done

With network and gamepad set up, unplug the Type-C cable. Any PC or phone in the same local network can now open the control page at the wireless IP, or log in to the board over SSH.
