---
title: SQLite3 development environment
sidebar_label: SQLite3
description: Cross-compile the SQLite3 library and use it from C programs on the TaishanPi 1M.
---

# SQLite3 development environment

Applies to: the LCKFB vendor Buildroot image, with an Ubuntu PC as the build host. Not tested on Armbian. From the LCKFB wiki: [SQLite3 database environment setup](https://wiki.lckfb.com/zh-hans/tspi-rk3566/documentation/sqlite3-database-environment-setup.html).

Contributed to the LCKFB wiki by 斜杠花括号.

SQLite3 is a lightweight database for embedded systems. To cross-compile a program on the PC and run it on the JLCLab TaishanPi 1M, the compiler, linker and libraries on the PC must match the runtime environment on the board.

## Check the toolchains {#check-the-toolchains}

**Build host.** Install the cross compiler as in [Run C and C++ programs](./c-cpp-programs.md).

**Board.** The LCKFB Buildroot SDK installs one dynamic linker, `ld-linux-aarch64.so.1`, in `/lib64`. In that directory run:

```
./ld-linux-aarch64.so.1 --help
```

It lists the library search paths of the linker. A program runs only if the libraries it needs are in these paths. Buildroot already includes SQLite3 in `/usr/lib64`, so the board needs no changes.

## 1. SQLite3 on the build host (optional) {#sqlite3-on-the-build-host}

Only needed to test programs on the PC first. On Ubuntu:

```
sudo apt-get install sqlite3
```

This installs the `sqlite3` command line tool; check it with `sqlite3 --version`.

```
sudo apt-get install libsqlite3-dev
```

This installs the SQLite3 shared library (`.so`) and headers for the PC's architecture. A C program can now use the API, for example:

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

Compile with the link option and run the output: `gcc test.c -lsqlite3`. This executable runs on the PC only.

## 2. Find the search paths of the cross linker {#find-the-cross-linker-search-paths}

With the aarch64-linux-gnu toolchain installed, run:

- `cd /usr/aarch64-linux-gnu/bin`
- `ld --verbose | grep SEARCH_DIR`

This lists the library search paths of the cross toolchain. Pick one, for example `/usr/lib`, and note it; the compiled library goes there.

## 3. Download the source {#download-the-source}

Download the source from [https://www.sqlite.org/index.html](https://www.sqlite.org/index.html), copy it to the build host and unpack it:

- `tar zxvf sqlite-autoconf-3450100.tar.gz`

## 4. Create a configure script {#create-a-configure-script}

- `cd sqlite-autoconf-3450100`
- `vi aarch64-configure`

with this content:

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

## 5. Configure and build {#configure-and-build}

- `./aarch64-configure`
- `make`
- `make install`

This creates an `output` folder: `bin` holds the executable, `include` the headers, `lib` the libraries, `share` the man pages. These files are built for the ARM board, not for the PC.

## 6. Copy the libraries {#copy-the-libraries}

Copy the library files from `output/lib` (five files in the wiki) to the path noted in step 2. The headers need no copying; `make install` already placed them in the search path.

## 7. Cross-compile and test on the board {#cross-compile-and-test}

- `aarch64-linux-gnu-gcc test.c -lsqlite3`

Copy the program to the board and run it. It prints `database connected!` and creates the `.db` file in the same directory.

## If the board lacks the libraries {#if-the-board-lacks-the-libraries}

If a self-built SDK image has no SQLite3 library, copy the compiled library files to one of the board's search paths shown in [Check the toolchains](#check-the-toolchains).

If the board has no `sqlite3` executable:

- Enable SQLite3 in the Buildroot configuration and rebuild the image, or
- Copy the executable from the compiled `bin` folder to a directory in `PATH`.
