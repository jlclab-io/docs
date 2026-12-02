---
title: Device tree syntax
sidebar_label: Device tree syntax
description: Device tree versions, comments, includes, nodes, labels, aliases and the common properties, with exercises.
---

# Device tree syntax

Applies to: the LCKFB Linux SDK and a Linux PC (build host). From the LCKFB wiki: [Part 4: Linux device tree](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html).

Second page of part 4 of the [Linux phone project](../index.md) for the JLCLab TaishanPi 1M. The first page, [Linux device tree basics](./index.md), covers the file structure and the dtc compiler used in the examples below.

A device tree is made of nodes and properties. A node is a logical unit of the hardware: a complex part such as a CPU or a simple one such as an I/O port. Properties belong to a node and describe it. Different nodes carry different sets of properties.

## Version

`/dts-v1/;` declares the syntax version and is normally the first line of a DTS. Without it, dtc may misread the file, causing build errors or a device tree that fails to load.

```
/dts-v1/; // 指定这是一个设备树文件的版本（v1）
```

## Comments

As in C:

```
/* 这是一个注释 */
// 这是一个注释
```

## Include files

There are two ways to include a `.dtsi`.

### Method 1: device tree syntax

```
/include/ "xxxx.dtsi" //xxxx是你要包含的文件名称
```

Try it. Create `device_tree.dtsi`:

```
/dts-v1/;
/{

};
```

Create `device_tree.dts`:

```
/dts-v1/;
/include/ "device_tree.dtsi"  //这里去包含上面的头文件
```

Compile:

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dts
```

Decompile:

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

Check the result. It contains the `.dtsi` content, so the include worked:

```
cat backdevice_tree.dts
```

### Method 2: C preprocessor syntax

This can include `.dtsi` and also `.h` files:

```
#include "xxxx.dtsi" //xxxx是你要包含的dtsi文件名称
或者
#include "xxxx.h" //xxxx是你要包含的.h文件名称
```

`#include` is C syntax, not device tree syntax, so dtc alone reports an error. Run `cpp` first to produce a preprocessed file, then compile that with dtc. The Rockchip build does the same.

Preprocess `xxxx.dts` into a temporary `xxxx.dtb.dts.tmp`:

```
cpp -nostdinc -I[dir_with_dts_includes] -x assembler-with-cpp [src_dts_file] > [tmp_dts_file]
```

- `-nostdinc`: do not use the standard system include directories, which avoids needless errors.
- `-I[dir_with_dts_includes]`: the include directory; use `-I.` for the current directory.
- `[src_dts_file]`: the source `.dts`.
- `[tmp_dts_file]`: the preprocessed output; name it `xxxxxxxxxxxx.dtb.dts.tmp` to match the Rockchip build.

Try it. Create `device_tree.h`:

```
#define LCKFB "www.lckfb.com"
```

Create `device_tree.dtsi`:

```
#include "device_tree.h" //这里去包含上面的头文件
/{
        model = LCKFB;
};
```

Create `device_tree.dts`:

```
/dts-v1/;
#include "device_tree.dtsi"  //这里去包含上面的头文件
```

Preprocess:

```
cpp -nostdinc -I. -x assembler-with-cpp device_tree.dts > device_tree.dtb.dts.tmp
```

In the preprocessed file the includes are expanded: `model = LCKFB;` has become `model = "www.lckfb.com";`.

```
cat device_tree.dtb.dts.tmp
```

Compile:

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dtb.dts.tmp
```

Decompile:

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

Check that it contains the `.dtsi` content:

```
cat backdevice_tree.dts
```

## Nodes

### Root node

The root node is the top of the tree and its entry point. Its name is `/`.

```
/dts-v1/; // 指定这是一个设备树文件的版本（v1）

