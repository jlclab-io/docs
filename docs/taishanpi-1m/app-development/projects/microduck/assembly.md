---
title: MicroDuck assembly
sidebar_label: Assembly
description: The 24 assembly steps of the MicroDuck robot, with screw counts, following the XgoDuck assembly drawings.
---

# MicroDuck assembly

Applies to: the MicroDuck robot hardware. From the LCKFB wiki: [Structure assembly](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html).

The assembly steps and drawings of this chapter come from the public XgoDuck hardware documentation, [github.com/LuwuDynamics/xgoduck_hardware](https://github.com/LuwuDynamics/xgoduck_hardware). The drawings are copyright Luwu Dynamics and the repository has no formal license, so they are not copied here. Follow each step with its drawing on the [LCKFB wiki page](https://wiki.lckfb.com/zh-hans/tspi-rk3566/project-case/microduck/assembly-structure.html) or in the XgoDuck repository.

The steps refer to servos by ID. Learn the ID positions first; the table is on [Servo ID assignment](./servo-ids.md). Left and right are the robot's own left and right.

Unless stated otherwise, "M2 x 6" below means an M2 x 6 countersunk self-tapping screw.

| Step | What to do | Screws |
|---|---|---|
| 1. Remove secondary servo horns | Keep the secondary horns on ID30 and ID31; on ID10, ID20 and ID32 removal is optional. Remove the secondary horn from all other servos. Do not remove the output shaft. The secondary horn is the one that turns with no torque felt; the main horn resists with torque and makes a sound when turned. | None |
| 2. Bottom servos and connecting plate | Route the cables in the direction of the arrows. Leave the holes circled in red without screws for now. | M2 x 6: 6 |
| 3. Base bracket | | M2 x 6: 4 |
| 4. Side brackets and bearings | | M2 x 6: 8 |
| 5. Leg servo connection | Connect the cables first, then fix the servos. | M2 x 6: 4 |
| 6. Leg connecting plates | | M2 x 6: 8 |
| 7. Left and right leg servo assemblies | Watch left and right; check the servo IDs and their mounting direction against the drawing. | M2 x 6: 8 |
| 8. Leg links | | M2 x 6: 4 |
| 9. Foot servo connection | Connect the cables of ID23 and ID24 first, then mount and fix them. | M2 x 6: 2 |
| 10. Feet | Tell the left and right foot apart; watch the bearing sizes and screw types. | Left drawing: M2 x 6: 4. Right drawing: M2.3 x 8 self-tapping screws (count not given) |
| 11. Upper leg brackets | | M2 x 6: 4 |
| 12. Legs to base | Connect the cables first, then mount the legs on the base. | M2 x 6: 4 |
| 13. Leg side plates | | M2.3 x 4 flat-head self-tapping: 2, plus the screws supplied with the servo secondary horns |
| 14. TPU foot pads | Watch the direction of the TPU pads. Drive the self-tapping screws through the pad from below. | Left leg M2 x 6: 4; right leg M2 x 6: 4 |
| 15. ID32 servo bracket | Connect the cables first, then mount the bracket. | M2 x 6: 4 |
| 16. ID33 servo bracket | Connect the bottom cables first, then assemble the bracket and bearings. | M2 x 6: 4 |
| 17. Connect ID32 and ID33 | | M2 x 6: 4 |
| 18. ID34 servo and shell | Route the cables as shown in the drawing. | M2 x 6: 4 |
| 19. Shell to brackets | | M2 x 6: 4 (left drawing) and 3 (right drawing) |
| 20. Soft pad | Fix the soft pad at the position of the arrow with double-sided tape. | Double-sided tape |
| 21. ID30 and ID31 | Mount on both sides. | M2 x 6: 16 |
| 22. Battery holder and circuit boards | See the photos below. | M2 x 6: 4. On the left and right of the PCB: M3 x 16 pan-head machine screws: 2. Below, at the yellow arrows: M3 x 8 pan-head machine screws: 2 |
| 23. Upper bracket | | M2 x 6: 4 |
| 24. Join upper and lower assemblies | Fix both sides; the count is per side. | M2 x 6: 4 per side |

## Step 22 photos

These photos of the TaishanPi replica come from the LCKFB wiki.

![Battery holder: the yellow arrows mark where the battery holder is mounted to the body](/img/taishanpi-1m/projects/microduck/assembly-1.webp)

![TaishanPi 1M and expansion board mounted on the body with brass standoffs, seen from above](/img/taishanpi-1m/projects/microduck/assembly-2.webp)

![Circuit board stack seen from below, with arrows marking the screw positions; the yellow arrows are the M3 x 8 screws](/img/taishanpi-1m/projects/microduck/assembly-3.webp)

The LCKFB wiki has further photos of the board mounting from the left, right and top.

:::note
The parts list on [Bill of materials](./materials.md) has M2.3 x 8 pan-head screws and M3 x 16 machine screws only; steps 13 and 22 also call for M2.3 x 4 and M3 x 8 screws. The wiki does not explain this; check the kit contents.
:::
