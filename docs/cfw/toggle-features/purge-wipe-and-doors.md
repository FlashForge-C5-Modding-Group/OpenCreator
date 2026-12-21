---
description: Configuring OpenCreator's nozzle purge wipe pad and top and front door notifications.
---

# Purge wipe and door notifications

## Purge wipe pad

The **purge_wipe** switch needs a wiper pad beside the purge bucket. The pad
ships set for the X265 wiper mod: X265.5 Y246 to X267 Y258, wiped with strokes
along Y. `C5_PURGE_WIPE` shows the pad, or changes it:

| Parameter | What it sets |
| --- | --- |
| *(none)* | Shows the pad corners, passes and speed, and why it won't wipe, if it won't |
| `X1= Y1= X2= Y2=` | Two opposite corners of the pad, in G-code X/Y. Give all four |
| `PASSES=` | Number of passes, 1 to 25. An even number is rounded up, since it must be odd |
| `SPEED=` | Wipe speed, 300 to 12000 |

The wipe runs after every `C5_TOOL_PURGE` (print start, filament load,
runout continue, resume). Before it, the part fan runs at full for `FAN_TIME`,
2 s by default, so the wipe does not drag a hot nozzle over the pad.

[Notower](../../reference/print-workflow/notower.md) tool changes don't wipe by
default, because it adds a few seconds to each one. To wipe there too, set
`variable_wipe: 1` in `[gcode_macro _OC_NOTOWER]` in `printer.creator5.cfg`.

The values are saved with the switches, so they survive restarts. The pad must
fit where the head can reach:

- X between 263 and 276. Further left is over the bed (`Pad too far left`),
  further right hits the back wall (`Pad too far right`).
- Y 251 or more, or 246 or more within X264 to X267, the mod's strip. Lower
  hits the docked T3 (`Pad too close to the docks`).
- At least 2 mm one way and 1 mm the other (`Pad too small`).

These limits are `purge_wipe_min_x`, `purge_wipe_max_x` and `purge_wipe_min_y`
in `[creator5_toolchanger]`. You can narrow them, not widen them. Turn the
feature on with the **purge_wipe** switch in
[How to toggle features](index.md#switches).

## Door notifications

With **door_notify** on, OpenCreator checks the top and front door switches:

- Opening a door while a print is running or paused gives `The top door was
  opened during the print` (or `front`).
- Starting a print with a door open gives `The front door is open at print
  start` (or both doors).

Each one is a console error, which Fluidd and Mainsail show as a pop-up, and a
300 ms beep unless **quiet_mode** is on. The print isn't paused. To get it on
your phone too, uncomment `[notifier door_open]` in `moonraker.conf`.
`C5_DOORS` shows whether each door is open or closed right now.

Use `C5_MISC_DOOR_NOTIFY_ON` and `C5_MISC_DOOR_NOTIFY_OFF`, or the
**door_notify** output in the web UI, to control notifications. Like the other
switches, the setting persists across restarts; see
[Where switches are stored](print-start-and-defaults.md#where-switches-are-stored).
