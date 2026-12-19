---
title: Device tree syntax
sidebar_label: Device tree syntax
description: Device tree versions, comments, includes, nodes, labels, aliases and the common properties, with exercises.
---

# Device tree syntax

**Applies to:** vendor Linux SDK on a Linux build host · **Source:** [LCKFB wiki: Part 4: Linux device tree](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/fat-little-cell-phone/device-tree.html)

Second page of part 4 of the [Linux phone project](../index.md) for the JLCLab TaishanPi 1M. The first page, [Linux device tree basics](./index.md), covers the file structure and the dtc compiler used in the examples below.

A device tree is made of nodes and properties. A node is a logical unit of the hardware: a complex part such as a CPU or a simple one such as an I/O port. Properties belong to a node and describe it. Different nodes carry different sets of properties.

## Version

`/dts-v1/;` declares the syntax version and is normally the first line of a DTS. Without it, dtc may misread the file, causing build errors or a device tree that fails to load.

```
/dts-v1/; // device tree file version (v1)
```

## Comments

As in C:

```
/* this is a comment */
// this is a comment
```

## Include files

There are two ways to include a `.dtsi`.

### Method 1: device tree syntax

```
/include/ "xxxx.dtsi" // xxxx is the name of the file to include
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
/include/ "device_tree.dtsi"  // include the header file above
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
#include "xxxx.dtsi" // xxxx is the name of the dtsi file to include
or
#include "xxxx.h" // xxxx is the name of the .h file to include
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
#include "device_tree.h" // include the header file above
/{
        model = LCKFB;
};
```

Create `device_tree.dts`:

```
/dts-v1/;
#include "device_tree.dtsi"  // include the header file above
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
/dts-v1/; // device tree file version (v1)

/ {// start of the root node
    /* This is the root node, the base of the whole device tree.
       Global properties and more child nodes can be defined here. */
}; // end of the root node
```

### Child nodes

A child node has:

- **a node name and an optional unit address**: the name of the device or function; the unit address identifies an instance or resource (memory address, device ID).
- **braces** `{}` around its properties and children.
- **properties**: a name and a value (number, string, array), joined with `=`.
- **child nodes**, which can have properties and children of their own.

```
label: node-name[@unit-address] { // "label:" and "@unit-address" are optional
    child-node-1 {
        child-of-child-node-1 {
        };
    };

    child-node-2 {
    };
};
```

Example:

```
/dts-v1/;  // device tree syntax version

/ {  // root node
    node1 {  // first child node
        child_node {  // child node of node1
            // empty node, no properties or child nodes
        };
    };

    node2 {  // second child node
        // empty node, no properties or child nodes
    };
};
```

### Node naming

These apply to all nodes except the root, whose name is always `/`.

**Descriptive names (convention).** The name should say what hardware or function the node represents.

```
/dts-v1/;
/ {
    // serial device
    serial {
    };

    // I2C controller and devices
    i2c {
    };

    // USB controller
    usb {
    };
}
```

**Lowercase, underscore or hyphen (convention).** The vendor examples use lowercase only. Separate words with `_` or `-`.

```
/dts-v1/;
/ {
    serial_port {// the name says this is a serial port
    };
    gpio-controller {// the name says this is a GPIO controller
    };
}
```

**Follow existing conventions (convention).** If the hardware is already described somewhere, copy the vendor's naming instead of inventing one:

```
// binding documents
SDK/kernel/Documentation/devicetree/bindings
// 64-bit device trees
SDK/linux/kernel/arch/arm64/boot/dts
// 32-bit device trees
SDK/linux/kernel/arch/arm/boot/dts
```

**No special characters (rule).** Spaces, `.`, `/`, `\` and similar characters in a name can cause a build error. This example fails:

```
/dts-v1/;

