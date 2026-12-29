---
description: Overriding OpenCreator's switches for one print, finding their saved state, and changing their defaults and the bed soak time.
---

# Per-print overrides and defaults

## For one print only

A switch applies to every print until you change it. To change print start
for a single job, add the setting to `C5_PRINT_START` in the slicer's start
G-code instead. A value there wins over the switch for that print only.

| Parameter | Overrides |
| --- | --- |
| `FLOW_CALIBRATION=0` or `1` | **flow_calibration** |
| `PURGE=0` or `1` | **purge** |
| `PURGE_LINE=0` or `1` | **purge_line** |
| `PURGE_LINE_ALL_TOOLS=0` or `1` | **purge_line_all_tools** |
| `BED_LEVELING=0` or `1` | **bed_leveling** |
| `PURGE_WIPE=0` or `1` | **purge_wipe**: the switch is set for the whole print and put back when it ends |
| `RUNOUT_DELAY=0` or `1` | **runout_delay**: the switch is set for the whole print and put back when it ends |
| `HOST_PRESSURE_ADVANCE=0` or `1` | **host_pressure_advance** (PA branch only) |
| `BUILDPLATE_CHECK=0` | Skips the build plate check (no switch) |
| `POOP=<grams>` | Turns on notower for a multi-tool print (no switch), see [Print workflow](../../reference/print-workflow/notower.md) |

For example, a print with no bucket purge and no purge line:

```
C5_PRINT_START TOOL=0 BED=60 HOTEND=220 PURGE=0 PURGE_LINE=0
```

!!! note
    Putting `C5_PRINT_START` in the start G-code replaces the one OpenCreator
    builds for you, which fills in each tool's material, the used tools and the
    idle temperatures from the file. Leave it out unless you need a per-print
    override, see [Slicer Configuration](../../getting-started/slicer-config/index.md).

## Where switches are stored

The switches are defined by Kalico's `[creator5_toolchanger]` (and, for the Pro
fan switch, `[heater_fan_throttled chamber_heat_fan]`). Their macros are in
`printer.misc.cfg`. Each switch's current value is saved as `c5_<switch>` (for
example `c5_purge_line`) in `c5_misc_variables.cfg` in the config folder, the
`[save_variables]` file. At startup a saved value wins over the default.

## Changing the defaults

A switch's default is only used until you change it the first time. Once a
value is saved in `c5_misc_variables.cfg`, the default is ignored. The defaults
are options in `printer.creator5.cfg` under `[creator5_toolchanger]`:

| Option | Shipped value |
| --- | --- |
| `flow_calibration_default` | True |
| `purge_default` | True |
| `purge_line_default` | True |
| `bed_leveling_default` | True |
| `bed_soak_default` | False |
| `clog_detection_default` | False |
| `lower_bed_on_end_default` | False |
| `dock_on_cancel_default` | True |
| `chamber_wait_default` | False |
| `park_carriage_on_end_default`, `purge_wipe_default`, `runout_delay_default`, `gentle_toolchange_default` | False (commented out, shown for reference) |

`purge_line_all_tools_default`, `quiet_mode_default` and `door_notify_default`
aren't in the shipped file; they default to False. The Pro chamber fan switch
uses `full_speed_default` in `printer.pro.cfg`.

You shouldn't need to change a default, since flicking the switch once does the
same and lasts. If you do, put it in a file in `custom/klipper/`, see
[Making the configs yours](../configs-guide/overrides.md#the-easy-way-the-custom-folder).
The switch names and their normal controls are listed in
[How to toggle features](index.md#switches).

## Bed soak time

The **bed_soak** switch only turns the soak on or off. How long it takes is set in
the config, in `[creator5_toolchanger]`:

| Option | Shipped value | What it does |
| --- | --- | --- |
| `bed_soak_minutes` | 2 | Minutes to wait once the bed is hot, 0 to 180. 0 means no wait |
| `bed_soak_min_temp` | 45 (not in the shipped file) | Below this bed target, in °C, the soak is skipped |

To change them, put them in a file in
[`custom/klipper/`](../configs-guide/overrides.md#the-easy-way-the-custom-folder)
and restart Klipper:

```ini
[creator5_toolchanger]
bed_soak_minutes: 10
```

You can also edit `bed_soak_minutes` in `printer.creator5.cfg` itself. Updates keep
your value.

The time only counts while the switch is on: turn on **bed_soak** or run
`C5_MISC_BED_SOAK_ON`. Every print then soaks, with bed leveling on or off. The console
shows `Creator 5 bed soak: 10.0 minutes before mesh` when it starts.
