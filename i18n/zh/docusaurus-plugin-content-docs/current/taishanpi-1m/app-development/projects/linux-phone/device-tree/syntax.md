---
title: 设备树语法
sidebar_label: 设备树语法
description: 设备树的版本、注释、头文件、节点、标签、别名和常用属性，附课后作业。
---

# 设备树语法 {#device-tree-syntax}

适用于：LCKFB Linux SDK 和 Linux 电脑（编译主机）。来源：LCKFB wiki [第四部分：Linux设备树](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html)。

JLCLab TaishanPi 1M [Linux 小手机项目](../index.md)第四部分的第二页。第一页 [Linux 设备树基础](./index.md)介绍了文件结构和下面示例用到的 dtc 编译器。

设备树由节点和属性构成。节点代表硬件中的一个逻辑单元，可以是 CPU 这样的复杂部件，也可以是一个 I/O 端口这样的简单对象。属性属于节点，为节点提供描述信息。不同的节点可以有不同的属性集。

## 版本 {#version}

`/dts-v1/;` 声明设备树的语法版本，一般写在 dts 的第一行。没有这个声明，dtc 可能无法正确解释文件，导致编译错误或设备树加载出问题。

```
/dts-v1/; // 指定这是一个设备树文件的版本（v1）
```

## 注释 {#comments}

和 C 语言一样：

```
/* 这是一个注释 */
// 这是一个注释
```

## 头文件 {#include-files}

包含 `.dtsi` 有两种方法。

### 方法一：设备树语法 {#method-1-device-tree-syntax}

```
/include/ "xxxx.dtsi" //xxxx是你要包含的文件名称
```

试一试。创建 `device_tree.dtsi`：

```
/dts-v1/;
/{

};
```

创建 `device_tree.dts`：

```
/dts-v1/;
/include/ "device_tree.dtsi"  //这里去包含上面的头文件
```

编译：

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dts
```

反编译：

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

查看结果，内容就是 `.dtsi` 里的，说明包含成功：

```
cat backdevice_tree.dts
```

### 方法二：C 语言语法 {#method-2-c-preprocessor-syntax}

这种方法除了 `.dtsi` 还能包含 `.h` 文件：

```
#include "xxxx.dtsi" //xxxx是你要包含的dtsi文件名称
或者
#include "xxxx.h" //xxxx是你要包含的.h文件名称
```

`#include` 是 C 语言语法而不是设备树语法，直接用 dtc 编译会报错。需要先用 `cpp` 生成预编译文件，再用 dtc 编译这个文件。瑞芯微的设备树就是这么做的。

用 `cpp` 展开 `xxxx.dts` 中的头文件，生成临时文件 `xxxx.dtb.dts.tmp`：

```
cpp -nostdinc -I[dir_with_dts_includes] -x assembler-with-cpp [src_dts_file] > [tmp_dts_file]
```

- `-nostdinc`：不使用标准系统头文件目录，避免不必要的报错。
- `-I[dir_with_dts_includes]`：头文件目录，当前目录用 `-I.`。
- `[src_dts_file]`：源设备树文件（`.dts`）。
- `[tmp_dts_file]`：预处理后的输出文件，为与瑞芯微保持一致命名为 `xxxxxxxxxxxx.dtb.dts.tmp`。

试一试。创建 `device_tree.h`：

```
#define LCKFB "www.lckfb.com"
```

创建 `device_tree.dtsi`：

```
#include "device_tree.h" //这里去包含上面的头文件
/{
        model = LCKFB;
};
```

创建 `device_tree.dts`：

```
/dts-v1/;
#include "device_tree.dtsi"  //这里去包含上面的头文件
```

预编译：

```
cpp -nostdinc -I. -x assembler-with-cpp device_tree.dts > device_tree.dtb.dts.tmp
```

预编译后头文件已被展开，`model = LCKFB;` 变成了 `model = "www.lckfb.com";`。

```
cat device_tree.dtb.dts.tmp
```

编译：

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dtb.dts.tmp
```

反编译：

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

查看内容是否就是 `.dtsi` 里的：

```
cat backdevice_tree.dts
```

## 节点 {#nodes}

### 根节点 {#root-node}

根节点是设备树的顶层节点，也是整个设备树的入口，名字是 `/`。

```
/dts-v1/; // 指定这是一个设备树文件的版本（v1）

