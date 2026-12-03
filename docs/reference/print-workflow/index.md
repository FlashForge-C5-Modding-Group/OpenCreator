# Current print workflow

The `C5_PRINT_START` macro prepares only the tools the job uses. This page
describes the current config (`printer.creator5.cfg`); not every printer and
filament combination has been tested.

The slicer or print dispatcher supplies `TOOL=0..3`, `HOTEND`, and `BED`.
`TOOLS=0,3`, for example, identifies all tools used by a multi-tool job;
`TOOL` must be in that list. `HOTEND0` through `HOTEND3` can override the
shared hotend temperature for individual tools. The macro checks the physical
filament-presence input for **each used tool**. A missing tool's filament
cancels the job; unused tools are not required to be loaded.

## How a print starts

When a file has no `C5_PRINT_START` line, the print dispatcher
(`virtual_sdcard.py`, `auto_creator5_start: True` in `printer.base.cfg`)
builds one from the first 64 KB and the last 64 KB of the file:

- `TOOL` is the first `T0`–`T3` (or `AFC_SELECT_TOOL TOOL=extruderN`). If the
  file has none, it's the first tool with filament used.
- `HOTEND` is the first `M109`, else the first `M104`. If neither exists, it's
  that tool's `nozzle_temperature_initial_layer` from Orca's config block.
  Orca leaves out the heating line in single-tool T0 jobs.
- `BED` is the first `M140` or `M190`.

It also adds what it can find in Orca's config block:

| Parameter | From |
| --- | --- |
| `FIRST_LAYER_HEIGHT` | `; first_layer_height` (0.2 mm if missing) |
| `MATERIAL0`–`MATERIAL3` | `; filament_type` for the slot each tool prints, `UNKNOWN` without one. Used to pick the MPC material |
| `USED_TOOLS` | The tools with filament used (`; filament used [mm]`), mapped to heads by `filament_nozzle_map` or `filament_map` |
| `HOTEND<n>` | Each other used tool's `nozzle_temperature_initial_layer` |
| `IDLE<n>` | Each tool's `idle_temperature` (Orca's *Idle temperature*) |
| `CHAMBER` | The first `M141`/`M191`, else the highest `chamber_temperature` of the used filaments with chamber control on |
| `POOP`, `DENSITY<n>` | A `poop=<grams>` line and each tool's `filament_density`, see [Notower](#notower-no-prime-tower) |

If no hotend temperature can be found, the job stops before any motion with
`No hotend temperature found in G-code header; add C5_PRINT_START TOOL=n HOTEND=n BED=n`.

