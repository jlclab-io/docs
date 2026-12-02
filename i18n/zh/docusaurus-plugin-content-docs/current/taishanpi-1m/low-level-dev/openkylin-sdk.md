---
title: 编译 openKylin 2.0
sidebar_label: openKylin SDK
description: 在 Docker 或宿主机上编译 TaishanPi 5.10 内核 SDK 和 openKylin 2.0 根文件系统，并烧录到 TaishanPi 1M。
---

# 编译 openKylin 2.0 {#build-openkylin-20}

适用于：GitHub 上的 TaishanPi 5.10 内核 SDK 与 openKylin 2.0，Linux 电脑（编译主机）。来源：LCKFB wiki [OpenKylin2.0-SDK编译手册](https://wiki.lckfb.com/zh-hans/tspi-rk3566/sdk-compilation/openkylin-sdk-compilation.html)。

:::warning
LCKFB 在厂商网盘（见[下载](../downloads.md)）提供了一个编译好的示例镜像：`立创·泰山派开发板资料` -> `第06章.【立创·泰山派】系统镜像` -> `【镜像】OpenKylin`。编译 openKylin 需要具备相关的系统知识，LCKFB 目前暂时无法提供编译问题的支持。
:::

本页为 JLCLab TaishanPi 1M 编译 openKylin 2.0。wiki 页面为 2025-07-07 的 V1.0 版本。

- 宿主机：Ubuntu 22.04.5 LTS Desktop。
- 两种构建方式：Docker 或宿主机，任选其一。
- 编译出的系统登录账号 `openkylin`，密码 `openkylin`。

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

## Docker 构建方式 {#docker-method}

### 安装 Docker {#install-docker}

如果宿主机上的 Docker 已能正常使用，可以跳过。

卸载旧版本或未卸载干净的版本：

```
sudo apt-get remove docker docker-engine docker.io containerd runc
```

国外的 Docker Hub 在国内不稳定，wiki 使用阿里云镜像：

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

在 `/etc/docker/daemon.json` 中设置镜像加速：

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

### 编写 Dockerfile {#write-the-dockerfile}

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

### 构建 Docker 镜像 {#build-the-docker-image}

两条命令任选其一：

```
docker build -t openkylin-build-docker-img .
```

不使用旧缓存（构建更干净）：

```
docker build --no-cache -t openkylin-build-docker-img .
```

### 创建 SDK 目录并启动容器 {#create-the-sdk-directory-and-start-the-container}

```
cd ..
```

```
mkdir openkylin-sdk
```

`--mount` 把宿主机的 `openkylin-sdk` 目录映射到容器内的 `/home/lckfb/sdk`，往其中一边放文件，另一边也能看到。

```
docker run -itd --name openkylin-sdk-docker-build \
	--hostname lckfb-openkylin \
    --privileged \
    --mount type=bind,source="$(pwd)/openkylin-sdk",target="/home/lckfb/sdk" \
    openkylin-build-docker-img
```

进入容器的终端：

```
docker exec -it openkylin-sdk-docker-build /bin/bash
```

然后在容器内继续[拉取 TaishanPi SDK](#fetch-the-taishanpi-sdk)。

## 宿主机构建方式 {#host-method}

### 安装依赖 {#install-dependencies}

wiki 用于此方式的主机：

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

让 `python` 指向 Python 3：

```
sudo update-binfmts --enable qemu-aarch64 && \
pip3 install pyelftools && \
sudo rm -rf /usr/bin/python && \
sudo ln -s /usr/bin/python3 /usr/bin/python
```

安装 openKylin 构建所需的 debootstrap 版本：

```
wget https://launchpad.net/ubuntu/+archive/primary/+files/debootstrap_1.0.118ubuntu1.11_all.deb \
	-P /tmp/ && \
sudo dpkg -i /tmp/debootstrap_1.0.118ubuntu1.11_all.deb
```

解决通过 SSH 连接 GitHub 时出现的 `Connection closed by 198.18.0.65 port 22`：

```
mkdir -p ~/.ssh/ && \
touch ~/.ssh/config && \
cat <<'EOF' > ~/.ssh/config
Host github.com
  HostName ssh.github.com
  Port 443
EOF
```

创建并进入 SDK 根目录：

```
mkdir -p ~/openkylin-sdk/host/
```

```
cd ~/openkylin-sdk/host/
```

## 拉取 TaishanPi SDK {#fetch-the-taishanpi-sdk}

以下步骤两种方式相同；Docker 方式请在容器内执行。

1. 设置 GitHub SSH 密钥，见[设置 GitHub SSH 密钥](#set-up-a-github-ssh-key)。
2. 设置你的 GitHub 名字和邮箱（保存在 `~/.gitconfig`）：

   ```
   git config --global user.name "<Your Name>"
   git config --global user.email <you@example.com>
   ```

3. 从厂商网盘（`立创·泰山派开发板资料` -> `第07章.【立创·泰山派】开发工具` -> `repo工具`）下载 `repo` 工具放到 SDK 目录，并加上执行权限：

   ```
   sudo chmod +x ./repo
   ```

4. 初始化 manifest，之后会多出一个 `.repo` 目录：

   ```
   ./repo init -u https://github.com/TaishanPi/manifests.git \
               -b default \
               -m taishanpi_rk3566_linux5.10_release.xml \
               --repo-url=https://mirrors.tuna.tsinghua.edu.cn/git/git-repo
   ```

5. 同步：

   ```
   .repo/repo/repo sync -j$(nproc)
   ```

## 编译内核 {#build-the-kernel}

在 SDK 根目录执行：

```
./build.sh lunch && ./build.sh extboot-dpkg && ./build.sh extboot
```

提示时选择配置 `5`（wiki 说明这是已知问题，之后会解决）。编译后在 SDK 根目录生成几个 `.deb` 包（用于内核升级），并在 `kernel/` 目录生成内核镜像 `boot.img`。

## 拉取 openKylin 构建工具 {#fetch-the-openkylin-builder}

拉取 `nile` 分支：

```
git clone -b nile https://gitee.com/openkylin/openkylin-embedded-builder.git
```

```
cd openkylin-embedded-builder/
```

切换到以下版本。wiki 说明这是为了绕开 GitHub 上 TaishanPi 内核目前的问题，后续版本会解决。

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

## 编译 openKylin 根文件系统 {#build-the-openkylin-root-file-system}

在 `openkylin-embedded-builder/` 目录中：

```
sudo ./check-env.sh && sudo ./okbuild.sh -p prop_tspi
```

编译成功后在 `openkylin-embedded-builder/` 中生成 `.img` 根文件系统镜像：

```
lipeng@lipeng:~/openkylin-sdk/host/openkylin-embedded-builder$ ls -l *.img
-rw-r--r-- 1 root root 6220152832  7月  7 14:09 openKylin-Embedded-V2.0-rc-tspi-arm64.img
```

## 生成固件 {#generate-the-firmware}

在 SDK 根目录执行：

```
./build.sh firmware
```

这会生成 `rockdev/` 目录，里面是烧录需要的其他镜像。

## 烧录镜像 {#flash-the-images}

5.10 内核 SDK 只需要 5 个镜像：Loader、Parameter、uboot、boot 和 rootfs。

`rockdev/` 中有 `MiniLoaderAll.bin`、`parameter.txt` 和 `uboot.img`：

```
lckfb@lckfb-openkylin:~/sdk$ ls rockdev/
MiniLoaderAll.bin  oem.img  parameter.txt  uboot.img  update.img  userdata.img
```

`openKylin-Embedded-V2.0-rc-tspi-arm64.img` 就是 rootfs 镜像，只是名字不同：

```
lckfb@lckfb-openkylin:~/sdk$ ls -l openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img
-rw-r--r-- 1 root root 6151995392 Jul  4 11:14 openkylin-embedded-builder/openKylin-Embedded-V2.0-rc-tspi-arm64.img
```

`kernel/boot.img` 是内核镜像：

```
lckfb@lckfb-openkylin:~/sdk$ ls -l kernel/boot.img
-rw-r--r-- 1 lckfb lckfb 134217728 Jul  4 11:08 kernel/boot.img
```

| RKDevTool 中的名称 | SDK 中对应的镜像 |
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

1. 在 RKDevTool 中导入 `parameter.txt` 作为配置，设置这 5 个路径。
2. 按住 REC 键，轻按一下 RST 键，等 3 秒后松开 REC。板子进入 LOADER 模式。
3. 点击“执行”，等待烧录完成。

## 设置 GitHub SSH 密钥 {#set-up-a-github-ssh-key}

SDK 通过 SSH 拉取：把公钥添加到 GitHub 账号用于身份验证，私钥必须保密。

生成密钥对（换成你自己的邮箱）：

```
ssh-keygen -t ed25519 -C "you@example.com"
```

查看并复制公钥：

```
cat ~/.ssh/id_ed25519.pub
```

在 GitHub 打开 Settings、SSH and GPG keys，用 New SSH key 添加公钥。点击 Add SSH key 时 GitHub 会要求输入一次账号密码。

GitHub 的名字和邮箱也可以在 Settings 中查看。
