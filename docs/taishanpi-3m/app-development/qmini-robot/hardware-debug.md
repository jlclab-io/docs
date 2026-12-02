---
title: Qmini hardware debugging
sidebar_label: Hardware debugging
description: Set the serial ports of the RS-485 adapter and the N100 IMU, grant device access, switch DDS to loopback, zero the joints and test the IMU.
---

# Qmini hardware debugging

**Applies to:** LCKFB vendor image (Debian 12). Not tested on Armbian. Source: [LCKFB wiki: Hardware debugging](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/hardware-debug.html)

This page adapts `RoboTamerSdk4Qmini` to the hardware of the
[Qmini robot](index.md) on the JLCLab TaishanPi 3M.

## Check the robot wiring

The wiring must match the diagram in [Motor IDs](motor-id-change.md#motor-ids)
exactly, chain by chain.

Open `RoboTamerSdk4Qmini/include/user/Motor_thread.hpp` and set the **four
serial port IDs** of the **USB to 4-channel RS-485 adapter**. List the IDs
with `ls /dev/serial/by-id` and replace the `******` parts below with the real
ID. If there are several serial devices, tell them apart by their names.

```cpp
std::vector<SerialGroup> serialGroups = {
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if03-port0", { 0, 5 }},      // CH4
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if02-port0", { 1, 6 }},      // CH3
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if00-port0", { 2, 3, 4 }},   // CH1
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if01-port0", { 7, 8, 9 }}    // CH2
};
```

## Set the IMU port

The original IMU of the robot has problems and was replaced with an `N100`
(see [Corrections to the official BOM](robot-assembly.md#corrections-to-the-official-bom)),
so the IMU data port in `RoboTamerSdk4Qmini` must be changed.

Open `~/RoboTamerSdk4Qmini/include/user/IMU/imu_receiver.py` and set the
**ID** of the **N100 IMU**. List it with `ls /dev/serial/by-id`.

Replace `port` with the real ID in two places: the default of the `--port`
argument in `parse_opt` and the default `port` of `read_imu_data`. On LCKFB's
board the value was
`/dev/serial/by-id/usb-Silicon_Labs_CP2102_USB_to_UART_Bridge_Controller_0001-if00-port0`.
Check the name on your own system.

## Permissions

Every `/dev` device the robot uses must be accessible to the user `lckfb`.
A `udev` rule does this for exactly the devices needed.

1. Run `ls -l /dev/serial/by-id` to see which interface each device uses. On
   LCKFB's board:
   - The `USB to 4-channel RS-485 adapter` (`usb-FTDI_USB__-__Serial_Converter_...-if00-port0`
     to `-if03-port0`) is `ttyUSB0` to `ttyUSB3`.
   - The `N100 IMU` (`usb-Silicon_Labs_CP2102_USB_to_UART_Bridge_Controller_0001-if00-port0`)
     is `ttyUSB4`.
2. Create the file `/etc/udev/rules.d/99-robot.rules` with this content:

   :::note
   Adjust the parameters to what the listing shows. Because the
   `USB to 4-channel RS-485 adapter` and the `N100 IMU` are all `ttyUSB0` to
   `ttyUSB4`, one rule is enough.
   :::

   ```text
   KERNEL=="ttyUSB*", MODE="0666"
   ```

3. Apply the rule:

   ```bash
   sudo udevadm control --reload-rules
   sudo udevadm trigger
   ```

## Change the communication interface

Open `~/RoboTamerSdk4Qmini/source/run_interface.cpp` and change `eth0` to
`lo`, so that the program uses the local loopback interface.

:::note
This initializes the **DDS middleware** (Unitree uses CycloneDDS). The network
interface only tells DDS on which interface to discover nodes and communicate.
DDS is used here for:

- gamepad input (`xRockerGamepad.InitDdsModel()`)
- publishing and subscribing the `rt/lowcmd` and `rt/lowstate` topics (for
  monitoring or other nodes)
:::

```diff
lckfb@localhost:~/RoboTamerSdk4Qmini$ git diff /home/lckfb/RoboTamerSdk4Qmini/source/run_interface.cpp
diff --git a/source/run_interface.cpp b/source/run_interface.cpp
index bf9ecdc..2966f0c 100644
--- a/source/run_interface.cpp
+++ b/source/run_interface.cpp
@@ -1,8 +1,8 @@
 #include "user/custom.hpp"

 int main(int argc, char const *argv[]) {
-    std::cout << "Usage networkInterface: " << "eth0 of Q1 robot " << std::endl;
-    std::string networkInterface = "eth0";
+    std::cout << "Usage networkInterface: " << "lo of Q1 robot " << std::endl;
+    std::string networkInterface = "lo";
     G1 g1(networkInterface, false);

     while (true) sleep(10);
```

## Zero the joints

1. Disconnect the Qmini power so that all green lights of the joint motors are
   off. **Power the main controller (the TaishanPi 3M) on its own over USB**
   (see [Power supply](../../getting-started/power-supply.md)).
2. Log in to the TaishanPi 3M over SSH and edit
   `~/RoboTamerSdk4Qmini/include/user/Motor_thread.hpp`:

   ```cpp
   std::array<float, 10> Startq = { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 };
   ```

3. Save and rebuild:

   ```bash
   # Enter the build directory
   cd ~/RoboTamerSdk4Qmini/build

   # Build the project
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

4. After the build, switch on the `PS4` gamepad and connect it over
   Bluetooth.
5. Put the robot in the zero calibration pose from the `Qmini` manual: both
   legs turned outward and raised backward, every joint at its limit. From
   now on, **whenever the Qmini has been powered off, put it in this pose
   before powering it on**.

   ![Qmini zero calibration pose, seen from the front, back and side](/img/taishanpi-3m/projects/qmini-zero-pose.webp)

6. Power on the joints (**keep the robot still in the zero calibration
   pose**).
7. Run the following (**keep the robot still in the zero calibration
   pose**):
   - Change to the directory with `cd ~/RoboTamerSdk4Qmini/bin`.
   - Run `sudo ip link set lo multicast on` to enable **MULTICAST**, the
     handshake through which the DDS processes find each other.
   - Create the log directory: `mkdir -p /home/lckfb/robot-logs`.
   - Run `./run_interface 2>&1 | tee /home/lckfb/robot-logs/tmp_run_interface_$(date +%Y%m%d_%H%M%S).log`.
   - When the values settle, copy **any** one line of `q` values.

   Copy the numbers inside the `[]`, comment out the current `Startq` and use
   the 10 copied numbers as the new values, for example:

   :::tip
   The `q` values are also in the logs in `/home/lckfb/robot-logs/`; copy one
   line from there.
   :::

   ```cpp
   //std::array<float, 10> Startq = { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 };
   std::array<float, 10> Startq = { 0.119672, 0.212419, 0.58618, 0.493727, 0.115964, 0.562708, 0.00526843, 0.476245, 0.0409862, 0.664455 };
   ```

8. Save and rebuild:

   ```bash
   # Enter the build directory
   cd ~/RoboTamerSdk4Qmini/build

   # Build the project
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

9. Power the motors off and on again (**always power on in the fixed pose
   above**). Change to the directory with `cd ~/RoboTamerSdk4Qmini/bin` and
   run `./run_interface 2>&1 | tee /home/lckfb/robot-logs/run_interface_$(date +%Y%m%d_%H%M%S).log`
   again. The new values are all close to zero, which means the zero
   calibration is done, for example:

   ```text
   q: -0.00480433  0.00978649  0.00518107  0.00503349  0.00371964  0.00483339 -0.00739716 -0.00747706  0.00818987   0.0111182
   ```

   ![run_interface output with q values close to zero after calibration](/img/taishanpi-3m/projects/qmini-zeroed-q-output.webp)

10. Zeroing is complete. Always power on in the fixed zero calibration pose
    shown above.

## Test

1. Open `~/RoboTamerSdk4Qmini/source/user/custom.cpp` and enable the `rpy`
   output in `G1::Control()`, next to the `q` output:

   ```cpp
   cout << "rpy: " << rlController->base_rpy.transpose() << endl;
   ```

2. Rebuild:

   ```bash
   # Enter the build directory
   cd ~/RoboTamerSdk4Qmini/build

   # Build the project
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

3. Put the robot in the **zero calibration pose** and power it on. Run
   `cd ~/RoboTamerSdk4Qmini/bin && sudo ./run_interface` and move the body
   around. If the `imu` `rpy` values follow the movement of the body, the
   test is passed.

Next: [Auto start](auto-start.md).