/ {// 根节点定义开始
    /* 这里是根节点，它代表整个设备树的基础。
       在这里可以定义一些全局属性或者包含更多的子节点。 */
}; // 根节点定义结束
```

### 子节点 {#child-nodes}

子节点由以下部分组成：

- **节点名和可选的单元地址**：节点名通常是硬件设备或功能的名称，单元地址表示设备的特定实例或资源（内存地址、设备 ID 等）。
- **一对花括号** `{}`：包住节点的属性和子节点。
- **属性定义**：属性有名称和值（数字、字符串、数组等），用 `=` 连接。
- **子节点定义**：子节点可以再定义自己的属性和子节点，形成层次结构。

```
标签: 节点名[@单元地址] { // 标签: 和 @单元地址不是必须
    子节点名1 {
        子节点1的子节点 {
        };
    };

    子节点名2 {
    };
};
```

示例：

```
/dts-v1/;  // 设备树编译器版本信息

/ {  // 根节点
    node1 {  // 第一个子节点
        child_node {  // node1 的子节点
            // 空节点，没有定义任何属性或子节点
        };
    };

    node2 {  // 第二个子节点
        // 空节点，没有定义任何属性或子节点
    };
};
```

### 节点命名规则 {#node-naming}

以下规则适用于根节点以外的节点，根节点的名字只能是 `/`。

**命名易懂（习惯）。** 节点名应描述节点代表的硬件设备或功能，见名知意。

```
/dts-v1/;
/ {
    // 串口设备
    serial {
    };

    // I2C 控制器及设备
    i2c {
    };

    // USB 控制器
    usb {
    };
}
```

**小写字母，下划线或连字符（习惯）。** 官方案例全部用小写。多个单词之间用 `_` 或 `-` 分隔。

```
/dts-v1/;
/ {
    serial_port {//比如我们看这个就知道是串口端口的意思
    };
    gpio-controller {//比如我们看这个就知道是gpio控制器的意思
    };
}
```

**遵循已有的约定（习惯）。** 要描述的硬件已有现成描述时，不要自己命名，参考官方设备树：

```
//绑定文档
SDK/kernel/Documentation/devicetree/bindings
//64位设备树
SDK/linux/kernel/arch/arm64/boot/dts
//32位设备树
SDK/linux/kernel/arch/arm/boot/dts
```

**避免特殊字符（规则）。** 名称中有空格、`.`、`/`、`\` 等特殊字符可能直接编译报错。下面的例子会报错：

```
/dts-v1/;

/{
        node1\1{ //这里有一个特殊字符
                child_node{
                };
        };
        node2{

        };
};
```

**唯一性（规则）。** 同一层级内节点名必须唯一。同类节点有多个实例时，在名字后加索引号或实例特有的信息。下面的例子会报错：

```
/dts-v1/;

/{
        node1{ //节点命相同
                child_node{
                };
        };
        node1{//节点命相同
        };
};
```

不同层级的节点同名没有问题，下面的例子能编译通过：

```
/dts-v1/;

/{
        node1{
                child_node{//节点命相同
                };
        };
        node2{
                child_node{//节点命相同
                };
        };
};
```

**地址和类型（可选）。** 节点名中可以带上硬件的地址，例如 `i2c@1c2c0000` 指位于 `1c2c0000` 的 I2C 控制器。这个地址只为增加可读性和避免命名冲突，实际的寄存器地址由下面的 `reg` 属性描述。

```
/dts-v1/;

/ {
    // 串口设备示例，地址不同
    serial@80000000 {
    };
    // 串口设备示例，地址不同
    serial@90000000 {
    };
    // I2C 控制器及设备示例
    i2c@91000000 {
    };
    // USB 控制器示例
    usb@92000000 {
    };
};
```

能编译成功；警告只是提示节点没有 `reg` 等属性。

### 标签（重要） {#labels-important}

标签不是必须的，但能更方便地操作节点，泰山派的设备树里大量使用。下面的例子通过引用 `&uart1` 往 `serial@80000000` 中追加一个 `node_add2` 节点。创建 `device_tree.dts`：

```
/dts-v1/;

/ {
    // 串口设备示例，地址不同，uart1是标签
    uart1: serial@80000000 {
        node_add1{
        };
    };
    // 串口设备示例，地址不同，uart2是标签
    uart2: serial@90000000 {
    };
    // I2C 控制器及设备示例，i2c1是标签
    i2c1: i2c@91000000 {
    };
    // USB 控制器示例，USB是标签
    usb1: usb@92000000 {
    };
};

&uart1{ // 通过引用标签的方式往 serial@80000000 中追加一个节点非覆盖。
    node_add2{
    };
};
```

编译（忽略警告）：

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dts
```

