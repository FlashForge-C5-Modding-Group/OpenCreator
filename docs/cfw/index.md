---
full_title: "Klipper custom firmware for the Creator 5 and 5 Pro"
description: The OpenCreator CFW software stack, its major components, and how updates keep firmware and configuration together.
---

# OpenCreator CFW

OpenCreator full custom firmware, or CFW, is the deeper Creator 5 integration
effort. It aims to make the printer's host software, MCU behavior, toolchanging,
and configuration maintainable as one community-developed stack. The goal is more features
and more stable software overall compared to stock.
CFW is in public beta ([what's new in Beta 2](../beta-2.md)); get the [latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest). The mostly stock alternative is
[OpenCreator Legacy](../legacy/index.md).

The work is split between
[kalico](https://github.com/FlashForge-C5-Modding-Group/kalico) for
Klipper and MCU integration (it replaces klipper-c5, which is archived), and
[opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs)
for printer files, configuration, and installation helpers.

| Page | What it covers |
| --- | --- |
| [Feature status](status.md) | The support goals and current state of the newer CFW path |
| [Touchscreen](touchscreen.md) | Choosing and switching between HappyScreen, GrumpyScreen and HelixScreen |
| [Commands and support](support.md) | Printer-side SSH commands, support bundles and common messages |
| [AFC commands](afc-commands.md) | Fix a wrong loaded status, load and unload filament, clear AFC errors |
| [Full feature set](cfwfeatures.md) | The detailed implementation and status list |

For configuration, filament hardware and host choices, see
[Making the configs yours](configs-guide/index.md),
[ACE Pro and ACE 2 Pro](ace/index.md) and
[OpenCreator for SBC](rpi-klipper/index.md).

## What's on the printer

OpenCreator CFW replaces FlashForge's printer software with a standard
Klipper-style stack. The [Architecture](../reference/architecture/index.md) section covers
each part in depth.

| Part | What it is | More |
| --- | --- | --- |
| Kalico | The Klipper host, plus OpenCreator's Creator 5 modules (toolchanger, motor control, dryer, power loss recovery) | [Interfaces](../reference/architecture/interfaces.md#kalicos-creator-5-modules) |
| MCU firmware | Kalico firmware on all four boards: mainboard, eBoard, heaterBoard and levelBoard | [Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#mcu-firmware) |
| Moonraker, Fluidd, Mainsail | The API and web UIs, mainstream versions with an OpenCreator theme | [Interfaces](../reference/architecture/interfaces.md#klipper-moonraker-and-the-web-ui) |
| Touchscreen | HappyScreen, GrumpyScreen or HelixScreen, one at a time | [Touchscreen](touchscreen.md) and [Interfaces](../reference/architecture/interfaces.md#touchscreen) |
| Startup scripts | Bring up the clock, SFTP, USB, the MCUs, Klipper, Moonraker, the camera and the screen at boot | [Boot and services](../reference/architecture/boot-and-services.md#startup-scripts) |
| Configs | Plain Klipper configs in `/usr/data/opencreator/klipper/config`, merged on update | [Making the configs yours](configs-guide/index.md) |
| Updater | Keeps configs, startup files, Kalico and MCU firmware current | [Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#the-updater) |
| Plugins | Optional add-ons, installed with `oc-plugin` | [Plugins](../reference/plugins/index.md) |

!!! warning "Some of these are heavily changed"
    Our Kalico and several other parts are forks, changed to work on the
    Creator 5. That includes the AFC modules and HappyScreen. Commands, settings
    and behaviour can differ from the originals, and their guides may not fully
    apply here. Use these docs first.

    Don't replace our versions with the original ones: the Creator 5 parts are
    missing there. If something breaks, [ask us](support.md#getting-help) and not
    the original projects, unless you see the same problem on their own version.
    Moonraker, Fluidd and Mainsail are not forked.

How it's installed is in [OpenCreator Installer](../getting-started/installer/index.md). What the
installer chose is recorded in `/usr/data/opencreator/install.json`: the
installer version, printer model, install mode, web UI, touchscreen, backup and
install time. A later install or update reads it to keep your choices.

## Updates

Updates come through Moonraker's update manager in Fluidd or Mainsail.
Updating **opencreator** pulls the newest opencreator-fs; within a minute the
updater on the printer then:

- merges the new config templates into your configs, keeping your edits and
  calibration (see [How updates treat your changes](configs-guide/updates.md#how-updates-treat-your-changes));
- updates OpenCreator's own files (startup scripts, Moonraker components,
  Fluidd layout, plugin manager);
- brings Kalico to the newest commit of its branch, unless a print is running;
- flashes the MCU boards live when their firmware changed, only once
  Moonraker confirms the printer is idle.

It doesn't restart Klipper. Restart Klipper after an update so the new
configs and code load. New startup scripts run from the next reboot.
Kalico, Moonraker, Mainsail and Fluidd also have their own entries in the
update manager, and each plugin adds one.
