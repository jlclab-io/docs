---
title: Build openKylin 2.0
sidebar_label: openKylin SDK
description: Build the TaishanPi kernel 5.10 SDK and an openKylin 2.0 root file system, in Docker or on the host, and flash them to the TaishanPi 1M.
---

# Build openKylin 2.0

Applies to: the TaishanPi kernel 5.10 SDK from GitHub and openKylin 2.0, on a Linux PC (build host). From the LCKFB wiki: [openKylin 2.0 SDK compilation](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openkylin-sdk-compilation.html).

:::warning
LCKFB publishes a prebuilt example image on the vendor cloud drive (see [Downloads](../downloads.md)): `立创·泰山派开发板资料` -> `第06章.【立创·泰山派】系统镜像` -> `【镜像】OpenKylin`. Building openKylin requires solid system knowledge, and LCKFB does not currently provide support for build problems.
:::

This page builds openKylin 2.0 for the JLCLab TaishanPi 1M. The wiki page is version 1.0 of 2025-07-07.

- Host: Ubuntu 22.04.5 LTS Desktop.
- Two build methods, Docker or directly on the host; use either one.
- Login of the built system: user `openkylin`, password `openkylin`.

```
lipeng@lipeng:~$ cat /etc/os-release
PRETTY_NAME="Ubuntu 22.04.5 LTS"
NAME="Ubuntu"
VERSION_ID="22.04"
VERSION="22.04.5 LTS (Jammy Jellyfish)"
VERSION_CODENAME=jammy
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"
SUPPORT_URL="https://help.ubuntu.com/"
BUG_REPORT_URL="https://bugs.launchpad.net/ubuntu/"
PRIVACY_POLICY_URL="https://www.ubuntu.com/legal/terms-and-policies/privacy-policy"
UBUNTU_CODENAME=jammy
```

## Docker method

### Install Docker

Skip this if Docker already works on the host.

Remove old or partly removed versions:

```
sudo apt-get remove docker docker-engine docker.io containerd runc
```

The wiki uses the Aliyun mirror because Docker Hub has been unreliable from China:

```
sudo apt-get update && \
sudo apt-get install ca-certificates curl gnupg lsb-release
```

```
sudo mkdir -p /etc/apt/keyrings
```

```
curl -fsSL https://mirrors.aliyun.com/docker-ce/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
```

```
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://mirrors.aliyun.com/docker-ce/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
```

```
sudo apt-get update && \
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
```

```
sudo docker -v

# 打印出版本号
Docker version 28.0.2, build 0442a73
```

Set a registry mirror in `/etc/docker/daemon.json`:

```
sudo vi /etc/docker/daemon.json
```

```
{
"registry-mirrors": ["https://ccr.ccs.tencentyun.com/"]
}
```

```
sudo systemctl restart docker
```

### Write the Dockerfile

```
mkdir dockerfiles
```

```
cd dockerfiles
```

```
vim dockerfile
```

