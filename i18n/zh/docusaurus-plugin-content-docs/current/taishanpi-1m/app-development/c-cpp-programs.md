---
title: 运行 C 和 C++ 程序
sidebar_label: C 和 C++ 程序
description: 在 Ubuntu PC 上交叉编译 C 和 C++ 程序，在 TaishanPi 1M 上运行。
---

# 运行 C 和 C++ 程序 {#run-c-and-c-programs}

适用于：板上运行 LCKFB 官方 Ubuntu 镜像（Ubuntu 20.04），编译主机为 Ubuntu 18.04.6 PC 或虚拟机。未在 Armbian 上公开测试。来源：LCKFB wiki [运行C和C++程序](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program.html)。

由 唐厉 贡献到 LCKFB wiki。

程序在 PC 上用 aarch64 交叉编译器编译，再拷到 JLCLab TaishanPi 1M 上运行。

## 配置编译主机 {#set-up-the-build-host}

在 Ubuntu 18.04.6 PC 上更新 apt：

```
sudo apt update
```

安装交叉编译器和 vim 编辑器：

```
sudo apt install gcc-aarch64-linux-gnu g++-aarch64-linux-gnu vim
```

检查是否安装成功：

```
aarch64-linux-gnu-gcc --version
```

```
aarch64-linux-gnu-g++ --version
```

```
vim --version
```

wiki 中的主机上两个编译器的版本都是 7.5.0（Ubuntu/Linaro 7.5.0-3ubuntu1~18.04）。

## 编写并编译程序 {#write-and-compile}

- `aarch64-linux-gnu-gcc` 编译 C 程序。
- `aarch64-linux-gnu-g++` 编译 C++ 程序。它也能编译 C，但默认会链接 C++ 标准库，可执行文件更大。C 程序建议用 `aarch64-linux-gnu-gcc`。

在 vim 中按 `i` 进入编辑模式，写完后按 `Esc`，输入 `:wq` 回车保存并退出。

### C 程序 {#c-program}

```
touch hello.c
```

```
sudo vi hello.c
```

wiki 中的程序：

```c
#include <stdio.h>

int main()
{
        printf("hello world!!\r\n");

        return 0;
}
```

编译：

```
sudo aarch64-linux-gnu-gcc hello.c
```

当前目录下会生成 `a.out`。把 `a.out` 拷到板子上（见[在板上运行程序](#run-on-the-board)）。

### C++ 程序 {#cpp-program}

```
touch hello.cpp
```

```
   sudo vi hello.cpp
```

写一个输出 `hello world!!` 的程序（wiki 没有给出 C++ 源码），然后编译：

```
sudo aarch64-linux-gnu-g++ hello.cpp
```

wiki 正文这里写的是 `hello.c`，截图中编译的是 `hello.cpp`。当前目录下会生成 `a.out`，拷到板子上。

## 在板上运行程序 {#run-on-the-board}

把 `a.out` 拷到 TaishanPi 1M 的某个目录下运行：

```
sudo ./a.out
```

输出 `hello world!!`。

## 注意事项 {#notes}

- 用 arm64 交叉编译器编译的程序只能在 arm64 系统上运行。
- 在 x86 编译主机上无法运行，会报 `/lib/ld-linux-aarch64.so.1: No such file or directory`。