/ {// 根节点定义开始
    /* 这里是根节点，它代表整个设备树的基础。
       在这里可以定义一些全局属性或者包含更多的子节点。 */
}; // 根节点定义结束
```

### Child nodes

A child node has:

- **a node name and an optional unit address**: the name of the device or function; the unit address identifies an instance or resource (memory address, device ID).
- **braces** `{}` around its properties and children.
- **properties**: a name and a value (number, string, array), joined with `=`.
- **child nodes**, which can have properties and children of their own.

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

Example:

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

### Node naming

These apply to all nodes except the root, whose name is always `/`.

**Descriptive names (convention).** The name should say what hardware or function the node represents.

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

**Lowercase, underscore or hyphen (convention).** The vendor examples use lowercase only. Separate words with `_` or `-`.

```
/dts-v1/;
/ {
    serial_port {//比如我们看这个就知道是串口端口的意思
    };
    gpio-controller {//比如我们看这个就知道是gpio控制器的意思
    };
}
```

**Follow existing conventions (convention).** If the hardware is already described somewhere, copy the vendor's naming instead of inventing one:

```
//绑定文档
SDK/kernel/Documentation/devicetree/bindings
//64位设备树
SDK/linux/kernel/arch/arm64/boot/dts
//32位设备树
SDK/linux/kernel/arch/arm/boot/dts
```

**No special characters (rule).** Spaces, `.`, `/`, `\` and similar characters in a name can cause a build error. This example fails:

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

**Unique names (rule).** Node names must be unique at the same level. For several instances of one type, add an index or instance-specific suffix. This example fails:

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

The same name at different levels is fine; this compiles:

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

**Address and type (optional).** A name can include the address of the hardware, for example `i2c@1c2c0000` for an I2C controller at `1c2c0000`. This address is only for readability and to avoid name clashes; the real register address is set by the `reg` property (below).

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

This compiles; the warnings only say that the nodes have no `reg` and similar properties.

### Labels (important)

A label is optional but makes nodes easier to refer to, and the TaishanPi device tree uses labels heavily. In this example `&uart1` adds a `node_add2` node to `serial@80000000`. Create `device_tree.dts`:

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

Compile (ignore the warnings):

```
dtc -I dts -O dtb -o device_tree.dtb device_tree.dts
```

Decompile (ignore the warnings):

```
dtc -I dtb -O dts -o backdevice_tree.dts device_tree.dtb
```

Check:

```
cat backdevice_tree.dts
```

`serial@80000000` now contains `node_add2`: the reference appends to the node, it does not replace it.

### Aliases (special node, for reference)

`aliases` gives short names to nodes. A label names a node for use inside the device tree; an alias names a node path, so kernel code can find a node by alias instead of its full path.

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

## Properties

Properties are key-value pairs that set a node's hardware parameters. Only the common standard properties are covered here. Common value types:

| Type | Example property | Example value | Meaning |
|---|---|---|---|
| String | `compatible` | `compatible = "lckfb,tspi-v10", "rockchip,rk3566";` | which devices or drivers the node is compatible with |
| Integer | `reg` | `reg = <0x1000>;` | physical address and size, usually of memory-mapped I/O |
| Array | `reg` | `reg = <0x1000,0x10>;` | physical address and size, usually of memory-mapped I/O |
| List | `interrupts` | `interrupts = <0 39 4>, <0 41 4>,<0 40 4>;` | a list such as interrupts, each tuple one entry (number, trigger type) |
| Empty | `regulator-always-on;` | `regulator-always-on;` | the regulator of this node is always on, no dynamic control |
| Reference | `gpios` | `gpios = <&gpio1 RK_PB0 GPIO_ACTIVE_LOW>;` | a handle to another node |

### model (string)

Describes the board model, so users and developers can identify the hardware.

```
/{
    model = "lckfb tspi V10 Board";
}
```

### compatible (string or string list)

One of the most important properties: the operating system matches devices to drivers with it.

```
rk_headset: rk-headset {
    compatible = "rockchip_headset"，"rockchip_headset2";
};
```

The headset detection driver `kernel/drivers/headset_observe/rockchip_headset_core.c` matches on `"rockchip_headset"`:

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
The `compatible` line above is copied as the wiki shows it; it separates the two strings with a full-width comma (`，`). Real device tree source needs an ASCII comma.
:::

### reg (address and length pairs)

The physical address range of the device (base and size), interpreted together with `#address-cells` and `#size-cells`.

```
gmac1: ethernet@fe010000 {
    reg = <0x0 0xfe010000 0x0 0x10000>;
}
```

### #address-cells and #size-cells (integers)

Set in a parent node; they say how the `reg` properties of its children are read. General form of `reg`:

```
reg = <[address1] [length1] [address2] [length2] ...>;
```

- `[addressN]`: the start address. It takes as many 32-bit cells as the parent's `#address-cells`: 1 means one 32-bit cell, 2 means two cells for a 64-bit address.
- `[lengthN]`: the size, in as many cells as the parent's `#size-cells`. One address-length pair can therefore take 2, 3, 4 or more cells.

A register block at `0x03F02000`, `0x1000` bytes long, with a parent that sets `#address-cells = <1>` and `#size-cells = <1>`:

```
reg = <0x03F02000 0x1000>;
```

With a 64-bit address, `#address-cells = <2>` and `#size-cells = <1>`, address `0x00000001 0x03F02000` and size `0x1000`:

```
reg = <0x00000001 0x03F02000 0x1000>;
```

Example (as on the wiki; the comment in `cpu@0` is missing its opening `/*`):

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

`cpu@0` follows `cpus` (2 address cells, 0 size cells): address `0x0`, no size. `ethernet@fe010000` follows the root (2 and 2): address `0xfe010000`, size `0x10000`.

### status (string)

The most common device tree change is turning a node on or off with `status`. Values:

- `"okay"`: the device is usable.
- `"disabled"`: the device is not usable now but may become usable later (for example a hot-plug device after its driver loads or the configuration changes).
- `"fail"`: the device is not usable, has detected errors and is unlikely to become usable (hardware fault or serious error).
- `"fail-sss"`: like `"fail"`; `sss` gives details of the error.

`okay` and `disabled` are the ones normally used:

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

The second node disables headset detection: without the expansion board it must be off, or a headset is detected as plugged in.

### device_type (string)

Normally used only in `cpu` and `memory` nodes, set to `"cpu"` or `"memory"`.

```
device_type = "cpu";
```

### Custom properties

Custom properties must not clash with standard ones and should have clear names.

```
/ {
   my_custom_node { /* 自定节点 */
       compatible = "myvendor,my-custom-device"; /* 兼容性属性 */
       my_custom_property = <1>; /* 自定义属性，假设为整数类型 */
       my_custom_string_property = "My custom value"; /* 自定义字符串属性 */
   };
};
```

## Exercises

- [ ] Change the device tree so the red LED on the TaishanPi 1M blinks once a second, the blue one every two seconds and the green one every three seconds.
- [ ] Disable the three user LEDs in the device tree.
- [ ] Disable and enable HDMI output in the device tree.
- [ ] Disable Ethernet so the debug UART stops printing logs about the missing Ethernet port.
- [ ] Change the debug UART baud rate from 1500000 to 115200.
- [ ] Change the IR remote key values.
