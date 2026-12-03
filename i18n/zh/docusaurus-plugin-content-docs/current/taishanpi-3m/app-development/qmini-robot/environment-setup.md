---
title: Qmini 环境搭建
sidebar_label: 环境搭建
description: 在 TaishanPi 3M 上安装依赖，并编译 unitree_sdk2、电机 SDK、yaml-cpp、Eigen、JsonCpp 和 RoboTamerSdk4Qmini。
---

# Qmini 环境搭建

**适用于：** LCKFB Debian 12 镜像，未在 Armbian 上测试 · **来源：**[LCKFB wiki：泰山派环境搭建](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/environment-setup.html)

本页把 JLCLab TaishanPi 3M 准备成 [Qmini 机器人](index.md)的主控。所有命令都在 TaishanPi 3M 上以 `lckfb` 用户执行。

## 基础镜像 {#base-image}

基础镜像使用 **Debian 12**。镜像文件见[下载](../../downloads.md)页面，烧录方法见[安装系统](../../getting-started/install-system.md#full-image)。

## 依赖安装 {#install-dependencies}

```bash
# 基础依赖
sudo apt update && sudo apt install -y \
	cmake g++ build-essential curl zip unzip tar \
	libyaml-cpp-dev python3-pip libjsoncpp-dev \
	libeigen3-dev python3-serial python3-evdev

# Eigen的功能扩展
sudo apt update && sudo apt install -y libsuitesparse-dev \
	libopenblas-dev liblapack-dev libfftw3-dev libboost-all-dev \
	libmpfr-dev libgmp-dev libhwloc-dev
```

## 环境搭建 {#build-the-environment}

以下步骤构建相关依赖并完成环境设置：

1. `unitree_sdk2`
2. `Unitree Actuator SDK`
3. `YAML-CPP`
4. `Eigen`
5. `JsonCpp`
6. `PyGame`
7. `RoboTamerSdk4Qmini`：拉取 SDK 代码、安装 `OnnxRuntime`、安装 `UnitreeMotorSDK`、构建 `RoboTamerSdk4Qmini`

### unitree_sdk2 {#unitree_sdk2}

仓库：`https://github.com/unitreerobotics/unitree_sdk2`

git 节点：`7694ddffcadc88436343dc0e0d1abb02da74691b`

```bash
# 返回lckfb主目录
cd ~

# 拉取仓库
git clone https://github.com/unitreerobotics/unitree_sdk2

# 构建
cd unitree_sdk2 && mkdir build && cd build && \
cmake .. -DCMAKE_INSTALL_PREFIX=/opt/unitree

# 安装
sudo make install

# 设置环境
echo "export CMAKE_PREFIX_PATH=/opt/unitree:$CMAKE_PREFIX_PATH" >> ~/.bashrc
source ~/.bashrc
```

### Unitree Actuator SDK {#unitree-actuator-sdk}

仓库：`https://github.com/unitreerobotics/unitree_actuator_sdk`

```bash
# 返回lckfb主目录
cd ~

# 拉取仓库
git clone https://github.com/unitreerobotics/unitree_actuator_sdk

# 构建
cd unitree_actuator_sdk && \
  git checkout GO-M8010-6 && \
  mkdir build && cd build && cmake .. && \
  make -j4
```

构建最后输出 `[100%] Built target motorctrl`。

### YAML-CPP {#yaml-cpp}

仓库：`https://github.com/jbeder/yaml-cpp`

```bash
# 返回lckfb主目录
cd ~

# 拉取仓库
git clone https://github.com/jbeder/yaml-cpp

# 构建
cd yaml-cpp && mkdir build && cd build && \
  cmake .. && make -j4 && sudo make install
```

### Eigen {#eigen}

仓库：`https://gitlab.com/libeigen/eigen`

```bash
# 返回lckfb主目录
cd ~

# 拉取仓库
git clone https://gitlab.com/libeigen/eigen

# 构建
# 这个不建议使用多核编译，内存占用很大。
cd eigen && mkdir -p build && cd build && \
  cmake .. && make && sudo make install
```

### JsonCpp {#jsoncpp}

仓库：`https://github.com/Microsoft/vcpkg`

```bash
# 返回lckfb主目录
cd ~

# 拉取仓库
git clone https://github.com/Microsoft/vcpkg

# 构建
cd vcpkg && ./bootstrap-vcpkg.sh && \
  ./vcpkg integrate install && \
  ./vcpkg install jsoncpp
```

### PyGame {#pygame}

```bash
sudo apt install -y python3-pygame
```

### RoboTamerSdk4Qmini {#robotamersdk4qmini}

主代码使用 [RoboTamerSdk4Qmini](https://github.com/vsislab/RoboTamerSdk4Qmini) 仓库进行快速部署，后续问题在此基础上微调。

#### SDK 代码拉取 {#clone-the-sdk}

```bash
# 返回lckfb主目录
cd ~

# 拉取代码
git clone https://github.com/vsislab/RoboTamerSdk4Qmini.git
```

#### OnnxRuntime 安装 {#install-onnxruntime}

```bash
# 进入目标目录
cd ~/RoboTamerSdk4Qmini/lib/onnx

# 复制文件到目标目录
sudo cp -r libonnxruntime.so libonnxruntime.so.1.* /usr/local/lib

# 更新缓存
sudo ldconfig
```

#### UnitreeMotorSDK 安装 {#install-unitreemotorsdk}

```bash
# 进入目标目录
cd ~/RoboTamerSdk4Qmini/lib/m8010motor

# 复制文件到目标目录
sudo cp libUnitreeMotorSDK_Arm64.so /usr/local/lib/

# 更新缓存
sudo ldconfig
```

#### RoboTamerSdk4Qmini 构建 {#build-robotamersdk4qmini}

```bash
# 创建目录并进入
mkdir -p ~/RoboTamerSdk4Qmini/build && cd ~/RoboTamerSdk4Qmini/build

# 构建项目
cmake -DPLATFORM=arm64 .. && make -j2
```

```text
[100%] Linking CXX executable /home/lckfb/RoboTamerSdk4Qmini/bin/run_interface
[100%] Built target run_interface
lckfb@localhost:~/RoboTamerSdk4Qmini/build$ ls -la ~/RoboTamerSdk4Qmini/bin/
...
-rw-rw-r-- 1 lckfb lckfb     1018 Mar 26 15:13 config.yaml
-rw-rw-r-- 1 lckfb lckfb  4537107 Mar 26 15:13 general.txt
-rw-rw-r-- 1 lckfb lckfb      167 Mar 26 15:13 imu_interface.py
-rw-rw-r-- 1 lckfb lckfb     8540 Mar 26 15:13 imu_receiver.py
-rw-rw-r-- 1 lckfb lckfb     4765 Mar 26 15:13 joystick.py
-rw-rw-r-- 1 lckfb lckfb   805015 Mar 26 15:13 policy.onnx
-rw-rw-r-- 1 lckfb lckfb 12120278 Mar 26 15:13 rl.txt
-rwxrwxr-x 1 lckfb lckfb 17552152 Mar 26 15:15 run_interface
-rw-rw-r-- 1 lckfb lckfb 22737432 Mar 26 15:13 test_interface
```

构建完成后，会在 `~/RoboTamerSdk4Qmini/bin/` 目录中生成可执行文件 `run_interface`，后续页面都会用到它。

下一步：[电机 ID 设定](motor-id-change.md)。
