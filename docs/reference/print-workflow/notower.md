---
full_title: "Print without a prime tower on the Creator 5"
description: "Multicolour printing on the Creator 5 without a prime tower: purge into a bucket after each tool change with notower."
---

# Notower (no prime tower)

!!! warning
    Notower needs a poop bucket fitted on the printer for the purged filament
    to drop into. A nozzle wiper is recommended, so the purge doesn't trail
    back onto the print.

Notower purges into the bucket after each tool change instead of printing a
prime tower. It only runs on prints that use more than one tool. Slice with the
prime tower off, then turn it on for the print in one of these ways:

- Tick **Notower** in [OpenCreator Send](https://github.com/FlashForge-C5-Modding-Group/opencreator-send).
  It's offered on prints that use more than one tool; the grams per tool
  change are set under **Print options**, and the window shows the poop bucket
  warning under the switch while it's on.
- Add a line `; poop=0.05` to the G-code, for example in the slicer's start
  G-code. The number is grams per tool change; without one it's 0.05 g, and
  `poop=0` turns it off.
- If the file has its own `C5_PRINT_START` line, the `poop=` line is ignored.
  Add `POOP=0.05` (and `DENSITY0`–`DENSITY3` if you like) to that line
  instead.

When it's on, print start says `notower: purging 0.05 g into the bucket after
each tool change`. `_OC_NOTOWER` in the console shows whether it's armed.

After every tool change in the print, the new tool goes to the bucket at
300 mm/s (20 000 mm/s² acceleration), heats to its print temperature, purges
that much filament at 10 mm³/s with the part fan at `purge_fan` (full by
default), retracts the tool's slicer tool-change length (`RETRACT<n>`, else
1 mm), optionally wipes the nozzle on the pad (`variable_wipe`, off by default), moves
5 mm straight out of the bucket along X so it doesn't clip a docked toolhead,
and goes back to the print. The weight becomes a length with the
filament density from the slicer (PLA's 1.24 g/cm³ if it has none). 0.05 g of
PLA, the default, takes about 4 s per tool change.

The print temperature is `PRINT_TEMP<n>` (OpenCreator Send fills it in from
the slicer's `nozzle_temperature`), else the tool's first-layer temperature.

The tool changes during print start (priming, purge lines, picking up the first
tool) don't purge, nor does a tool change by hand while paused. The bucket is
on the frame, so the print position isn't lost, and the bed is never raised
for it.

The settings are variables of `[gcode_macro _OC_NOTOWER]` in
`printer.creator5.cfg`:

| Variable | Default | |
| --- | --- | --- |
| `variable_travel_speed` | `300` | Trip to the bucket, mm/s |
| `variable_travel_accel` | `20000` | Trip to the bucket, mm/s² |
| `variable_flow` | `10.0` | Purge flow, mm³/s |
| `variable_retract` | `1.0` | Retract after the purge, mm |
| `variable_default_density` | `1.24` | g/cm³ when the slicer gives no density |
| `variable_purge_fan` | `1.0` | Part fan during the purge, 0 to 1. At 0 the purge curls up in the bucket; with the purge wipe on, the wipe still runs the fan at full for 2 s afterwards |
| `variable_wipe` | `0` | Set it to 1 to also wipe the nozzle on the pad after each tool change. The **purge_wipe** switch has to be on too. It adds a few seconds to every tool change |

To change one, see [Making the configs yours](../../cfw/configs-guide/index.md).
For the `POOP` and per-tool density parameters, see
[Print start](print-start.md#c5_print_start-parameters).
