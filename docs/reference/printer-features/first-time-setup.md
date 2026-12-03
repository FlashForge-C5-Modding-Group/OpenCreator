# First-time setup

The first time you open Fluidd (or Mainsail, or look at the touchscreen) after
installing OpenCreator, a dialog welcomes you and asks four questions:

- **Pressure advance calibration:** measure each tool's pressure advance over
  the purge bucket at the start of every print.
- **Purging:** purge each tool into the bucket at the start of every print.
- **Clog Detection:** pause the print when a tool's filament wheel stops
  turning while filament is still loaded in it. Off by default.
- **Bed heat soak:** before a fresh bed mesh, wait at bed temperature so the
  plate finishes warping first: 2 minutes in the supplied config
  (`bed_soak_minutes`), and skipped when the bed target is below 45 °C. Off
  by default.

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
[`CALIBRATE_INPUT_SHAPER_GRAPH`](#input-shaper-graphs) for graphs too),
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

Fluidd also starts with the OpenCreator macro layout: the macros grouped into
*On / Off*, *Calibrations*, *Toolhead* and *Misc*. A layout you already set up
in Fluidd is kept.

If you close the dialog before finishing, it comes back within a minute. Once
you reach the last page it won't appear again. All four choices are ordinary
switches under Fans & Outputs, so you can change them at any time (see
[How to toggle features](../../cfw/toggle-features/index.md)). `C5_MISC` lists every switch
and whether it's on. To go through the dialog again, send `C5_FIRST_SETUP` in
the console.

## Input shaper graphs

`CALIBRATE_INPUT_SHAPER_GRAPH` does the same as `CALIBRATE_INPUT_SHAPER`
(measures both axes, applies the recommended shaper and saves it; add `SAVE=0`
to save later), and also draws a graph of each axis on the printer, the same
graph Klipper's `calibrate_shaper.py` makes on a PC. It is under
**Calibrations** on Fluidd's Macros card (Uncategorized on installs whose
macro layout is older than the macro).

The graphs are saved to the config folder as `input_shaper/shaper_x.png` and
`input_shaper/shaper_y.png`; open them from the config files in Fluidd or
Mainsail.

[![X axis graph from a Creator 5 Pro: one large resonance near 60 Hz, each shaper's vibration reduction, and the recommended MZV shaper at 61.0 Hz leaving almost none of it](../../assets/images/shaper-graph-example.png){ .oc-shot loading=lazy }](../../assets/images/shaper-graph-example.png)

- **Left axis:** the measured vibrations (X, Y, Z and their sum) at each
  frequency. Peaks are resonances; *After shaper* is what the recommended
  shaper leaves of them.
- **Right axis:** how much each shaper lets through at each frequency. The
  recommended shaper is dash-dotted; the legend gives each one's frequency,
  remaining vibrations, smoothing and the highest acceleration it suits.

The figures come from Kalico's own shaper code, so they match what
`SHAPER_CALIBRATE` reports in the console.
