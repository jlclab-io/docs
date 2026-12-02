---
title: Qmini Bluetooth gamepad
sidebar_label: Bluetooth gamepad
description: Pair a PS4 or compatible Bluetooth gamepad with the TaishanPi 3M and check its button mapping for RoboTamerSdk4Qmini.
---

# Qmini Bluetooth gamepad

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Bluetooth gamepad](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/bt-controller.html)

The [Qmini robot](index.md) is controlled with a Bluetooth gamepad paired
with the JLCLab TaishanPi 3M.

:::tip
Connect the gamepad before any further debugging. `RoboTamerSdk4Qmini`
checks for a connected gamepad, and the program fails if none is connected.
:::

:::note
Without a `PS4` gamepad, a compatible Bluetooth gamepad can be used. LCKFB
tested with [this gamepad](https://item.taobao.com/item.htm?id=964517248579&skuId=6067850983971).
:::

## How it works

The gamepad control logic is already part of `RoboTamerSdk4Qmini`:

- The **pygame** library detects the Bluetooth gamepad.
- Once the gamepad is paired with Linux, pygame finds it
  (`pygame.joystick.Joystick(0)`).
- No extra Bluetooth pairing code is needed; pairing at system level is
  enough.

`Bluetooth gamepad → Linux Bluetooth driver → pygame → Python module → C++ (through the Python C API) → robot control`

## Install dependencies

```bash
sudo apt install -y python3-pygame bluetooth
```

Start the Bluetooth service:

```bash
sudo systemctl start bluetooth
sudo systemctl enable bluetooth
```

## Pair the gamepad

**Step 1**: put the PS4/5 gamepad in pairing mode:

- Hold the **Share** and **PS** buttons together for **3 seconds**.
- The light bar starts blinking fast (white or blue).

**Step 2**: pair the `Wireless Controller` device with `bluetoothctl`:

```bash
# Enter the Bluetooth command line
bluetoothctl

# Scan for nearby devices
bluetooth> scan on
# Pair with the gamepad (replace the MAC with the real address)
# Its name is: Wireless Controller
# For example: pair A0:5A:5F:5C:67:74
bluetooth> pair XX:XX:XX:XX:XX:XX

# Trust the device
# For example: trust A0:5A:5F:5C:67:74
bluetooth> trust XX:XX:XX:XX:XX:XX

# Connect the device
# For example: connect A0:5A:5F:5C:67:74
bluetooth> connect XX:XX:XX:XX:XX:XX

# A steady light on the back of the gamepad means it is connected

# Exit
bluetooth> exit
```

![bluetoothctl scan output listing the Wireless Controller device](/img/taishanpi-3m/projects/qmini-bluetoothctl-scan.webp)

After pairing once, the gamepad and the board connect automatically every
time both are switched on, as long as the pairing information is not deleted.

## Test the gamepad buttons

:::warning
This step matters with a third-party gamepad. Run the test below to check
that the buttons are mapped correctly. If they are not, change the button
mapping in the `RoboTamerSdk4Qmini` code.
:::

The buttons the SDK expects:

| Button | Function | SDK button number |
|---|---|---|
| × (Cross/A) | Stand mode | 0 |
| ○ (Circle/B) | Exit the program | 1 |
| □ (Square/X) | RL stand balance | 3 |
| △ (Triangle/Y) | RL walk | 4 |
| L1 | Sideways movement | 6 |
| R1 | Reserved | 7 |
| L2 | Reserved | 8 |
| R2 | Reserved | 9 |
| SHARE/SELECT | Sine test | 10 |
| OPTIONS/START | Fold / ready | 11 |

Test script:

```python
#!/usr/bin/env python3
"""
PS4 gamepad button mapping test tool - interactive guided version
"""
import pygame
import sys
import os
import time

os.environ["SDL_VIDEODRIVER"] = "dummy"

pygame.init()
pygame.joystick.init()

if pygame.joystick.get_count() == 0:
    print("No gamepad detected, connect the Bluetooth gamepad first")
    sys.exit(1)

js = pygame.joystick.Joystick(0)
js.init()

print("=" * 60)
print(f"Gamepad connected: {js.get_name()}")
print(f"   Buttons: {js.get_numbuttons()}")
print(f"   Axes: {js.get_numaxes()}")
print(f"   Hats: {js.get_numhats()}")
print("=" * 60)
print()

# Test items
test_items = [
    ("×", "Cross/A", "Stand mode", 0),
    ("○", "Circle/B", "Exit program", 1),
    ("□", "Square/X", "RL stand balance", 3),
    ("△", "Triangle/Y", "RL walk", 4),
    ("L1", "L1", "Sideways movement", 6),
    ("R1", "R1", "Reserved", 7),
    ("L2", "L2", "Reserved", 8),
    ("R2", "R2", "Reserved", 9),
    ("SHARE/SELECT", "SELECT", "Sine test", 10),
    ("OPTIONS/START", "START", "Fold/ready", 11),
]

results = {}

def wait_for_button():
    """Wait for a button press and return the button number"""
    pygame.event.clear()
    print("   [waiting for a button...] ", end='', flush=True)

    while True:
        for event in pygame.event.get():
            if event.type == pygame.JOYBUTTONDOWN:
                return event.button
        pygame.time.wait(50)

print("Starting the test, press each button when asked\n")
time.sleep(1)

for i, (symbol, name, function, expected) in enumerate(test_items, 1):
    print(f"\n[{i}/{len(test_items)}] Press: {symbol} ({name})")
    print(f"     Function: {function}")
    print(f"     SDK expects: button({expected})")

    actual = wait_for_button()

    if actual == expected:
        print(f"   Correct! button({actual})")
        results[name] = (expected, actual, True)
    else:
        print(f"   Mismatch! Got button({actual}), expected button({expected})")
        results[name] = (expected, actual, False)

    time.sleep(0.5)

# Stick test
print("\n" + "=" * 60)
print("Stick test")
print("=" * 60)

stick_tests = [
    ("left stick", "up", 1, -1.0),
    ("left stick", "down", 1, 1.0),
    ("right stick", "left", 2, -1.0),
    ("right stick", "right", 2, 1.0),
]

for stick_name, direction, expected_axis, expected_sign in stick_tests:
    print(f"\nPush the {stick_name} {direction}, then release...")
    print("   [waiting for stick movement...] ", end='', flush=True)

    pygame.event.clear()
    detected = False
    timeout = time.time() + 5

    while time.time() < timeout and not detected:
        for event in pygame.event.get():
            if event.type == pygame.JOYAXISMOTION:
                if abs(event.value) > 0.5:
                    actual_axis = event.axis
                    actual_value = event.value

                    if actual_axis == expected_axis and (actual_value * expected_sign > 0):
                        print(f"Correct! axis({actual_axis}) = {actual_value:+.2f}")
                    else:
                        print(f"Mismatch! Got axis({actual_axis}) = {actual_value:+.2f}, expected axis({expected_axis})")

                    detected = True
                    break
        pygame.time.wait(50)

    if not detected:
        print("Timeout, no stick movement detected")

    time.sleep(0.5)

# Summary
print("\n" + "=" * 60)
print("Test summary")
print("=" * 60)

all_correct = all(match for _, _, match in results.values())

if all_correct:
    print("All buttons mapped correctly, the gamepad is fully compatible!")
else:
    print("Button mapping mismatches found, joystick.py needs changes\n")
    print("Mismatched buttons:")
    for name, (expected, actual, match) in results.items():
        if not match:
            print(f"  - {name:15s}: expected button({expected}), got button({actual})")

    print("\nChange these lines in joystick.py:")
    for name, (expected, actual, match) in results.items():
        if not match:
            var_name = {
                "Cross/A": "butA",
                "Circle/B": "butB",
                "Square/X": "butX",
                "Triangle/Y": "butY",
                "L1": "L1",
                "R1": "R1",
                "L2": "L2",
                "R2": "R2",
                "SELECT": "SELECT",
                "START": "START",
            }.get(name, name)
            print(f"  self.{var_name} = self.joystick.get_button({expected})  →  change to  get_button({actual})")

print("\nTest finished!")
pygame.quit()
```

The script prints the actual button number for every mismatch and the
lines to change in `joystick.py`.

For the gamepad LCKFB tested, the button handling in
`~/RoboTamerSdk4Qmini/bin/joystick.py` after the change reads:

```python
            if event.type == pygame.JOYBUTTONDOWN:
                self.butA = self.joystick.get_button(1)
                self.butB = self.joystick.get_button(2)
                self.butX = self.joystick.get_button(0)
                self.butY = self.joystick.get_button(3)
                self.L1 = self.joystick.get_button(4)
                self.R1 = self.joystick.get_button(5)
                self.L2 = self.joystick.get_button(6)
                self.R2 = self.joystick.get_button(7)
                self.SELECT = self.joystick.get_button(8)
                self.START = self.joystick.get_button(9)

            if event.type == pygame.JOYBUTTONUP:
                self.butA = self.joystick.get_button(1)
                self.butB = self.joystick.get_button(2)
                self.butX = self.joystick.get_button(0)
                self.butY = self.joystick.get_button(3)
                self.L1 = self.joystick.get_button(4)
                self.R1 = self.joystick.get_button(5)
                self.L2 = self.joystick.get_button(6)
                self.R2 = self.joystick.get_button(7)
                self.SELECT = self.joystick.get_button(8)
                self.START = self.joystick.get_button(9)
```

Next: [Hardware debugging](hardware-debug.md).
