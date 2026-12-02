---
title: Docker 编译主机
sidebar_label: Docker 编译主机
description: 构建一个包含 TaishanPi 1M 厂商 SDK 全部依赖的 Ubuntu 18.04 Docker 镜像。
---

# Docker 编译主机 {#docker-build-host}

适用于：Linux 电脑（编译主机）。来源：LCKFB wiki [Docker编译环境搭建](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/docker-compiling-environment.html)。

编译 JLCLab TaishanPi 1M 的 SDK 时，常因各人电脑环境不同而失败。Docker 容器让每次编译都使用相同的 Ubuntu 18.04 环境。这是 LCKFB 主推的编译方法，作者也长期使用。

## 安装 Docker {#install-docker}

卸载旧版本：

```
sudo apt-get remove docker docker-engine docker.io containerd runc
```

添加 Docker 软件源，两种方式任选其一，一种不行就换另一种。

:::warning
wiki 提到国外的 Docker Hub 在国内不稳定，此时可以用阿里云镜像。
:::

### Docker 官方源 {#dockers-own-repository}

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

### 阿里云镜像 {#aliyun-mirror}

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

### 安装 Docker Engine {#install-docker-engine}

```
sudo apt-get update
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin
```

检查安装：

```
sudo docker -v
# 打印出版本号
Docker version 24.0.2, build cb74dfc
```

## 创建镜像 {#create-the-image}

新建目录，并在其中创建 Dockerfile：

```
#创建目录
root@filex-virtual-machine:/home/LCKFB_RK3566# mkdir docker_lckfb_android_sdk/ #进入目录
root@filex-virtual-machine:/home/LCKFB_RK3566# cd docker_lckfb_android_sdk/
编写Dockerfile文件
root@filex-virtual-machine:/home/LCKFB_RK3566/docker_lckfb_android_sdk# vim dockerfile
```

Dockerfile 内容：

```dockerfile
# 设置基础镜像为Ubuntu 18.04
FROM ubuntu:18.04

# 设置作者信息
MAINTAINER lckfb "service@lckfb.com"

# 设置环境变量，用于非交互式安装
ENV DEBIAN_FRONTEND=noninteractive

# 备份源列表文件
RUN cp -a /etc/apt/sources.list /etc/apt/sources.list.bak

# 将源列表中的 http://.*ubuntu.com 替换为 http://repo.huaweicloud.com
RUN sed -i 's@http://.*ubuntu.com@http://repo.huaweicloud.com@g' /etc/apt/sources.list

# 更新包列表
RUN apt update

# 安装基本的编译工具和依赖
RUN apt install -y build-essential crossbuild-essential-arm64 \
 bash-completion vim sudo locales time rsync bc python

# 安装其他依赖包，这里编译android11sdk需要的环境
RUN apt install -y repo git ssh libssl-dev liblz4-tool lib32stdc++6 \
 expect patchelf chrpath gawk texinfo diffstat binfmt-support \
 qemu-user-static live-build bison flex fakeroot cmake \
 unzip device-tree-compiler python-pip ncurses-dev python-pyelftools \
 subversion asciidoc w3m dblatex graphviz python-matplotlib cpio \
 libparse-yapp-perl default-jre patchutils swig expect-dev u-boot-tools

RUN apt install -y bear

# 再次更新包列表并安装任何未安装的依赖
RUN apt update && apt install -y -f

# 生成本地化语言支持
RUN locale-gen en_US.UTF-8
ENV LANG en_US.UTF-8

# 创建开发板用户
RUN useradd -c 'lckfb user' -m -d /home/lckfb -s /bin/bash lckfb

# sudo免密登录
RUN sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers
RUN usermod -a -G sudo lckfb

USER lckfb

# 设置docker工作目录为/home/lckfb
WORKDIR /home/lckfb

#容器使用这个内核方法
#docker run --privileged --mount type=bind,source=/home/LCKFB_RK3566/ROCKCHIP_ANDROID11.0_SDK_RELEASE/ROCKCHIP_ANDROID11.0_SDK_RELEASE,target=/home/lckfb/android11 --name="lckfb_android11_sdk" -h lckfb -it lckfb_android11_sdk_cmp
```

在 Dockerfile 所在目录构建镜像。`lckfb_android11_sdk_cmp` 是镜像名，可以修改；注意命令末尾的 `.`。这一步需要一段时间。

```
docker build -t lckfb_android11_sdk_cmp .
```

如果构建时报 `ERROR [internal] load metadata for docker.io/library/ubuntu:18.04`，见下文[镜像仓库报错](#registry-errors)。

要试用镜像，可以启动一个临时容器（`--rm` 在退出后删除容器，`-it` 提供交互式终端）：

```
docker run --rm -it lckfb_android11_sdk_cmp bash
```

查看镜像：

```
root@filex-virtual-machine:/home/EX_DISK_4T_20230726/lckfb_tspi/android11/docker# docker images
REPOSITORY TAG IMAGE ID CREATED SIZE
tsp_android11_cmp_img latest 998f0ecd6d5d About a minute ago 1.93GB
lckfb_android11_sdk_cmp latest d8e470a39b2b About a minute ago 1.93GB
```

## 创建容器 {#create-a-container}

```
docker run --privileged --mount type=bind,source=/home/wucaicheng/gw_work/EX_DISK_A,target=/home/lckfb --name="lckfb_android11_sdk" -h lckfb -it lckfb_android11_sdk_cmp
```

- `--privileged`：容器可以访问主机的所有设备。
- `--mount type=bind,source=...,target=/home/lckfb`：把主机目录（这里是 `/home/wucaicheng/gw_work/EX_DISK_A`，换成你自己的 SDK 目录）挂载到容器内的 `/home/lckfb`。
- `--name="lckfb_android11_sdk"`：容器名称，后续命令用它引用容器。
- `-h lckfb`：容器主机名。
- `-it`：交互式终端。
- `lckfb_android11_sdk_cmp`：使用的镜像。

## 管理容器 {#manage-the-container}

列出所有容器（包括运行中和已停止的）：

```
docker ps -a
CONTAINER ID IMAGE COMMAND CREATED STATUS PORTS NAMES
7258412811df lckfb_android11_sdk_cmp "/bin/bash" 29 minutes ago Exited (0) 26 minutes ago lckfb_android11_sdk
```

启动容器并连接到它的终端：

```
docker start lckfb_android11_sdk #启动容器
docker attach lckfb_android11_sdk #附加到正在运行的名为lckfb_android11_sdk的容器的终端上，以便与容器进行交互
```

退出容器：

```
lckfb@lckfb:~$ exit
```

## 镜像仓库报错 {#registry-errors}

如果 `docker build` 无法加载 `docker.io/library/ubuntu:18.04`，在 `/etc/docker/daemon.json` 中设置镜像加速：

```
sudo vi /etc/docker/daemon.json
```

```
{
"registry-mirrors": ["https://ccr.ccs.tencentyun.com/"]
}
```

重启 Docker 后重新构建（不加 `sudo` 报错时再加）：

```
sudo systemctl restart docker
```

```
docker build -t lckfb_android11_sdk_cmp .
```
