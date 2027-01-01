---
full_title: "Creator 5 Klipper config files"
description: Where OpenCreator's Klipper configuration lives and what each shipped and generated file contains.
---

# Making the configs yours

OpenCreator's configs are plain Klipper config files, and you're free to change
them. Updates merge into them instead of overwriting them, so your changes stay.
How the config tree is laid out on the printer is in
[Printer layout](../../reference/architecture/printer-layout.md#the-config-tree).

| Page | What it covers |
| --- | --- |
| [Updates and conflicts](updates.md) | Three-way merges, urgent updates, conflict files, and restoring shipped files |
| [Your own overrides](overrides.md) | Keeping your Klipper and Moonraker settings in the `custom` folder, moving your changes there, and editing shipped templates directly |

## Where the configs are

=== "Printer (SoC)"

    `/usr/data/opencreator/klipper/config`

=== "Tunneled (SBC)"

    `~/printer_data/config` on the SBC. Once [linked](../rpi-klipper/link.md#keeping-the-settings-the-same), your
    changes there are copied to the printer's own config too, so change them on the SBC.

Open them in the web UI: **Configuration** (the `{…}` icon) in Fluidd, or
**Machine** in Mainsail. Edit a file there, then press **Save & Restart** so
Klipper loads it. A Klipper restart is all it takes; you don't need to reboot.

## What's in each file

`printer.cfg` is the one Klipper reads. It includes the rest:

| File | What it holds |
| --- | --- |
| `printer.cfg` | The includes, the extruder's TMC2209 settings and, at the bottom, the `SAVE_CONFIG` block with your calibration. The ACE includes are here too, commented out until you turn one on |
| `printer.base.cfg` | The printer itself: MCUs, steppers, heaters and fans. It includes the filament, probe, mesh, vibration, toolchanger, misc, accessory, AFC and model files |
| `printer.creator5.cfg` | The toolchanger (`[creator5_toolchanger]`): dock positions, toolchange speeds, purge and flow test settings, the switch defaults, and the print macros: `C5_PRINT_START`, `C5_PRINT_STOP`, `CANCEL_PRINT`, notower, the calibrations and baby stepping |
| `printer.misc.cfg` | The [switch](../toggle-features/index.md) macros and `C5_MISC`, the doors, `BEEP` and the tunes, the first-time setup dialog and `C5_SCREWS_TILT` |
| `printer.macro.cfg` | `M106`/`M107`/`M191`, `CALIBRATE_INPUT_SHAPER_GRAPH`, PID calibration, the touchscreen menus (load, dock calibration, offsets, level, shaper and VFA) and test macros |
| `printer.filament.cfg` | The filament wheel (clog) sensors and the filament load macros |
| `printer.probe.cfg`, `printer.mesh.cfg` | The probe and the bed mesh |
| `printer.vibration.cfg` | The accelerometer and input shaper |
| `printer.motor.cfg` | The tool lock motor |
| `printer.pro.cfg` | Creator 5 Pro only: chamber heater and fans. Included through `printer.model.cfg` |
| `printer.mpc.cfg` | Kalico MPC helpers (`M109`, `M190`, `C5_MPC_CALIBRATE`) |
| `printer.power_loss_recovery.cfg` | Power loss recovery and its resume prompt |
| `printer.dryer.cfg` | The VDS filament dryer. Only loaded when `printer.accessory.dryer.cfg` includes it |
| `printer.override.cfg` | Shared pins and sections other files need first |
| `AFC/AFC.cfg`, `printer.afc-standalone.cfg` | AFC, lanes and tools |
| `ace/ace-pro.cfg`, `ace/ace-2-pro.cfg`, `ace/ace-macros.cfg` | ACE Pro and ACE 2 Pro, off until you uncomment their include in `printer.cfg` (see [ACE](../ace/index.md)) |
| `KAMP_LiTE/*.cfg` | KAMP: adaptive mesh, purge line and smart park |
| `mainsail.cfg` | Mainsail's client macros (pause, resume, cancel) |
| `happyscreen.cfg` | HappyScreen's settings, used when HappyScreen is the touchscreen |
| `grumpyscreen.cfg` | GrumpyScreen's settings, used when GrumpyScreen is the touchscreen |

## Files written by the printer

The installer and the printer write a few files themselves:

| File | Written by |
| --- | --- |
| `printer.model.cfg` | `10-klipper.sh` at every boot, from the printer model. On a Creator 5 Pro it includes `printer.pro.cfg` |
| `printer.accessory.*.cfg` | The installer, for accessories it finds (for example the VDS dryer) |
| `c5_misc_variables.cfg` | Klipper: the switch states, the first-time setup step and the purge wipe pad |
| `AFC/AFC.var.*` | AFC's state |
| `timelapse*.cfg`, `printer.kalico_mpc*.cfg`, `plugins/` | Optional parts and plugins, included only when they exist |
| `support.zip` | `support-zip.sh`, when you ask for one (see [Getting help](../support.md#getting-help)) |

Leave these alone. The `custom` folder is the opposite: it's yours, and
OpenCreator only makes it (see [Your own overrides](overrides.md)).

Two config files aren't Klipper configs and aren't merged by updates:
`moonraker.conf` and `camera.conf` (which camera streamer runs, read at boot;
see [Camera streamer](../../reference/printer-features/camera-and-timelapse.md#camera-streamer-experimental-option)).
What's in them is yours to keep up to date.
