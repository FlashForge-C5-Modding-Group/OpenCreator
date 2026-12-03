# Making the configs yours

OpenCreator's configs are plain Klipper config files, and you're free to change
them. Updates merge into them instead of overwriting them, so your changes stay.
This page shows where they are, how updates treat your edits, and the easiest
way to keep your own settings separate. How the config tree is laid out on the
printer is in [Printer layout](../reference/architecture/printer-layout.md#the-config-tree).

## Where the configs are

=== "Printer (SoC)"

    `/usr/data/opencreator/klipper/config`

=== "Tunneled (SBC)"

    `~/printer_data/config` on the SBC.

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
| `printer.misc.cfg` | The [switch](toggle-features.md) macros and `C5_MISC`, the doors, `BEEP` and the tunes, the first-time setup dialog and `C5_SCREWS_TILT` |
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
| `ace/ace-pro.cfg`, `ace/ace-2-pro.cfg`, `ace/ace-macros.cfg` | ACE Pro and ACE 2 Pro, off until you uncomment their include in `printer.cfg` (see [ACE](ace.md)) |
| `KAMP_LiTE/*.cfg` | KAMP: adaptive mesh, purge line and smart park |
| `mainsail.cfg` | Mainsail's client macros (pause, resume, cancel) |
| `grumpyscreen.cfg` | GrumpyScreen's settings, when GrumpyScreen is installed |

The installer and the printer write a few files themselves:

| File | Written by |
| --- | --- |
| `printer.model.cfg` | `10-klipper.sh` at every boot, from the printer model. On a Creator 5 Pro it includes `printer.pro.cfg` |
| `printer.accessory.*.cfg` | The installer, for accessories it finds (for example the VDS dryer) |
| `c5_misc_variables.cfg` | Klipper: the switch states, the first-time setup step and the purge wipe pad |
| `AFC/AFC.var.*` | AFC's state |
| `timelapse*.cfg`, `printer.kalico_mpc*.cfg`, `plugins/` | Optional parts and plugins, included only when they exist |
| `support.zip` | `support-zip.sh`, when you ask for one (see [Getting help](index.md#getting-help)) |

Leave these alone.

Two config files aren't Klipper configs and aren't merged by updates:
`moonraker.conf` and `camera.conf` (which camera streamer runs, read at boot;
see [Camera streamer](../reference/printer-features.md#camera-streamer-experimental-option)).
What's in them is yours to keep up to date.

## How updates treat your changes

Every `.cfg` file OpenCreator ships is a template, subfolders included. When an
update brings a new version, the updater merges it into your copy:

- **Your edits stay**, unless the update changed the very same lines.
- **Your calibration stays.** The `SAVE_CONFIG` block (input shaper, PID,
  meshes, skew) is never merged, only carried along.
- **Same lines changed on both sides:** your file is left exactly as it is, and
  the merged version, with `<<<<<<<` markers, is put next to it as
  `<file>.conflict`. See [Resolving a conflict](#resolving-a-conflict).
- **A file you deleted** is installed again as the shipped template at the
  next update.
- **Windows line endings** still merge; the file is written back with plain
  line endings.

Files that aren't templates, like a file you create, are never touched by
updates.

When it happens:

=== "Printer (SoC)"

    The updater checks the opencreator-fs checkout every 60 seconds. When you
    update **opencreator** in Fluidd or Mainsail, the new configs are merged
    within a minute. Log: `/tmp/opencreator-updater.log`.

=== "Tunneled (SBC)"

    Once, each time Moonraker's update manager pulls opencreator-tunnel. Log:
    `journalctl -u opencreator-updater`.

The updater doesn't restart Klipper. After an update, restart Klipper to load
the new configs. How the updater works inside is in
[Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#the-updater).

### Urgent updates

A few fixes can't wait for a hand-merged file, for example a macro one file
calls and another defines. An update marked urgent takes the new template for
a file that would otherwise conflict:

- Your copy is saved beside it as `<file>.mine`.
- Your `SAVE_CONFIG` block is put into the new file, so calibration stays.

Copy any of your own changes back from `<file>.mine`, then restart Klipper.

### Other files the updater leaves

| File | Meaning |
| --- | --- |
| `<file>.conflict` | An update waiting for you to merge it by hand |
| `<file>.mine` | Your copy, replaced by an urgent update |
| `<file>.before-save-fix` | Your file before the updater removed an extra `SAVE_CONFIG` block. It keeps the last block, the printer's calibration |
| `.opencreator-updater/` | The updater's own state: the last template it applied for each file (`base/`), the last applied commit and the last MCU firmware flashed |

## The easy way: your own config file

Instead of editing the shipped files, put your changes in a file of your own.
Klipper reads a section that appears twice as one, and the value it reads last
wins, so a file included at the end overrides the shipped values without
changing them. Updates then never conflict with your settings.

1. Create `my-printer.cfg` in the config folder. Any name works that isn't one of
   OpenCreator's files.
2. In `printer.cfg`, add an include just above the `SAVE_CONFIG` block (the
   `#*# <---------------------- SAVE_CONFIG ---------------------->` line).
   If you have plugins installed, `oc-plugin` has already put
   `[include plugins/*.cfg]` there; add yours below it:

    ```ini
    [include plugins/*.cfg]
    [include my-printer.cfg]
    ```

3. Put the options you want to change in `my-printer.cfg`, under their section
   name, and restart Klipper.

Only the options you list change; everything else keeps the shipped value. For
example:

```ini
# my-printer.cfg

# Slower final approach into the docks
[creator5_toolchanger]
dock_approach_speed: 80

# Soak the bed longer, and leave it a little higher at print end
[creator5_toolchanger]
bed_soak_minutes: 5
lower_bed_z: 240

# A coarser, faster bed mesh (10 x 10 shipped)
[bed_mesh]
probe_count: 7, 7

# Your own macro
[gcode_macro PARK_FRONT]
description: Park the toolhead at the front
gcode:
    G90
    G1 X130 Y10 F12000
```

A macro you define again here replaces the shipped one, since its `gcode` is just
another option. To see which value Klipper actually used, open
`http://<printer-ip>:7125/printer/objects/query?configfile=settings` in a
browser, or check the config dump near the top of `printer.log` after a restart.

!!! warning "Leave calibration to SAVE_CONFIG"
    Don't put values that calibration saves, like input shaper, PID, the bed
    mesh or the probe `z_offset`, in your own file. `SAVE_CONFIG` refuses to save
    an option whose value comes from an included file. Run the calibration and
    let `SAVE_CONFIG` store the result at the bottom of `printer.cfg`.

!!! note
    You can't remove a section from another file this way, only change its
    options. To turn a section off, comment it out where it is. Updates keep
    that edit like any other.

## Editing the shipped files

Editing a template directly is fine too. Updates keep your change unless they
change the same lines. It's the better choice for small fixes in place, like
commenting out a line, where an override file can't help.

## Resolving a conflict

When an update and your edit changed the same lines, the updater leaves your
file alone and writes `<file>.conflict` next to it. Your printer keeps running on
your version; only that file's update is waiting. Kalico and MCU firmware
updates don't wait for it. The updater's log is
`/tmp/opencreator-updater.log` on the printer.

1. Open `<file>.conflict`. Each conflict shows your version (`current`) and the
   update's (`latest`):

    ```text
    <<<<<<< current
    dock_approach_speed: 80
    =======
    dock_approach_speed: 90
    >>>>>>> latest
    ```

2. Keep the lines you want, delete the other side and the three marker lines.
3. Copy the result over the original file, delete the `.conflict` file, and
   restart Klipper.

The updater tries again when the file changes or the next update comes in.
The next update merges from there. Moving your changes to your own file
(above) stops them from conflicting again.

## Going back

- **One option:** delete it from your own file, or put the shipped value back.
- **A whole file:** the last template the updater applied is kept in
  `.opencreator-updater/base/<file>`. Copy it over your file to get the shipped
  version back. Deleting the file works too: the next update installs the
  template again.
- **A switch:** switches aren't in the config files; flick them back, see
  [How to toggle features](toggle-features.md).
- **Everything:** *Restore backup* in the [OpenCreator Installer](../getting-started/installer.md),
  if you made a backup when you installed.

Keep a copy of `my-printer.cfg` somewhere safe. It's all you need to set a fresh
install up the way you like it. A USB reinstall keeps your existing configs, and
the updater merges them from there.
