---
title: Qmini 硬件调试
sidebar_label: 硬件调试
description: 设置 485 适配器和 N100 IMU 的串口、设备访问权限，把 DDS 改为本地回环，完成关节调零并测试 IMU。
---

# Qmini 硬件调试

**适用于：** LCKFB 厂商镜像（Debian 12）。未在 Armbian 上公开测试。来源：[LCKFB wiki：硬件调试](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/hardware-debug.html)

本页让 `RoboTamerSdk4Qmini` 适配 JLCLab TaishanPi 3M 上的 [Qmini 机器人](index.md)硬件。

## 检查机器人接线 {#check-the-robot-wiring}

机器人的接线必须和[电机 ID](motor-id-change.md#motor-ids) 中的图完全一致，各条链路要保持一致。

打开 `RoboTamerSdk4Qmini/include/user/Motor_thread.hpp`，修改 **USB 转四路 485 适配器**对应的**四个串口 ID**。可通过 `ls /dev/serial/by-id` 查看具体 ID，并将下方代码中的 `******` 替换为真实 ID。如果有多个串口，根据命名规律识别。

```cpp
std::vector<SerialGroup> serialGroups = {
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if03-port0", { 0, 5 }},      // CH4
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if02-port0", { 1, 6 }},      // CH3
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if00-port0", { 2, 3, 4 }},   // CH1
    {"/dev/serial/by-id/usb-FTDI_USB__-__Serial_Converter_FT******-if01-port0", { 7, 8, 9 }}    // CH2
};
```

## IMU 指定 {#set-the-imu-port}

机器人原有的 IMU 有问题，已换成 `N100` 型号（见[官方物料勘误](robot-assembly.md#corrections-to-the-official-bom)），所以需要修改 `RoboTamerSdk4Qmini` 中指定的 IMU 数据输出口。

打开 `~/RoboTamerSdk4Qmini/include/user/IMU/imu_receiver.py`，修改 **N100 IMU** 对应的 **ID**，可通过 `ls /dev/serial/by-id` 查看。

把 `port` 替换为真实 ID，共两处：`parse_opt` 中 `--port` 参数的默认值，以及 `read_imu_data` 的 `port` 默认值。LCKFB 板子上的值为 `/dev/serial/by-id/usb-Silicon_Labs_CP2102_USB_to_UART_Bridge_Controller_0001-if00-port0`，请以自己系统中的名称为准。

## 权限管理 {#permissions}

机器人用到的 `/dev` 设备都需要给 `lckfb` 用户访问权限。这里用 `udev` 规则实现，只针对需要的设备。

1. 使用 `ls -l /dev/serial/by-id` 查看各设备对应的接口。在 LCKFB 的板子上：
   - `USB转四路485适配器`（`usb-FTDI_USB__-__Serial_Converter_...-if00-port0` 至 `-if03-port0`）对应 `ttyUSB0` 至 `ttyUSB3`。
   - `N100 IMU`（`usb-Silicon_Labs_CP2102_USB_to_UART_Bridge_Controller_0001-if00-port0`）对应 `ttyUSB4`。
2. 创建 `/etc/udev/rules.d/99-robot.rules` 文件，写入以下内容：

   :::note
   根据显示信息修改相关参数。因为 `USB转四路485适配器`与 `N100 IMU` 对应的接口都是 `ttyUSB0` 至 `ttyUSB4`，写一条规则即可。
   :::

   ```text
   KERNEL=="ttyUSB*", MODE="0666"
   ```

3. 使配置生效：

   ```bash
   sudo udevadm control --reload-rules
   sudo udevadm trigger
   ```

## 修改通讯接口 {#change-the-communication-interface}

打开 `~/RoboTamerSdk4Qmini/source/run_interface.cpp`，把 `eth0` 改为 `lo`，使用本地回环接口。

:::note
这里初始化的是 **DDS 中间件**（Unitree 用的是 CycloneDDS），网口只是告诉 DDS 在哪个网络接口上做节点发现和通信。DDS 在这里用于：

- 手柄/摇杆输入（`xRockerGamepad.InitDdsModel()`）
- 发布/订阅 `rt/lowcmd`、`rt/lowstate` 话题（供监控或其他节点使用）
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

## 关节调零 {#zero-the-joints}

1. 断开 Qmini 电源，关节电机绿色指示灯全部熄灭。**使用 USB 线单独给主控（TaishanPi 3M）供电**（见[供电](../../getting-started/power-supply.md)）。
2. 通过 SSH 登录 TaishanPi 3M，修改 `~/RoboTamerSdk4Qmini/include/user/Motor_thread.hpp`：

   ```cpp
   std::array<float, 10> Startq = { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 };
   ```

3. 保存并重新编译：

   ```bash
   # 进入构建目录
   cd ~/RoboTamerSdk4Qmini/build

   # 构建项目
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

4. 编译完成后，打开 `PS4` 手柄，连接蓝牙。
5. 按 `Qmini` 手册中的零位标定姿势摆放机器人：双腿外翻并向后扬起，每个关节都到达限位。以后**只要 Qmini 断电，都必须先摆成这个姿势再上电**。

   ![Qmini 零位标定姿势，正面、背面和侧面](/img/taishanpi-3m/projects/qmini-zero-pose.webp)

6. 关节上电（**机器人保持零位标定姿势不要动**）。
7. 执行以下操作（**机器人保持零位标定姿势不要动**）：
   - 用 `cd ~/RoboTamerSdk4Qmini/bin` 切换目录。
   - 运行 `sudo ip link set lo multicast on` 开启 **MULTICAST**，这是 DDS 进程互相发现的握手机制。
   - 创建日志目录：`mkdir -p /home/lckfb/robot-logs`。
   - 运行 `./run_interface 2>&1 | tee /home/lckfb/robot-logs/tmp_run_interface_$(date +%Y%m%d_%H%M%S).log`。
   - 待数值趋于稳定后，复制**任意**一组 `q` 值。

   复制 `[]` 中的数值，注释掉当前的 `Startq`，把复制的 10 个数作为新的值，例如：

   :::tip
   也可以在日志目录 `/home/lckfb/robot-logs/` 中找到 `q` 的数值，选择一组复制。
   :::

   ```cpp
   //std::array<float, 10> Startq = { 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 };
   std::array<float, 10> Startq = { 0.119672, 0.212419, 0.58618, 0.493727, 0.115964, 0.562708, 0.00526843, 0.476245, 0.0409862, 0.664455 };
   ```

8. 保存并再次编译：

   ```bash
   # 进入构建目录
   cd ~/RoboTamerSdk4Qmini/build

   # 构建项目
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

9. 电机断电后重新上电（**每次开机都要使用上述固定姿势**）。用 `cd ~/RoboTamerSdk4Qmini/bin` 切换目录，再次运行 `./run_interface 2>&1 | tee /home/lckfb/robot-logs/run_interface_$(date +%Y%m%d_%H%M%S).log`。新打印的数值都接近零，表示零位标定完成，例如：

   ```text
   q: -0.00480433  0.00978649  0.00518107  0.00503349  0.00371964  0.00483339 -0.00739716 -0.00747706  0.00818987   0.0111182
   ```

   ![标定后 run_interface 输出的 q 值接近零](/img/taishanpi-3m/projects/qmini-zeroed-q-output.webp)

10. 调零完成。以后每次开机都要使用上图的零位标定姿势。

## 测试 {#test}

1. 打开 `~/RoboTamerSdk4Qmini/source/user/custom.cpp`，在 `G1::Control()` 中 `q` 输出的旁边打开 `rpy` 输出：

   ```cpp
   cout << "rpy: " << rlController->base_rpy.transpose() << endl;
   ```

2. 重新编译：

   ```bash
   # 进入构建目录
   cd ~/RoboTamerSdk4Qmini/build

   # 构建项目
   cmake -DPLATFORM=arm64 .. && make -j2
   ```

3. 把机器人摆成**零位标定姿势**并上电，运行 `cd ~/RoboTamerSdk4Qmini/bin && sudo ./run_interface`，然后随意晃动机身。`imu` 的 `rpy` 数值随机身晃动发生相应变化，即测试通过。

下一步：[程序自启动](auto-start.md)。