反编译（忽略警告）：

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

查看：

```
cat backdevice_tree.dts
```

`serial@80000000` 中多了 `node_add2`：引用标签是追加，不是覆盖。

### 别名（特殊节点，了解即可） {#aliases-special-node-for-reference}

`aliases` 为节点提供简化的名字。标签是给节点起名，方便在设备树里使用；别名是给节点路径起名，方便在内核源码中直接用别名查找节点，不必写完整路径。

```
//通过aliases来定义别名
aliases{
    //这里面描述的都是别名
    [别名]=[标签]
    [别名]=[节点路径]
};
```

```
/dts-v1/;

/ {
    // 别名定义
    aliases {
        uart1 = &uart1; // uart1 别名指向名为 uart1 的设备节点
        uart2 = &uart2; // uart2 别名指向名为 uart2 的设备节点
        uart3 = "/serial@10000000"; // uart3 别名指向路径为 /serial@10000000 的设备节点,这里的/表示根目录
    };

    // 串口设备示例，地址不同，uart1 是标签
    uart1: serial@80000000 {
        // 可在此处添加串口设备的配置信息
    };

    // 串口设备示例，地址不同，uart2 是标签
    uart2: serial@90000000 {
        // 可在此处添加串口设备的配置信息
    };

    // 串口设备示例，地址不同，uart3 是标签，通过路径方式定义
    serial@10000000 {
        // 可在此处添加串口设备的配置信息
    };
};
```

## 属性 {#properties}

属性是键值对，定义节点的硬件参数。这里只讲常用的标准属性。常见的属性值类型：

| 类型 | 属性示例 | 值示例 | 说明 |
|---|---|---|---|
| 字符串 | `compatible` | `compatible = "lckfb,tspi-v10", "rockchip,rk3566";` | 指定该设备或节点与哪些设备或驱动兼容 |
| 整数 | `reg` | `reg = <0x1000>;` | 设备的物理地址和大小，通常用于内存映射的 I/O 资源 |
| 数组 | `reg` | `reg = <0x1000,0x10>;` | 设备的物理地址和大小，通常用于内存映射的 I/O 资源 |
| 列表 | `interrupts` | `interrupts = <0 39 4>, <0 41 4>,<0 40 4>;` | 例如中断列表，每个元组表示一项（编号、触发类型） |
| 空值 | `regulator-always-on;` | `regulator-always-on;` | 该节点的 regulator 永久开启，不需要动态控制 |
| 引用 | `gpios` | `gpios = <&gpio1 RK_PB0 GPIO_ACTIVE_LOW>;` | 引用另一个节点的句柄 |

### model 属性（字符串） {#model-string}

描述开发板型号，便于用户和开发人员识别硬件。

```
/{
    model = "lckfb tspi V10 Board";
}
```

### compatible 属性（字符串或字符串列表） {#compatible-string-or-string-list}

最关键的属性之一，操作系统用它把设备和驱动匹配起来。

```
rk_headset: rk-headset {
    compatible = "rockchip_headset"，"rockchip_headset2";
};
```

耳机检测驱动 `kernel/drivers/headset_observe/rockchip_headset_core.c` 通过 `"rockchip_headset"` 匹配：

```
.......
static const struct of_device_id rockchip_headset_of_match[] = {
    { .compatible = "rockchip_headset", },  // 定义设备树匹配项，指定兼容性字符串，与上面的设备树匹配
    {},                                     // 结束符号
};
MODULE_DEVICE_TABLE(of, rockchip_headset_of_match);  // 定义设备树匹配表供内核使用

static struct platform_driver rockchip_headset_driver = {
    .probe  = rockchip_headset_probe,   // 注册设备探测函数
    .remove = rockchip_headset_remove,  // 注册设备移除函数
    .resume = rockchip_headset_resume,  // 注册设备恢复函数
    .suspend =  rockchip_headset_suspend, // 注册设备挂起函数
    .driver = {
        .name   = "rockchip_headset",   // 设备名称
        .owner  = THIS_MODULE,          // 持有模块的指针
        .of_match_table = of_match_ptr(rockchip_headset_of_match),  // 设备树匹配表指针
    },
};
.........
```

:::note
上面的 `compatible` 一行照 wiki 原样保留，两个字符串之间是全角逗号（`，`）。实际的设备树源码必须用半角逗号。
:::

### reg 属性（地址，长度对） {#reg-address-and-length-pairs}

