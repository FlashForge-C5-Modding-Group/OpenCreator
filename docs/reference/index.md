---
description: "How OpenCreator works on the Creator 5 and 5 Pro: architecture, printer features, calibration, plugins and MCU firmware."
---

# Technical reference

This section explains how OpenCreator works on the Creator 5 and Creator 5
Pro. It covers both everyday printer features and the implementation details
needed to change the firmware safely.

| Page or section | What it covers |
| --- | --- |
| [Architecture](architecture/index.md) | The Linux host, four MCU boards, filesystem and boot sequence, interfaces, firmware updates and MCLib motor control |
| [Printer features](printer-features/index.md) | Setup, menus, calibration, camera, timelapse, sensors, networking, dryer and utility macros |
| [Print workflow](print-workflow/index.md) | Automatic print-start parameters, tool preparation, bed mesh and purge sequence, stop/cancel behavior, and notower |
| [VFA compensation](vfa-compensation/index.md) | Stock and OpenCreator VFA calibration, commands, saved correction tables and behavior while printing |
| [Quieter motors](motor-noise/index.md) | Step interpolation, ripple correction, accelerometer measurements and phase-stepping background |
| [Plugins](plugins/index.md) | Installing and managing plugins, the plugin catalog, and writing or integrating a plugin |
| [MCU development](mcu-development/index.md) | Board source layout, building and testing firmware, flashing, and the shared extruder's pins |
| [Early boot](early-boot.md) | The update-resistant boot hook, recovery USB stick, boot logs and support bundle |
| [Project layout](project-layout.md) | The repositories, their responsibilities, release process and contribution entry points |

For installation and first use, start with
[Getting started](../getting-started/index.md). For project status, releases
and contribution instructions, see [Project](../project/index.md).
