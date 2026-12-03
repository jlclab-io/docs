---
title: SQLite3 开发环境
sidebar_label: SQLite3
description: 交叉编译 SQLite3 库，并在 TaishanPi 1M 上的 C 程序中使用。
---

# SQLite3 开发环境 {#sqlite3-development-environment}

**适用于：** LCKFB Buildroot 镜像，编译主机为 Ubuntu；未在 Armbian 上测试 · **来源：** [LCKFB wiki：SQLite3数据库环境搭建](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/sqlite3-database-environment-setup.html)

由 斜杠花括号 贡献到 LCKFB wiki。

SQLite3 是为嵌入式系统设计的轻量级数据库。要在 PC 上交叉编译程序并在 JLCLab TaishanPi 1M 上运行，PC 上的编译器、链接器和库必须与板上的运行时环境匹配。

## 检查工具链 {#check-the-toolchains}

**编译主机。** 按[运行 C 和 C++ 程序](./c-cpp-programs.md)安装交叉编译器。

**开发板。** LCKFB Buildroot SDK 只装了一个动态链接器 `ld-linux-aarch64.so.1`，位于 `/lib64`。在该目录下执行：

```
./ld-linux-aarch64.so.1 --help
```

输出中列出链接器的库搜索路径。程序需要的库必须在这些路径中才能运行。Buildroot 已默认把 SQLite3 编进 `/usr/lib64`，所以板上不需要改动。

## 1. 主机上的 SQLite3（可选） {#sqlite3-on-the-build-host}

只在想先在 PC 上验证程序时需要。Ubuntu 上执行：

```
sudo apt-get install sqlite3
```

安装 `sqlite3` 命令行工具，可用 `sqlite3 --version` 检查。

```
sudo apt-get install libsqlite3-dev
```

安装适合 PC 架构的 SQLite3 动态库（`.so`）和头文件。之后 C 程序就能通过 API 操作数据库，例如：

```
#include <stdio.h>
#include <sqlite3.h>  // 引用头文件
int main(){
    sqlite3* my_db;
    int ret = sqlite3_open("test_database.db", &my_db);
    if(ret == SQLITE_OK){
        printf("database connected!");
    }
    return 0;
}
```

编译时加上链接参数，然后运行生成的程序：`gcc test.c -lsqlite3`。这个程序只能在 PC 上运行。

## 2. 找到交叉链接器的搜索路径 {#find-the-cross-linker-search-paths}

装好 aarch64-linux-gnu 工具链后，依次执行：

- `cd /usr/aarch64-linux-gnu/bin`
- `ld --verbose | grep SEARCH_DIR`

输出交叉工具链的库搜索路径。选一个，例如 `/usr/lib`，记下来，编译好的库要放到这里。

## 3. 下载源码 {#download-the-source}

从 [https://www.sqlite.org/index.html](https://www.sqlite.org/index.html) 下载源码，传到编译主机上解压：

- `tar zxvf sqlite-autoconf-3450100.tar.gz`

## 4. 新建配置脚本 {#create-a-configure-script}

- `cd sqlite-autoconf-3450100`
- `vi aarch64-configure`

内容如下：

```
#!/bin/bash
ARCH="aarch64"
DEST_CPU="arm64"
HOST_OS="linux"
HOST_ARCH="x86_64"
export LINK_host="g++"
export CXX_host="g++"
export CC_host="gcc"
export AR_host="ar"
export CC=aarch64-linux-gnu-gcc
export CXX=aarch64-linux-gnu-g++
export LD=aarch64-linux-gnu-ld
export RANLIB=aarch64-linux-gnu-ranlib
export AR=aarch64-linux-gnu-ar
export AS=aarch64-linux-gnu-as
if [ -f "configure" ]; then
    ./configure --prefix=$PWD/output \
                                --host=aarch64-linux-gnueabi
fi
```

## 5. 配置并编译 {#configure-and-build}

- `./aarch64-configure`
- `make`
- `make install`

生成 `output` 文件夹：`bin` 是可执行程序，`include` 是头文件，`lib` 是库文件，`share` 是 man 文档。这些文件是给 ARM 板用的，不能在 PC 上运行。

## 6. 复制库文件 {#copy-the-libraries}

把 `output/lib` 里的库文件（wiki 中为 5 个文件）复制到第 2 步记下的路径。头文件不用管，`make install` 已放进搜索路径。

## 7. 交叉编译并上板测试 {#cross-compile-and-test}

- `aarch64-linux-gnu-gcc test.c -lsqlite3`

把程序传到板上运行，输出 `database connected!`，并在同一目录下生成 `.db` 文件。

## 板上缺少库时 {#if-the-board-lacks-the-libraries}

自己编译的 SDK 镜像没有 SQLite3 库时，把编译出的库文件放到[检查工具链](#check-the-toolchains)中列出的板上搜索路径下。

板上没有 `sqlite3` 可执行程序时：

- 在 Buildroot 配置中启用 SQLite3，重新编译镜像；或
- 把编译出的 `bin` 下的可执行程序复制到 `PATH` 中的某个目录。
