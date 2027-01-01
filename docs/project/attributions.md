---
description: "The open-source projects OpenCreator is built on, including Klipper, Kalico, AFC and HappyScreen, with their licenses."
---

# Attributions to OpenSource Projects:
We've used some open source projects, here's the ones we've used, this isn't fully finished.

| Project | Use | License |
|---|---|---|
| Klipper | MCU & Motor Control / Control | [GPLv3](https://github.com/klipper3d/klipper?tab=GPL-3.0-1-ov-file) |
| Kalico | Same as Klipper | [GPLv3](https://github.com/KalicoCrew/kalico) |
| AFC | Toolchanger and Filament Setting | [GPLv3](https://github.com/AFCProject/AFC-Klipper-Add-On?tab=GPL-3.0-1-ov-file) |
| OpenCubic | Custom firmware for the Anycubic ACE, reads more brands' spool tags | [Free to use, flash tool MIT](https://github.com/Jupsi/OpenCubic#license) |
| HappyScreen | Touchscreen, based on GrumpyScreen | [GPLv3](https://github.com/FlashForge-C5-Modding-Group/HappyScreen) |
| GrumpyScreen | Touchscreen, based on GuppyScreen | [GPLv3](https://github.com/pellcorp/grumpyscreen) |
| GuppyScreen | The touchscreen GrumpyScreen and HappyScreen come from | [GPLv3](https://github.com/ballaswag/guppyscreen) |
| Moonraker | API server for the web interfaces and slicers | [GPLv3](https://github.com/Arksine/moonraker) |
| Fluidd | Web interface | [GPLv3](https://github.com/fluidd-core/fluidd) |
| Mainsail | Web interface | [GPLv3](https://github.com/mainsail-crew/mainsail) |
| Moonraker Timelapse | Print timelapses | [GPLv3](https://github.com/mainsail-crew/moonraker-timelapse) |
| Zensical | Builds this documentation site | [MIT](https://github.com/zensical/zensical) |
| Material for MkDocs | The site's theme and template overrides | [MIT](https://github.com/squidfunk/mkdocs-material) |
| CleanFFC5P | A cleanup script for removing old G-Code, mods, and similar things | [MIT](https://github.com/d3dorsett/CleanFlashforgeCreator5Pro?tab=MIT-1-ov-file) |
| HelixScreen | Optional screen which some people may like better than Grumpy | [GPLv3](https://github.com/prestonbrown/helixscreen?tab=GPL-3.0-1-ov-file) |
| LVGL | The installer's touchscreen app | [MIT](https://github.com/lvgl/lvgl) |
| MaskMesh | Shape-aware adaptive bed mesh | [MIT](https://github.com/SartorialGrunt0/maskmesh?tab=MIT-1-ov-file) |

Also used, each under its own license:

- **Klipper Adaptive Meshing and Purging (KAMP)**: the line purge, smart park and settings macros in
  `KAMP_LiTE/` are adapted from [it](https://github.com/kyleisah/Klipper-Adaptive-Meshing-Purging).
- **Entware**: the package manager the installer sets up on the printer, for git, curl, gcc, socat
  and Python.
- **nginx**: serves the web interface on the printer.

We've also used a non open source project, which should be.<br>
FlashForge's MCU and Touchscreen research was done.

## Research and inspiration

Work we learned from without using its code:

- **Prusa Research, phase stepping** ([blog post](https://blog.prusa3d.com/phase-stepping-how-we-busted-vibrations-and-improved-print-quality-on-the-xl-printer-with-just-a-firmware-update_94793),
  [help article](https://help.prusa3d.com/article/phase-stepping_673616),
  [Prusa-Firmware-Buddy](https://github.com/prusa3d/Prusa-Firmware-Buddy), GPLv3).
  Their finding that each stepper motor has its own ripple, and that a per-motor correction calibrated with
  the toolhead accelerometer on diagonal moves can cancel most of it, is the idea behind
  [Quieter motors](../reference/motor-noise/index.md). Our version runs on the Creator 5's own motor control (MCLib) rather than
  Trinamic drivers, keeps Klipper's steps, and calibrates a correction per speed; see that page for how it
  differs.

## Current Contributions

- @ano.space --- MCU Firmware, some Klippy bugfixes
- @cartri --- Klippy Modules and MCU modifications

## Special Thanks

- **GuppyScreen** by ballaswag and **GrumpyScreen** by pellcorp --- a big thank you: without them there would be no
  [HappyScreen](../happyscreen/index.md#thank-you-guppyscreen-and-grumpyscreen).
- @pappicio0000 --- first outside tester, and the first to test OpenCreator on the Creator 5 (non-Pro).
- @ChrisBBaken4536 --- another tester, and first to mess around on older firmwares, and sacrificed a nozzle (RIP).
- @Null__f --- another tester which found some small bugs.
- @spmomeiette --- another tester which found small critiques.
- @Qba$ --- another tester, added support for rk3318.
- @hanabiratachi --- fixing display flickering.
- @luto_6336 --- grumpyscreen into polish.
- k-labs --- testing.
- @ni --- discovered the 256 MB Creator 5 units and researched their memory freezes, which led to the
  [256 MB printers](../getting-started/installation-and-safety/256mb-printers.md) support.

### There were both human and AI use.
