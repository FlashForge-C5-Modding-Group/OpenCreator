---
description: "What to set up and calibrate after installing OpenCreator on a Creator 5, and what carries over from the stock firmware."
---

# First-time setup

The first time you open Fluidd (or Mainsail, or look at the touchscreen) after
installing OpenCreator, a dialog welcomes you and asks four questions:

- **Pressure advance calibration:** measure each tool's pressure advance over
  the purge bucket at the start of every print.
- **Purging:** purge each tool into the bucket at the start of every print.
- **Clog Detection:** pause the print when a tool's filament wheel stops
  turning while filament is still loaded in it. Off by default.
- **Bed heat soak:** before Z is homed and the bed mesh, wait at bed temperature
  so the plate finishes warping first: 2 minutes in the supplied config, which
  [you can change](../../cfw/toggle-features/print-start-and-defaults.md#bed-soak-time),
  and skipped when the bed target is below 45 °C. Off by default.

Then it says where your tool offsets and dock positions come from and how to
recalibrate them, and recommends recalibrating
[VFA compensation](../vfa-compensation/index.md) once.

There's nothing you have to calibrate first: a first install on the printer (SoC) takes
your printer's own calibration from FlashForge's config (`/usr/data/config/printer.cfg`), so it
starts with the input shaper and the PID tuning of all four hotends and the bed
that FlashForge measured. The bed mesh isn't taken; OpenCreator measures its
own. A reinstall or update keeps the config you already have. Tunneled
installs start with the template's values, so calibrate those yourself.

## Calibrating yourself

To calibrate yourself anyway: `CALIBRATE_INPUT_SHAPER` (or
[`CALIBRATE_INPUT_SHAPER_GRAPH`](calibration.md#input-shaper-graphs) for graphs too),
[`VFA_MOTORS`](../vfa-compensation/calibration.md), and `C5_PID_CALIBRATE` for the heaters.
`CALIBRATE_INPUT_SHAPER` homes, picks up T0, holds the mainboard fans at 50%
while it measures, docks again and saves (`SAVE=0` to save later).

`C5_PID_CALIBRATE` picks up each tool, tunes it over the purge bucket so ooze
doesn't land on the bed, docks it, and saves once at the end:

| Parameter | Default | |
| --- | --- | --- |
| `TOOL` | `ALL` | `0`–`3`, `ALL`, or `NONE` (bed only, needs `BED`) |
| `TARGET` | `250` | Target temperature for the tools, °C |
| `T0`–`T3` | `TARGET` | Per-tool target, e.g. `T2=280` |
| `BED` | `0` | Also tune the bed at this temperature, after the tools |
| `TOLERANCE` | `0.05` | How closely the cycles must agree. Try `0.1` if a noisy heater won't settle; Kalico gives up after about 30 cycles |
| `SAVE` | `1` | `0` leaves `SAVE_CONFIG` to you |

For example `C5_PID_CALIBRATE TOOL=1 TARGET=250`, or
`C5_PID_CALIBRATE TOOL=NONE BED=60` for the bed alone.

One calibration we do recommend running once, when you're ready:
[VFA compensation](../vfa-compensation/index.md). OpenCreator's VFA calibration is much
better than stock's, and the dialog has a page saying so.

The next page explains when to run the two other calibrations:
`C5_CALIBRATE_OFFSETS` if the tools' offsets weren't right on the stock
firmware either, and `C5_CALIBRATE_TOOL_POSITION` if a tool doesn't dock or
pick up cleanly. Both are described on
[Tool offsets and docks](tool-calibration.md).

## Macro layout and switches

[![Fluidd with the OpenCreator macro groups and the switches under Fans & Outputs](../../assets/images/fluidd-macros-switches.png){ .oc-side-shot loading=lazy }](../../assets/images/fluidd-macros-switches.png)

Fluidd and Mainsail also start with the OpenCreator macro layout: the macros grouped into
*On / Off*, *Calibrations*, *Toolhead*, *Misc* and *Plugins*, and in Mainsail *Other* for the rest.
Macros an update adds join their group after a restart. In Fluidd, what you moved stays where you put it.
Mainsail is left alone if you already have a layout of your own there.

If you close the dialog before finishing, it comes back within a minute. Once
you reach the last page it won't appear again. All four choices are ordinary
switches under Fans & Outputs, so you can change them at any time (see
[How to toggle features](../../cfw/toggle-features/index.md)). `C5_MISC` lists every switch
and whether it's on. To go through the dialog again, send `C5_FIRST_SETUP` in
the console.

For graph output from input-shaper calibration, see
[Input shaper graphs](calibration.md#input-shaper-graphs).
