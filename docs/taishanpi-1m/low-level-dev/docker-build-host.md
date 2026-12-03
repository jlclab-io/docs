---
title: Docker build host
sidebar_label: Docker build host
description: Build an Ubuntu 18.04 Docker image with every dependency of the TaishanPi 1M vendor SDKs.
---

# Docker build host

**Applies to:** a Linux build host for the LCKFB SDKs · **Source:** [LCKFB wiki: Docker compilation environment](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/docker-compiling-environment.html)

Builds of the JLCLab TaishanPi 1M SDKs often fail because every host is set up differently. A Docker container gives every build the same Ubuntu 18.04 environment. LCKFB recommends this method and uses it themselves.

## Install Docker

Remove old versions:

```
sudo apt-get remove docker docker-engine docker.io containerd runc
```

Add a Docker package repository. Use one of the two; if one fails, use the other.

:::warning
The wiki notes that Docker Hub has been unreliable from China; the Aliyun mirror works in that case.
:::

### Docker's own repository

```
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg lsb-release
```

```
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
```

```
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee -a /etc/apt/sources.list.d/docker.list > /dev/null
```

### Aliyun mirror

```
sudo apt-get update
sudo apt-get install ca-certificates curl gnupg lsb-release
```

```
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://mirrors.aliyun.com/docker-ce/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
```

```
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://mirrors.aliyun.com/docker-ce/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

### Install Docker Engine

```
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin
```

Check the installation:

```
sudo docker -v
# prints the version number
Docker version 24.0.2, build cb74dfc
```

## Create the image

Create a directory and a Dockerfile in it:

```
# Create the directory
root@filex-virtual-machine:/home/LCKFB_RK3566# mkdir docker_lckfb_android_sdk/
# Enter it
root@filex-virtual-machine:/home/LCKFB_RK3566# cd docker_lckfb_android_sdk/
# Write the Dockerfile
root@filex-virtual-machine:/home/LCKFB_RK3566/docker_lckfb_android_sdk# vim dockerfile
```

Dockerfile content:

```dockerfile
# Base image: Ubuntu 18.04
FROM ubuntu:18.04

# Author
MAINTAINER lckfb "service@lckfb.com"

# Non-interactive package installation
ENV DEBIAN_FRONTEND=noninteractive

# Back up the package source list
RUN cp -a /etc/apt/sources.list /etc/apt/sources.list.bak

# Update the package list
RUN apt update

# Basic build tools and dependencies
RUN apt install -y build-essential crossbuild-essential-arm64 \
 bash-completion vim sudo locales time rsync bc python

# Further packages needed to build the Android 11 SDK
RUN apt install -y repo git ssh libssl-dev liblz4-tool lib32stdc++6 \
 expect patchelf chrpath gawk texinfo diffstat binfmt-support \
 qemu-user-static live-build bison flex fakeroot cmake \
 unzip device-tree-compiler python-pip ncurses-dev python-pyelftools \
 subversion asciidoc w3m dblatex graphviz python-matplotlib cpio \
 libparse-yapp-perl default-jre patchutils swig expect-dev u-boot-tools

RUN apt install -y bear

# Update again and install any missing dependencies
RUN apt update && apt install -y -f

# Generate the locale
RUN locale-gen en_US.UTF-8
ENV LANG en_US.UTF-8

# Create the board user
RUN useradd -c 'lckfb user' -m -d /home/lckfb -s /bin/bash lckfb

# sudo without password
RUN sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers
RUN usermod -a -G sudo lckfb

USER lckfb

# Working directory /home/lckfb
WORKDIR /home/lckfb

# Start a container from this image like this:
#docker run --privileged --mount type=bind,source=/home/LCKFB_RK3566/ROCKCHIP_ANDROID11.0_SDK_RELEASE/ROCKCHIP_ANDROID11.0_SDK_RELEASE,target=/home/lckfb/android11 --name="lckfb_android11_sdk" -h lckfb -it lckfb_android11_sdk_cmp
```

Build the image in the directory that holds the Dockerfile. `lckfb_android11_sdk_cmp` is the image name and can be changed; note the `.` at the end. This takes a while.

```
docker build -t lckfb_android11_sdk_cmp .
```

If the build stops with `ERROR [internal] load metadata for docker.io/library/ubuntu:18.04`, see [Registry errors](#registry-errors) below.

To try the image, start a throwaway container (`--rm` deletes it on exit, `-it` gives an interactive terminal):

```
docker run --rm -it lckfb_android11_sdk_cmp bash
```

List the images:

```
root@filex-virtual-machine:/home/EX_DISK_4T_20230726/lckfb_tspi/android11/docker# docker images
REPOSITORY TAG IMAGE ID CREATED SIZE
tsp_android11_cmp_img latest 998f0ecd6d5d About a minute ago 1.93GB
lckfb_android11_sdk_cmp latest d8e470a39b2b About a minute ago 1.93GB
```

## Create a container

```
docker run --privileged --mount type=bind,source=/home/wucaicheng/gw_work/EX_DISK_A,target=/home/lckfb --name="lckfb_android11_sdk" -h lckfb -it lckfb_android11_sdk_cmp
```

- `--privileged`: the container can access all host devices.
- `--mount type=bind,source=...,target=/home/lckfb`: mounts a host directory (here `/home/wucaicheng/gw_work/EX_DISK_A`; use your own SDK directory) at `/home/lckfb` in the container.
- `--name="lckfb_android11_sdk"`: the container name used by later commands.
- `-h lckfb`: the container host name.
- `-it`: interactive terminal.
- `lckfb_android11_sdk_cmp`: the image to use.

## Manage the container

List all containers, running and stopped:

```
docker ps -a
CONTAINER ID IMAGE COMMAND CREATED STATUS PORTS NAMES
7258412811df lckfb_android11_sdk_cmp "/bin/bash" 29 minutes ago Exited (0) 26 minutes ago lckfb_android11_sdk
```

Start the container and attach to its terminal:

```
docker start lckfb_android11_sdk   # start the container
docker attach lckfb_android11_sdk  # attach to its terminal
```

Leave the container:

```
lckfb@lckfb:~$ exit
```

## Registry errors

If `docker build` fails to load `docker.io/library/ubuntu:18.04`, set a registry mirror in `/etc/docker/daemon.json`:

```
sudo vi /etc/docker/daemon.json
```

```
{
"registry-mirrors": ["https://ccr.ccs.tencentyun.com/"]
}
```

Restart Docker and run the build again (with `sudo` if it fails without):

```
sudo systemctl restart docker
```

```
docker build -t lckfb_android11_sdk_cmp .
```