A file with its own `C5_PRINT_START` line is run as it is, and nothing above
is added. See [For one print only](../cfw/toggle-features.md#for-one-print-only) for
when that's worth it.

Two more things the dispatcher does for every print:

- **Slicer Z offsets are ignored.** `G92 Z…` and `SET_GCODE_OFFSET Z=…` /
  `Z_ADJUST=…` lines in the file are skipped (with a warning in
  `printer.log`), because the nozzle Z comes from the automatic measurement.
  Use [baby stepping](printer-features.md#baby-stepping) instead.
- **The end runs by itself.** At the end of the file it runs `C5_PRINT_STOP`,
  unless the file already ran it.

When AFC maps a slicer colour to a different head, every per-tool parameter
(`TOOL`, `TOOLS`, `USED_TOOLS`, `HOTEND<n>`, `PRINT_TEMP<n>`, `IDLE<n>`,
`MATERIAL<n>`, `DENSITY<n>`) is moved to the head that prints it before
anything else happens.

## Preparation order

```mermaid
flowchart TD
  A[Check filament in every used tool] -->|missing| X[Cancel the job]
  A --> C[Bed to temperature, print tool<br/>and one more to max 100 °C]
  C --> B[Home, check the build plate,<br/>wait for the bed]
  B --> D{Flow calibration<br/>or purge on?}
  D -->|yes| E[For each used tool:<br/>pick up, nozzle Z, heat,<br/>flow / purge, dock]
  D -->|no| W
  E --> W[Wait for used tools<br/>to reach their preheat]
  W --> F{Bed leveling on?}
  F -->|yes| G[Bed soak if on,<br/>adaptive mesh]
  F -->|no| H[Load saved mesh]
  G --> I[Pick up first tool, apply nozzle Z,<br/>park, other tools to idle temperature,<br/>wait for print temperature]
  H --> I
  I --> J{Purge line on?}
  J -->|yes| M[KAMP purge line<br/>next to the objects]
  J -->|no| O
  M --> O[Slicer G-code starts]
```

1. If **door_notify** is on, warn when a door is open. Check each used tool's
   filament presence switch; a tool without filament cancels the print with
   `Cancelling print: no filament detected in selected T1. Load filament and retry.`
2. Play the start tune, set the bed target, and start a non-blocking preheat
   of the print tool and **one** other used tool to at most 100 °C. Only two
   hotends heat at once at this point: more draws too much power and can
   reset the printer. The other tools are warmed one at a time before
   meshing.
3. Home for printing (`C5_HOME_FOR_PRINT`). If a tool is still attached, it
   homes X/Y, docks it, then homes Z. Every tool must read as docked, or the
   print stops with `Confirm all heads are docked before print homing`.
4. Check that the build plate is on (`C5_CHECK_BUILD_PLATE`, the same pin
   comparison offset calibration uses). Without a plate the print is
   cancelled with `Cancelling print: build plate not detected. Install the
   build plate and restart the print.` `BUILDPLATE_CHECK=0` skips the check.
5. Set each used tool's MPC material, start the chamber heater on a Pro (no
   wait), and wait for the bed to reach its target. The nozzle Z for every
   tool is planned from the hotend and bed temperatures (`C5_PRINT_Z_PLAN`).
6. If flow calibration or purge is enabled, prepare each used tool in turn:
   pick it up, move to the purge bucket, establish its nozzle Z, heat it to
   its material temperature, run the flow test and/or purge
   (`C5_TOOL_PURGE`: 50 mm at 3 mm/s in the supplied config), leave the
   bucket, set it back to its preheat and dock it. A used tool whose
   filament was put in by hand, without a load, is purged by the load amount
   (80 mm) even when both are off.
7. Wait for every used tool to reach its preheat (re-applied, since docking
   after priming may have left it cooler). Then clear the old mesh. When bed
   leveling is enabled, soak the bed if **bed_soak** is on (2 minutes in the
   supplied config, skipped below a 45 °C bed target) and create an adaptive
   mesh. Otherwise, load the saved `default` mesh if one exists.
8. With **purge_line_all_tools** on, draw the other tools' purge lines
   (below).
9. Select the job's initial tool. Apply its automatic nozzle Z, verify that a
   safe nozzle Z is available, and smart park (KAMP's `SMART_PARK`, 5 mm above
   the bed). The print's other tools are set to their slicer idle temperature
   (`IDLE<n>`), or 100 °C if it has none, two at a time. Then wait for the
   print tool's temperature and verify the nozzle Z once more.
10. If the purge line is enabled, draw KAMP's purge line (`LINE_PURGE`). It
    goes 10 mm from the printed objects (`purge_margin` in
    `KAMP_Settings.cfg`), on the first side with room: front, left, back,
    right. Without room on any side it's skipped with
    `KAMP purge skipped: no room 10mm away from the objects on any side.`
11. Arm notower if the print asked for it, and arm power-loss recovery. The
    slicer's print moves follow.

With **purge_line_all_tools** on, the print's other tools (`TOOLS` and the
slicer's used tools) each draw a purge line too, after the mesh and before the
initial tool is picked up. Each one is picked up, heated to its own first-layer
temperature, draws its line further out than the last (`purge_tool_spacing` in
`KAMP_Settings.cfg`, 8 mm by default), then goes to its idle temperature and
docks. The initial tool's line is drawn last, nearest the objects. A tool's
line is left out, with a message, if there's no room for it on any side of the
objects, or the file has no object outlines (Orca's *Label objects*).

A missing safe nozzle Z is a print-stopping condition, not a reason to
continue at zero offset. The automatic nozzle Z must be between 0.5 and 5 mm.

Flow calibration, purge, the purge line and bed leveling can be toggled in the
printer's Misc controls or overridden for a job with `FLOW_CALIBRATION=0|1`,
`PURGE=0|1`, `PURGE_LINE=0|1` and `BED_LEVELING=0|1` (see
[How to toggle features](../cfw/toggle-features.md)). Turning off flow and purge removes those
preparation operations; it does not bypass the filament-presence or nozzle-Z
safety checks. See [Printer features](printer-features.md) for how the flow
measurement works.

## `C5_PRINT_START` parameters

| Parameter | Default | |
| --- | --- | --- |
| `TOOL` | `0` | First tool, `0`–`3` |
| `TOOLS` | `TOOL` | Comma-separated tools to prepare; must contain `TOOL` |
| `USED_TOOLS` | none | More tools to prepare (the dispatcher fills it in) |
| `HOTEND` | required | First-layer nozzle temperature, above 0 |
| `HOTEND0`–`HOTEND3` | `HOTEND` | Per-tool first-layer temperature |
| `PRINT_TEMP0`–`PRINT_TEMP3` | `HOTEND<n>` | Per-tool print temperature, used by notower |
| `IDLE0`–`IDLE3` | 100 °C | Temperature a tool waits at while docked |
| `BED` | `0` | Bed temperature |
| `CHAMBER` | `0` | Chamber target (Pro only), capped at the heater's `max_temp` |
| `FIRST_LAYER_HEIGHT` | `0.2` | Used for the nozzle Z plan |
| `MATERIAL`, `MATERIAL0`–`MATERIAL3` | none | MPC material per tool |
| `FLOW_CALIBRATION`, `PURGE`, `PURGE_LINE`, `PURGE_LINE_ALL_TOOLS`, `BED_LEVELING` | the switch | `0` or `1` |
| `BUILDPLATE_CHECK` | `1` | `0` skips the build plate check |
| `POOP`, `DENSITY0`–`DENSITY3` | none | Notower grams and filament densities |

## Ending, cancelling and pausing

At a normal job end, `C5_PRINT_STOP` runs these steps:

1. Waits for the moves to finish, turns notower off and saves the print's
   baby stepping for the tool.
2. Turns off all heaters and the part, chamber and auxiliary fans
   (`M107`, `M107 P2`, `M107 P3`).
3. If all axes are homed: raises Z by up to 10 mm (less near the bottom),
   docks the attached tool, and with **park_carriage_on_end** on moves the
   empty carriage to `park_x`/`park_y`.
4. With **lower_bed_on_end** on, lowers the bed to Z246 at 10 mm/s
   (`lower_bed_z` and `lower_bed_speed`). A bed that's already lower stays
   put.
5. Clears any lane reassignment AFC made for a runout during the print
   (`RESET_AFC_MAPPING RUNOUT=no`; a `SET_MAP` you made yourself is kept),
   turns the motors off, clears skew and plays the end tune.

`CANCEL_PRINT` clears Mainsail's pause-at-layer requests, saves the baby
stepping, cancels, turns the fans off and runs `C5_PRINT_STOP`, but only when
a print was running or paused. A Cancel press while idle doesn't move or dock
anything. Errors in the print file also end in `CANCEL_PRINT`
(`on_error_gcode`).

A cancel during print start doesn't wait for print start to finish. The
Moonraker component `opencreator_cancel` first sends
`_OC_START_CANCEL_INTERRUPT`, which stops any heat-up being waited for. Print
start then stops at its next step with `Print cancelled during print start`,
and the cancel follows.

`M25` from a slicer or screen runs `PAUSE`.

A shutdown can prevent ordinary G-code cleanup. Confirm the machine state
before resuming after an MCU fault.

## Troubleshooting

| Message | Cause and fix |
| --- | --- |
| `C5_PRINT_START needs TOOL=0..3 and HOTEND>0` | Your own `C5_PRINT_START` line lacks `HOTEND`, or `TOOL` is out of range. |
| `TOOL must be included in TOOLS` | Add the first tool to `TOOLS`. |
| `HOTEND temperature must be positive for each used tool` | A `HOTEND<n>` for a used tool is 0. |
| `Cancelling print: no filament detected in selected T…` | Load filament into that tool. Only the tools the print uses are checked. |
| `Cancelling print: build plate not detected…` | Put the plate on, or add `BUILDPLATE_CHECK=0` if the check misreads. |
| `Confirm all heads are docked before print homing` | A dock sensor doesn't see its head. Check that every head sits in its dock. |
| `Missing dock confirmation for T…; motion blocked` | Same check, for any tool motion. Right after a Klipper restart it can show for a few minutes; wait, then retry `G28`. If it stays, the head isn't seated or its dock sensor fails. |
| `Automatic nozzle Z is not applied; refusing low-Z print motion` | The nozzle Z measurement didn't run or failed for the attached tool. Look further up the console for the reason. |
| `Nozzle Z offset changed or reset (expected …, got …)` | Something changed the Z offset between the measurement and the print, for example a `SET_GCODE_OFFSET` in a start macro. |
| `Door … is open while chamber heater is enabled` | Pro only: close the doors, or turn the chamber heater off. |
| `No purge line for T…: …` | Only that tool's line is skipped; the print continues. |

## Notower (no prime tower)

!!! warning
    Notower needs a poop bucket fitted on the printer for the purged filament
    to drop into. A nozzle brush is recommended, so the purge doesn't trail
    back onto the print.

Notower purges into the bucket after each tool change instead of printing a
prime tower. It only runs on prints that use more than one tool. Slice with the
prime tower off, then turn it on for the print in one of these ways:

- Tick **Notower** in [OpenCreator Send](https://github.com/FlashForge-C5-Modding-Group/opencreator-send)
  and set the grams.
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
that much filament at 10 mm³/s with the part fan at full, retracts 1 mm,
moves 5 mm straight out of the bucket along X so it doesn't clip a docked
toolhead, and goes back to the print. The weight becomes a length with the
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

To change one, see [Making the configs yours](../cfw/configs-guide.md).