```dockerfile
# 基础镜像
FROM ubuntu:22.04
ENV DEBIAN_FRONTEND=noninteractive

# 备份源列表文件
RUN cp -a /etc/apt/sources.list /etc/apt/sources.list.bak

# 配置https://help.mirrors.cernet.edu.cn/ubuntu/
# APT镜像源（加速下载）
# 清理apt旧文件
RUN cat <<'EOF' > /etc/apt/sources.list
# 默认注释了源码镜像以提高 apt update 速度，如有需要可自行取消注释
deb http://mirrors.cernet.edu.cn/ubuntu/ jammy main restricted universe multiverse
deb-src http://mirrors.cernet.edu.cn/ubuntu/ jammy main restricted universe multiverse
deb http://mirrors.cernet.edu.cn/ubuntu/ jammy-updates main restricted universe multiverse
deb-src http://mirrors.cernet.edu.cn/ubuntu/ jammy-updates main restricted universe multiverse
deb http://mirrors.cernet.edu.cn/ubuntu/ jammy-backports main restricted universe multiverse
deb-src http://mirrors.cernet.edu.cn/ubuntu/ jammy-backports main restricted universe multiverse

# 以下安全更新软件源包含了官方源与镜像站配置，如有需要可自行修改注释切换
deb http://mirrors.cernet.edu.cn/ubuntu/ jammy-security main restricted universe multiverse
deb-src http://mirrors.cernet.edu.cn/ubuntu/ jammy-security main restricted universe multiverse

deb http://security.ubuntu.com/ubuntu/ jammy-security main restricted universe multiverse
deb-src http://security.ubuntu.com/ubuntu/ jammy-security main restricted universe multiverse
EOF

RUN apt-get autoremove -y && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/* && \
    apt-get update -o Acquire::http::No-Cache=True

RUN apt-get update && apt-get install -f -y

# 安装基本的工具和依赖
RUN apt-get update && apt install -y --fix-missing mount util-linux build-essential crossbuild-essential-arm64 \
    bash-completion vim sudo locales time rsync bc python3 python2 whiptail zfs-fuse

# 安装完整工具链
RUN apt-get update && apt-get install -y --fix-missing \
    git ssh make gcc-9 g++-9 libssl-dev liblz4-tool expect \
    patchelf chrpath gawk texinfo diffstat binfmt-support \
    qemu-user-static live-build bison flex fakeroot cmake \
    gcc-multilib g++-multilib unzip device-tree-compiler \
    ncurses-dev vim net-tools u-boot-tools dpkg-dev \
    build-essential ccache rsync python3-pip libgmp-dev \
    live-build qemu-user-static binfmt-support libmpc-dev \
    libgmp-dev build-essential dpkg-dev fakeroot binutils \
    libelf-dev bc bison flex libssl-dev liblz4-tool \
    u-boot-tools

RUN apt-get update && apt-get install -y --fix-missing git ssh make gcc libssl-dev \
    liblz4-tool expect g++ patchelf chrpath gawk texinfo chrpath \
    diffstat binfmt-support qemu-user-static live-build bison \
    flex fakeroot cmake gcc-multilib g++-multilib unzip \
    device-tree-compiler ncurses-dev pv

RUN apt-get update && \
    apt-get install -y --fix-missing \
        build-essential \
        devscripts \
        equivs

# 交叉编译工具链
RUN apt-get update && apt-get install -y --fix-missing \
    gcc-aarch64-linux-gnu \
    g++-aarch64-linux-gnu \
    libc6-dev-arm64-cross \
    libgcc-11-dev-arm64-cross

# Openkylin 额外依赖安装
RUN apt-get update && apt-get install -y --fix-missing debootstrap coreutils
# RUN apt-get install -y --fix-missing qemu-system-arm

# 可自动添加 PPA 源并处理密钥
RUN apt-get install -y --fix-missing software-properties-common

# QEMU配置
RUN update-binfmts --enable qemu-aarch64

# Python依赖
RUN pip3 install pyelftools

# 将python命令指向python3
RUN ln -s /usr/bin/python3 /usr/bin/python

# 内核头文件
RUN apt install -y linux-headers-generic

# 时区配置
RUN ln -fs /usr/share/zoneinfo/Asia/Shanghai /etc/localtime

# 创建开发板用户
RUN useradd -c 'lckfb user' -m -d /home/lckfb -s /bin/bash lckfb

# sudo免密登录
RUN sed -i -e '/\%sudo/ c \%sudo ALL=(ALL) NOPASSWD: ALL' /etc/sudoers
RUN usermod -a -G sudo lckfb

# 设置openkulin的环境
RUN wget https://launchpad.net/ubuntu/+archive/primary/+files/debootstrap_1.0.118ubuntu1.11_all.deb \
	-P /home/lckfb/
RUN dpkg -i /home/lckfb/debootstrap_1.0.118ubuntu1.11_all.deb

# 解决SSH连接错误等问题：Connection closed by 198.18.0.65 port 22
RUN mkdir -p /home/lckfb/.ssh/
RUN touch /home/lckfb/.ssh/config
RUN cat <<'EOF' > /home/lckfb/.ssh/config
Host github.com
  HostName ssh.github.com
  Port 443
EOF

# 登录lckfb用户
USER lckfb

RUN mkdir -p /home/lckfb/sdk

# 工作目录
WORKDIR /home/lckfb/sdk
VOLUME ["/home/lckfb/sdk"]
```

### Build the Docker image

Use one of the two:

```
docker build -t openkylin-build-docker-img .
```

Without the build cache (a cleaner build):