描述设备的物理地址范围（基址和大小），与 `#address-cells` 和 `#size-cells` 结合使用。

```
gmac1: ethernet@fe010000 {
    reg = <0x0 0xfe010000 0x0 0x10000>;
}
```

### #address-cells 和 #size-cells 属性（整数） {#address-cells-and-size-cells-integers}

写在父节点中，说明如何解释子节点的 `reg` 属性。`reg` 的一般格式：

```
reg = <[address1] [length1] [address2] [length2] ...>;
```

- `[addressN]`：区域的起始物理地址，用几个 32 位整数表示取决于父节点的 `#address-cells`：为 1 时用一个 32 位整数，为 2 时用两个 32 位整数表示一个 64 位地址。
- `[lengthN]`：区域的长度，用几个整数表示取决于父节点的 `#size-cells`。因此一个地址长度对可能占 2、3、4 个或更多元素。

例如寄存器空间位于 `0x03F02000`，大小 `0x1000` 字节，父节点定义了 `#address-cells = <1>` 和 `#size-cells = <1>`：

```
reg = <0x03F02000 0x1000>;
```

64 位地址时，父节点 `#address-cells = <2>`、`#size-cells = <1>`，表示地址 `0x00000001 0x03F02000`、大小 `0x1000`：

```
reg = <0x00000001 0x03F02000 0x1000>;
```

案例（照 wiki 原样，`cpu@0` 中的注释缺少开头的 `/*`）：

```
/ {
    #address-cells = <2>;
    #size-cells = <2>;
    cpus {
        #address-cells = <2>;
        #size-cells = <0>;
        cpu0: cpu@0 {
            受cpus节点的影响
            #address-cells = <2>;
            #size-cells = <0>;
            所以地址就是0x0，大小就是 0x0
            */
            reg = <0x0 0x0>;
        };
    };
    gmac1: ethernet@fe010000 {
        /*
        受根节点的影响
        #address-cells = <2>;
        #size-cells = <2>;
        所以地址就是0xfe010000 ，大小就是 0x10000
        */
        reg = <0x0 0xfe010000 0x0 0x10000>;
    };
};
```

`cpu@0` 受 `cpus` 节点影响（地址 2 个单元，大小 0 个单元）：地址 `0x0`，没有大小。`ethernet@fe010000` 受根节点影响（2 和 2）：地址 `0xfe010000`，大小 `0x10000`。

### status 属性（字符串） {#status-string}

设备树中最常见的修改就是用 `status` 打开或关闭某个节点。取值：

- `"okay"`：设备可操作，可以被系统正常使用。
- `"disabled"`：设备当前不可操作，但将来可能变得可操作（例如热插拔设备在驱动加载或配置更改后可用）。
- `"fail"`：设备不可操作，检测到了错误，且不太可能变得可操作（硬件故障或严重错误）。
- `"fail-sss"`：与 `"fail"` 相同，`sss` 部分给出检测到的错误详情。

最常用的是 `okay` 和 `disabled`：

```
//用户三色灯
&leds {
    status = "okay";
};
//耳机插入检测，不使用扩展板情况需关闭，否则默认会检测到耳机插入
&rk_headset {
    status = "disabled";
};
```

第二个节点关闭耳机插入检测：不使用扩展板时必须关闭，否则默认会检测到耳机插入。

### device_type 属性（字符串） {#device_type-string}

通常只用于 `cpu` 或 `memory` 节点，取值为 `"cpu"` 或 `"memory"`。

```
device_type = "cpu";
```

### 自定义属性 {#custom-properties}

自定义属性不要和标准属性冲突，并且尽量见名知意。

```
/ {
   my_custom_node { /* 自定节点 */
       compatible = "myvendor,my-custom-device"; /* 兼容性属性 */
       my_custom_property = <1>; /* 自定义属性，假设为整数类型 */
       my_custom_string_property = "My custom value"; /* 自定义字符串属性 */
   };
};
```

## 课后作业 {#exercises}

- [ ] 修改设备树，让 TaishanPi 1M 上的红灯 1 秒亮灭一次，蓝灯 2 秒亮灭一次，绿灯 3 秒亮灭一次。
- [ ] 修改设备树，关闭三色用户 LED。
- [ ] 修改设备树，关闭和打开 HDMI 输出。
- [ ] 关闭网口，解决调试串口因找不到网口频繁打印日志的问题。
- [ ] 调试串口的波特率目前是 1500000，尝试改成 115200。
- [ ] 修改红外遥控器键值。
