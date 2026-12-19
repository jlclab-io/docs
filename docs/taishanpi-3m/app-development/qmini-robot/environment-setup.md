---
title: Qmini environment setup
sidebar_label: Environment setup
description: Install the dependencies and build unitree_sdk2, the actuator SDK, yaml-cpp, Eigen, JsonCpp and RoboTamerSdk4Qmini on the TaishanPi 3M.
---

# Qmini environment setup

**Applies to:** vendor Debian 12 image, not tested on Armbian · **Source:** [LCKFB wiki: Environment setup](https://wiki.lckfb.com/zh-hans/tspi-3-rk3576/projects/unitree-qmini-robot/environment-setup.html)

This page prepares the JLCLab TaishanPi 3M as the controller of the
[Qmini robot](index.md). All commands run on the TaishanPi 3M as the user
`lckfb`.

## Base image

The base image is **Debian 12**. The image files are listed on the
[Downloads](../../downloads.md) page; write the image as described in
[Installing a system](../../getting-started/install-system.md#full-image).

## Install dependencies

```bash
# Base dependencies
sudo apt update && sudo apt install -y \
	cmake g++ build-essential curl zip unzip tar \
	libyaml-cpp-dev python3-pip libjsoncpp-dev \
	libeigen3-dev python3-serial python3-evdev

# Eigen extensions
sudo apt update && sudo apt install -y libsuitesparse-dev \
	libopenblas-dev liblapack-dev libfftw3-dev libboost-all-dev \
	libmpfr-dev libgmp-dev libhwloc-dev
```

## Build the environment

The steps below build and set up:

1. `unitree_sdk2`
2. `Unitree Actuator SDK`
3. `YAML-CPP`
4. `Eigen`
5. `JsonCpp`
6. `PyGame`
7. `RoboTamerSdk4Qmini`: clone the SDK, install `OnnxRuntime`, install
   `UnitreeMotorSDK`, build `RoboTamerSdk4Qmini`

### unitree_sdk2

Repository: `https://github.com/unitreerobotics/unitree_sdk2`

Git commit: `7694ddffcadc88436343dc0e0d1abb02da74691b`

```bash
# Return to the lckfb home directory
cd ~

# Clone the repository
git clone https://github.com/unitreerobotics/unitree_sdk2

# Build
cd unitree_sdk2 && mkdir build && cd build && \
cmake .. -DCMAKE_INSTALL_PREFIX=/opt/unitree

# Install
sudo make install

# Set up the environment
echo "export CMAKE_PREFIX_PATH=/opt/unitree:$CMAKE_PREFIX_PATH" >> ~/.bashrc
source ~/.bashrc
```

### Unitree Actuator SDK

Repository: `https://github.com/unitreerobotics/unitree_actuator_sdk`

```bash
# Return to the lckfb home directory
cd ~

# Clone the repository
git clone https://github.com/unitreerobotics/unitree_actuator_sdk

# Build
cd unitree_actuator_sdk && \
  git checkout GO-M8010-6 && \
  mkdir build && cd build && cmake .. && \
  make -j4
```

The build ends with `[100%] Built target motorctrl`.

### YAML-CPP

Repository: `https://github.com/jbeder/yaml-cpp`

```bash
# Return to the lckfb home directory
cd ~

# Clone the repository
git clone https://github.com/jbeder/yaml-cpp

# Build
cd yaml-cpp && mkdir build && cd build && \
  cmake .. && make -j4 && sudo make install
```

### Eigen

Repository: `https://gitlab.com/libeigen/eigen`

```bash
# Return to the lckfb home directory
cd ~

# Clone the repository
git clone https://gitlab.com/libeigen/eigen

# Build
# A parallel build is not recommended here: it uses a lot of memory.
cd eigen && mkdir -p build && cd build && \
  cmake .. && make && sudo make install
```

### JsonCpp

Repository: `https://github.com/Microsoft/vcpkg`

```bash
# Return to the lckfb home directory
cd ~

# Clone the repository
git clone https://github.com/Microsoft/vcpkg

# Build
cd vcpkg && ./bootstrap-vcpkg.sh && \
  ./vcpkg integrate install && \
  ./vcpkg install jsoncpp
```

### PyGame

```bash
sudo apt install -y python3-pygame
```

### RoboTamerSdk4Qmini

The main code is [RoboTamerSdk4Qmini](https://github.com/vsislab/RoboTamerSdk4Qmini),
used as is for a quick deployment. Later fixes are made on top of it.

#### Clone the SDK

```bash
# Return to the lckfb home directory
cd ~

# Clone the code
git clone https://github.com/vsislab/RoboTamerSdk4Qmini.git
```

#### Install OnnxRuntime

```bash
# Enter the directory
cd ~/RoboTamerSdk4Qmini/lib/onnx

# Copy the files to the target directory
sudo cp -r libonnxruntime.so libonnxruntime.so.1.* /usr/local/lib

# Update the cache
sudo ldconfig
```

#### Install UnitreeMotorSDK

```bash
# Enter the directory
cd ~/RoboTamerSdk4Qmini/lib/m8010motor

# Copy the file to the target directory
sudo cp libUnitreeMotorSDK_Arm64.so /usr/local/lib/

# Update the cache
sudo ldconfig
```

#### Build RoboTamerSdk4Qmini

```bash
# Create the directory and enter it
mkdir -p ~/RoboTamerSdk4Qmini/build && cd ~/RoboTamerSdk4Qmini/build

# Build the project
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

The build creates the executable `run_interface` in
`~/RoboTamerSdk4Qmini/bin/`. The following pages use it.

Next: [Motor ID setup](motor-id-change.md).
