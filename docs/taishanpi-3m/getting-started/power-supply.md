---
title: TaishanPi 3M power supply
sidebar_label: Power supply
description: How to power the JLCLab TaishanPi 3M, the official 5 V / 3 A adapter, and how to tell a power problem from a system problem.
---

# TaishanPi 3M power supply

**Applies to:** the board, any system. Source: [LCKFB wiki: 5 V 3 A power adapter](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/development-kit/pa5v3A-tc.html)

The JLCLab TaishanPi 3M takes 5 V on the USB-C port marked PWR. LCKFB
sells a 5 V / 3 A adapter for it with a fixed USB-C cable
([accessories](../accessories.md#power-and-cooling)).

## Official adapter {#official-adapter}

| | |
|---|---|
| For | TaishanPi 3M |
| Rated output | 5 V DC, 3 A |
| Maximum output power | 15 W |
| Output | USB-C plug on a fixed cable |
| Intended use | powering the board, system debugging, common peripherals |

3 A is the most the adapter can deliver, not what the board always draws.
The actual current depends on what the board and its peripherals are
doing.

## Connecting power {#connecting-power}

1. With the power off, check that nothing conductive is lying on the board
   and that all wiring is correct.
2. Plug the adapter's USB-C plug fully into the PWR port.
3. Plug the adapter into the mains socket and watch the power LED and the
   system start.
4. To power off, shut the system down first, then unplug the mains side.
   Before connecting or removing peripherals, wait until the LEDs on the
   board are fully off.

:::danger
- The board takes a 5 V input. Do not use a fixed-voltage supply with a
  different output voltage.
- Use the PWR port. Do not confuse it with the OTG+DP port.
- Do not power the board from more than one source at a time (USB-C, the
  pin header or anything else): the supplies can feed into each other and
  damage the hardware.
- Do not plug or unplug peripherals or change wiring while the board is
  powered.
- Keep the adapter ventilated; do not cover it, get it wet, or use it in a
  hot or humid place.
- If the board keeps rebooting, peripherals misbehave or the adapter gets
  noticeably hot, remove power at once and check the load, ports and
  connections.
:::

## Power budget {#power-budget}

A 5 V / 3 A supply delivers up to 15 W. USB storage, cameras, a 4G
module, Wi-Fi and Bluetooth raise the total power and the peak current.
If the adapter or its cable cannot follow the load, the input voltage on
the board drops, and the system resets or peripherals misbehave.

A "5 V / 3 A" label on an adapter does not guarantee that it keeps
delivering that current to the board. The adapter's quality, its
over-current protection, the contact in the USB-C plug and the cable
resistance all affect the voltage that reaches the board.

## Signs of a power problem {#signs-of-a-power-problem}

| Symptom | Possible power cause | What to do |
|---|---|---|
| The board keeps rebooting, or turns off while booting | The voltage drops as the load rises and resets the system | Disconnect peripherals that are not needed and use a 5 V / 3 A adapter made for the board |
| The system does not boot, or boots unreliably | Too little output, an unstable output or a bad contact in the plug | Reseat the USB-C plug, rule out the socket, then try another adapter |
| Wi-Fi or Bluetooth cannot be turned on | Too little power while the wireless module starts | Power the board from the official adapter and reboot |
| Wi-Fi or Bluetooth is on but finds no networks or devices | The wireless module misbehaves on too little power | Disconnect high-power peripherals and change the supply; check whether the problem goes away |
| Problems start only after connecting a peripheral | The total load is more than the supply or its path can deliver | Disconnect peripherals one at a time to find the load; power a peripheral separately where its specification allows |

## Check whether the adapter is the cause {#check-the-adapter}

1. Shut the system down and remove power.
2. Disconnect peripherals that are not needed, such as USB storage,
   cameras and the 4G module.
3. Connect the official 5 V / 3 A adapter to the PWR port.
4. Boot and try to reproduce the problem.

If the reboots or wireless problems go away with the official adapter, the
original adapter or its cable is usually the cause: too little output, too
much voltage drop, or an unstable output. If the problem stays, go on to
the system image, the peripherals, the connections and the board.

A peripheral with its own power input should be powered according to its
specification, with a common ground to the board. Do not load a single
port beyond what it is designed for.