```
docker build --no-cache -t openkylin-build-docker-img .
```

### Create the SDK directory and start the container

```
cd ..
```

```
mkdir openkylin-sdk
```

`--mount` maps the host's `openkylin-sdk` directory to `/home/lckfb/sdk` in the container; files placed in one appear in the other.

```
docker run -itd --name openkylin-sdk-docker-build \
	--hostname lckfb-openkylin \
    --privileged \
    --mount type=bind,source="$(pwd)/openkylin-sdk",target="/home/lckfb/sdk" \
    openkylin-build-docker-img
```

Open a shell in the container:

```
docker exec -it openkylin-sdk-docker-build /bin/bash
```

Then continue with [Fetch the TaishanPi SDK](#fetch-the-taishanpi-sdk) inside the container.

## Host method

### Install dependencies

The wiki's host for this method:

```
lckfb@lckfb-openkylin:~$ lsb_release -a
No LSB modules are available.
Distributor ID: Ubuntu
Description:    Ubuntu 22.04.2 LTS
Release:        22.04
Codename:       jammy
```

```
sudo apt-get update && sudo apt-get install -f -y && \
sudo apt-get install -y --fix-missing \
    git ssh make gcc-9 g++-9 libssl-dev liblz4-tool expect \
    patchelf chrpath gawk texinfo diffstat binfmt-support \
    qemu-user-static live-build bison flex fakeroot cmake \
    gcc-multilib g++-multilib unzip device-tree-compiler \
    ncurses-dev vim net-tools u-boot-tools dpkg-dev \
    build-essential ccache rsync python3-pip libgmp-dev \
    live-build qemu-user-static binfmt-support libmpc-dev \
    libgmp-dev build-essential dpkg-dev fakeroot binutils \
    libelf-dev bc bison flex libssl-dev liblz4-tool \
    u-boot-tools g++ patchelf chrpath gawk texinfo chrpath \
    diffstat binfmt-support qemu-user-static live-build bison \
    flex fakeroot cmake unzip pv devscripts equivs && \
sudo apt install -y \
    gcc-aarch64-linux-gnu g++-aarch64-linux-gnu \
    libc6-dev-arm64-cross libgcc-11-dev-arm64-cross && \
sudo apt-get install -y debootstrap coreutils software-properties-common
```

Use Python 3 as `python`:

```
sudo update-binfmts --enable qemu-aarch64 && \
pip3 install pyelftools && \
sudo rm -rf /usr/bin/python && \
sudo ln -s /usr/bin/python3 /usr/bin/python
```

Install the debootstrap version that the openKylin build needs:

```
wget https://launchpad.net/ubuntu/+archive/primary/+files/debootstrap_1.0.118ubuntu1.11_all.deb \
	-P /tmp/ && \
sudo dpkg -i /tmp/debootstrap_1.0.118ubuntu1.11_all.deb
```

Work around `Connection closed by 198.18.0.65 port 22` when connecting to GitHub over SSH:

```
mkdir -p ~/.ssh/ && \
touch ~/.ssh/config && \
cat <<'EOF' > ~/.ssh/config
Host github.com
  HostName ssh.github.com
  Port 443
EOF
```

Create and enter the SDK root:

```
mkdir -p ~/openkylin-sdk/host/
```

```
cd ~/openkylin-sdk/host/
```

## Fetch the TaishanPi SDK

The remaining steps are the same for both methods; with Docker, run them in the container.

1. Set up a GitHub SSH key, see [Set up a GitHub SSH key](#set-up-a-github-ssh-key).
2. Set your GitHub name and e-mail address (stored in `~/.gitconfig`):

   ```
   git config --global user.name "<Your Name>"
   git config --global user.email <you@example.com>
   ```

3. Download the `repo` tool from the vendor cloud drive (`立创·泰山派开发板资料` -> `第07章.【立创·泰山派】开发工具` -> `repo工具`) into the SDK directory and make it executable:

   ```
   sudo chmod +x ./repo
   ```

4. Initialize the manifest. A `.repo` directory appears.

   ```
   ./repo init -u https://github.com/TaishanPi/manifests.git \
               -b default \
               -m taishanpi_rk3566_linux5.10_release.xml \
               --repo-url=https://mirrors.tuna.tsinghua.edu.cn/git/git-repo
   ```

5. Sync:

   ```
   .repo/repo/repo sync -j$(nproc)
   ```

## Build the kernel

In the SDK root:

```
./build.sh lunch && ./build.sh extboot-dpkg && ./build.sh extboot
```

Select configuration `5` when asked (the wiki notes this choice is a known issue to be fixed). The build writes several `.deb` packages to the SDK root (for kernel upgrades) and the kernel image `boot.img` to `kernel/`.

## Fetch the openKylin builder

Clone the `nile` branch:

```
git clone -b nile https://gitee.com/openkylin/openkylin-embedded-builder.git
```

```
cd openkylin-embedded-builder/
```

Check out these revisions. The wiki says this works around a problem in the TaishanPi kernel on GitHub that a later release will fix.

```
# 切换指定节点
git checkout 7ff84ba7bc1de884da3624f37bc88fd2ff33b454

# 切换软件源的版本，单文件切换版本
git checkout b57223f5f0209535a13fb23b413095965fe70912 -- config/openkylin/apt_source-arm64.sh
git checkout b57223f5f0209535a13fb23b413095965fe70912 -- functions.sh

# 查看当前 HEAD 对应的提交哈希是不是已经切换
git rev-parse HEAD

# 查看单文件切换的状态
git status
```

## Build the openKylin root file system

In `openkylin-embedded-builder/`:

```
sudo ./check-env.sh && sudo ./okbuild.sh -p prop_tspi
```

The result is an `.img` root file system image in `openkylin-embedded-builder/`:

```
lipeng@lipeng:~/openkylin-sdk/host/openkylin-embedded-builder$ ls -l *.img
-rw-r--r-- 1 root root 6220152832  7月  7 14:09 openKylin-Embedded-V2.0-rc-tspi-arm64.img
```

## Generate the firmware

In the SDK root:

```
./build.sh firmware
```

This creates `rockdev/` with the remaining images.

## Flash the images

The kernel 5.10 SDK needs only five images: Loader, Parameter, uboot, boot and rootfs.

`rockdev/` holds `MiniLoaderAll.bin`, `parameter.txt` and `uboot.img`:

```
lckfb@lckfb-openkylin:~/sdk$ ls rockdev/
MiniLoaderAll.bin  oem.img  parameter.txt  uboot.img  update.img  userdata.img
```

`openKylin-Embedded-V2.0-rc-tspi-arm64.img` is the rootfs image under another name:

```
lckfb@lckfb-openkylin:~/sdk$ ls -l openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img
-rw-r--r-- 1 root root 6151995392 Jul  4 11:14 openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img
```

`kernel/boot.img` is the kernel image:

```
lckfb@lckfb-openkylin:~/sdk$ ls -l kernel/boot.img
-rw-r--r-- 1 lckfb lckfb 134217728 Jul  4 11:08 kernel/boot.img
```

| Name in RKDevTool | Image in the SDK |
|---|---|
| Loader | SDK/rockdev/MiniLoaderAll.bin |
| Parameter | SDK/rockdev/parameter.txt |
| uboot | SDK/rockdev/uboot.img |
| boot | SDK/kernel/boot.img |
| rootfs | SDK/openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img |

```
Loader ------> SDK/rockdev/MiniLoaderAll.bin
Parameter ---> SDK/rockdev/parameter.txt
uboot -------> SDK/rockdev/uboot.img
boot --------> SDK/kernel/boot.img
rootfs ------> SDK/openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img
```

1. In RKDevTool, import `parameter.txt` as the configuration and set the five paths.
2. Hold REC, press RST once, wait 3 seconds and release REC. The board is now in LOADER mode.
3. Click Run and wait until flashing completes.

## Set up a GitHub SSH key

The SDK is fetched over SSH: the public key is added to your GitHub account and authenticates you; the private key stays secret.

Generate a key pair (use your own e-mail address):

```
ssh-keygen -t ed25519 -C "you@example.com"
```

Show the public key and copy it:

```
cat ~/.ssh/id_ed25519.pub
```

On GitHub, open Settings, SSH and GPG keys, and add the key with New SSH key. GitHub asks for your account password when you click Add SSH key.

Your GitHub name and e-mail address are shown under Settings as well.