/{
        node1\1{ // this name contains a special character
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
        node1{ // same node name
                child_node{
                };
        };
        node1{// same node name
        };
};
```

The same name at different levels is fine; this compiles:

```
/dts-v1/;

/{
        node1{
                child_node{// same node name
                };
        };
        node2{
                child_node{// same node name
                };
        };
};
```

**Address and type (optional).** A name can include the address of the hardware, for example `i2c@1c2c0000` for an I2C controller at `1c2c0000`. This address is only for readability and to avoid name clashes; the real register address is set by the `reg` property (below).

```
/dts-v1/;

/ {
    // serial device example, different address
    serial@80000000 {
    };
    // serial device example, different address
    serial@90000000 {
    };
    // I2C controller and device example
    i2c@91000000 {
    };
    // USB controller example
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
    // serial device example, different address, uart1 is the label
    uart1: serial@80000000 {
        node_add1{
        };
    };
    // serial device example, different address, uart2 is the label
    uart2: serial@90000000 {
    };
    // I2C controller and device example, i2c1 is the label
    i2c1: i2c@91000000 {
    };
    // USB controller example, USB is the label
    usb1: usb@92000000 {
    };
};

&uart1{ // append a node to serial@80000000 by referencing its label; nothing is overwritten.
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
// define aliases with aliases
aliases{
    // everything in here is an alias
    [alias]=[label]
    [alias]=[node path]
};
```

```
/dts-v1/;

/ {
    // alias definitions
    aliases {
        uart1 = &uart1; // alias uart1 points to the device node labelled uart1
        uart2 = &uart2; // alias uart2 points to the device node labelled uart2
        uart3 = "/serial@10000000"; // alias uart3 points to the device node at path /serial@10000000; / is the root
    };

    // serial device example, different address, uart1 is the label
    uart1: serial@80000000 {
        // serial device configuration goes here
    };

    // serial device example, different address, uart2 is the label
    uart2: serial@90000000 {
        // serial device configuration goes here
    };

    // serial device example, different address, uart3 is the label, defined by path
    serial@10000000 {
        // serial device configuration goes here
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
    compatible = "rockchip_headset", "rockchip_headset2";
};
```

The headset detection driver `kernel/drivers/headset_observe/rockchip_headset_core.c` matches on `"rockchip_headset"`:

```
.......
static const struct of_device_id rockchip_headset_of_match[] = {
    { .compatible = "rockchip_headset", },  // match entry: compatible string matching the device tree above
    {},                                     // end marker
};
MODULE_DEVICE_TABLE(of, rockchip_headset_of_match);  // match table for the kernel

static struct platform_driver rockchip_headset_driver = {
    .probe  = rockchip_headset_probe,   // probe function
    .remove = rockchip_headset_remove,  // remove function
    .resume = rockchip_headset_resume,  // resume function
    .suspend =  rockchip_headset_suspend, // suspend function
    .driver = {
        .name   = "rockchip_headset",   // device name
        .owner  = THIS_MODULE,          // owning module
        .of_match_table = of_match_ptr(rockchip_headset_of_match),  // device tree match table
    },
};
.........
```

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

Example:

```
/ {
    #address-cells = <2>;
    #size-cells = <2>;
    cpus {
        #address-cells = <2>;
        #size-cells = <0>;
        cpu0: cpu@0 {
            /*
            governed by the cpus node
            #address-cells = <2>;
            #size-cells = <0>;
            so the address is 0x0 and the size is 0x0
            */
            reg = <0x0 0x0>;
        };
    };
    gmac1: ethernet@fe010000 {
        /*
        governed by the root node
        #address-cells = <2>;
        #size-cells = <2>;
        so the address is 0xfe010000 and the size is 0x10000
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
// user RGB LED
&leds {
    status = "okay";
};
// headset detection: disable without the expansion board, otherwise a headset is detected as plugged in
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
   my_custom_node { /* custom node */
       compatible = "myvendor,my-custom-device"; /* compatible property */
       my_custom_property = <1>; /* custom property, an integer here */
       my_custom_string_property = "My custom value"; /* custom string property */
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
