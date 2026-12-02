---
title: Run C and C++ programs
sidebar_label: C and C++ programs
description: Cross-compile C and C++ programs on an Ubuntu PC and run them on the TaishanPi 1M.
---

# Run C and C++ programs

Applies to: the LCKFB vendor Ubuntu image (Ubuntu 20.04) on the board, with an Ubuntu 18.04.6 PC or virtual machine as the build host. Not tested on Armbian. From the LCKFB wiki: [Running C and C++ programs](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/gj-run-c-c-plus-program.html).

Contributed to the LCKFB wiki by 唐厉.

Programs are compiled on the PC with an aarch64 cross compiler and copied to the JLCLab TaishanPi 1M.

## Set up the build host

On the Ubuntu 18.04.6 PC, update apt:

```
sudo apt update
```

Install the cross compilers and the vim editor:

```
sudo apt install gcc-aarch64-linux-gnu g++-aarch64-linux-gnu vim
```

Check the installation:

```
aarch64-linux-gnu-gcc --version
```

```
aarch64-linux-gnu-g++ --version
```

```
vim --version
```

On the wiki's host both compilers report version 7.5.0 (Ubuntu/Linaro 7.5.0-3ubuntu1~18.04).

## Write and compile the program {#write-and-compile}

- `aarch64-linux-gnu-gcc` compiles C programs.
- `aarch64-linux-gnu-g++` compiles C++ programs. It can also compile C, but links the C++ standard library by default, which makes the executable larger. For C, use `aarch64-linux-gnu-gcc`.

In vim, press `i` to enter insert mode, type the program, press `Esc`, then type `:wq` and Enter to save and quit.

### C program {#c-program}

```
touch hello.c
```

```
sudo vi hello.c
```

The program in the wiki:

```c
#include <stdio.h>

int main()
{
        printf("hello world!!\r\n");

        return 0;
}
```

Compile it:

```
sudo aarch64-linux-gnu-gcc hello.c
```

This writes `a.out` to the current directory. Copy `a.out` to the board (see [Run the program on the board](#run-on-the-board)).

### C++ program {#cpp-program}

```
touch hello.cpp
```

```
   sudo vi hello.cpp
```

Write a program that prints `hello world!!` (the wiki does not show its C++ source), then compile it:

```
sudo aarch64-linux-gnu-g++ hello.cpp
```

The wiki's text gives `hello.c` here; its screenshot compiles `hello.cpp`. This writes `a.out` to the current directory. Copy it to the board.

## Run the program on the board {#run-on-the-board}

Copy `a.out` to a directory on the TaishanPi 1M and run it:

```
sudo ./a.out
```

It prints `hello world!!`.

## Notes

- A program built with the arm64 cross compiler runs only on an arm64 system.
- It does not run on the x86 build host. There it fails with `/lib/ld-linux-aarch64.so.1: No such file or directory`.
