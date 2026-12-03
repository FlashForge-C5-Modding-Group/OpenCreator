# Printer Features

## First-time setup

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
[VFA compensation](vfa-compensation.md) once.

There's nothing you have to calibrate first: a first install on the printer (SoC) takes
your printer's own calibration from FlashForge's config (`/usr/data/config/printer.cfg`), so it
starts with the input shaper and the PID tuning of all four hotends and the bed
that FlashForge measured. The bed mesh isn't taken; OpenCreator measures its
own. A reinstall or update keeps the config you already have. Tunneled
installs start with the template's values, so calibrate those yourself.

To calibrate yourself anyway: `CALIBRATE_INPUT_SHAPER` (or
[`CALIBRATE_INPUT_SHAPER_GRAPH`](#input-shaper-graphs) for graphs too),
[`VFA_MOTORS`](vfa-compensation.md), and `C5_PID_CALIBRATE` for the heaters.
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
[VFA compensation](vfa-compensation.md). OpenCreator's VFA calibration is much
better than stock's, and the dialog has a page saying so.

The next page explains when to run the two other calibrations:
`C5_CALIBRATE_OFFSETS` if the tools' offsets weren't right on the stock
firmware either, and `C5_CALIBRATE_TOOL_POSITION` if a tool doesn't dock or
pick up cleanly. 

[![Fluidd with the OpenCreator macro groups and the switches under Fans & Outputs](../assets/images/fluidd-macros-switches.png){ .oc-side-shot loading=lazy }](../assets/images/fluidd-macros-switches.png)

Fluidd also starts with the OpenCreator macro layout: the macros grouped into
*On / Off*, *Calibrations*, *Toolhead* and *Misc*. A layout you already set up
in Fluidd is kept.

If you close the dialog before finishing, it comes back within a minute. Once
you reach the last page it won't appear again. All four choices are ordinary
switches under Fans & Outputs, so you can change them at any time (see
[How to toggle features](../cfw/toggle-features.md)). `C5_MISC` lists every switch
and whether it's on. To go through the dialog again, send `C5_FIRST_SETUP` in
the console.

## Menus in Fluidd and on the touchscreen

These macros open a dialog in Fluidd, Mainsail and on the touchscreen, so a
calibration can be started with a confirmation instead of a typed command. The
calibration ones refuse to run during a print (`Not while printing`). Where
the printer must be homed first, they offer to home.

| Macro | What it does |
| --- | --- |
| `LOAD_MENU` | Pick a tool to load. Each tool loads at its AFC lane's temperature (the spool's own, else its material preset), 220 °C if that's outside 150–320 °C. `TEMP=` sets one temperature for all |
| `CAL_DOCK_MENU` | Pick a tool for [dock calibration](#toolhead-dock-calibration) |
| `TOOL_OFFSETS_MENU` | The [offset calibration](#offset-calibration) wizard |
| `LEVEL_SAVE_MENU` | Pick a bed temperature (cold, 50, 60, 80 or 100 °C) and a soak time (none, 2, 5, 10 or 20 minutes), then probe a full mesh |
| `SHAPER_MENU`, `SHAPER_GRAPH_MENU` | `CALIBRATE_INPUT_SHAPER`, or with [graphs](#input-shaper-graphs) |
| `VFA_MENU`, `VFA_GRAPH_MENU` | `VFA_MOTORS` (about 5 minutes) or `VFA_MOTORS_GRAPH` (about 8), see [VFA compensation](vfa-compensation.md) |

`LEVEL_SAVE BED=60 MINUTES=5` does the same as the level menu without the
dialog: it homes if needed, heats the bed and soaks it, probes a full mesh,
saves it as the `default` profile and restarts Klipper (`SAVE_CONFIG`). Print
start loads that mesh when **bed_leveling** is off.

The shaper, VFA and level menus save their result and restart Klipper when
they're done.

## Camera streamer (experimental option)

The camera streams with mjpg_streamer by default. [ustreamer](https://github.com/pikvm/ustreamer)
is available as an experimental alternative. It passes the camera's own MJPEG
frames through with almost no CPU, copes better with several viewers or a slow
connection, and skips repeated frames when nothing moves.

To switch, edit `camera.conf` in the config folder (Fluidd or Mainsail: Configuration),
then restart the printer:

```
streamer: ustreamer
```

Switching to ustreamer needs an internet connection, over Wi-Fi or [wired Ethernet](#wired-ethernet):
the printer downloads it the first time.

`streamer: mjpg_streamer` switches back. The camera keeps the same port, addresses
and colour settings, so Fluidd, Mainsail and Timelapse need no changes. If ustreamer
stops three times in a row within 30 seconds of starting, the printer goes back to
mjpg_streamer until the next restart, and says so in `/tmp/opencreator.log`.
ustreamer's own log is `/usr/data/logs/ustreamer.log`.

## Screen timeout

The touchscreen's backlight turns off after 5 minutes without a touch, and on
again at the next touch. That waking touch doesn't press anything. A keyboard
or gamepad on the printer's USB keeps it on too, and so does Sonic Mania or
DOOM while you play.

To change the time, edit `screen-timeout.conf` in the config folder from
Fluidd or Mainsail: `timeout: 300` is in seconds, and `0` keeps the screen on.
The change takes effect within a few seconds.

It runs as its own small service beside the screen app, so it works with
GrumpyScreen and HelixScreen alike.

## Timelapse

The OpenCreator Installer sets up
[Moonraker Timelapse](https://github.com/mainsail-crew/moonraker-timelapse). It
takes a camera frame at every layer change and renders them into an MP4 when the
print finishes. The videos show up under **Timelapse** in Fluidd and Mainsail,
where you can also change its settings (frame rate, parking the toolhead for
each frame, and so on).

To record a print, add `TIMELAPSE_TAKE_FRAME` to the slicer's layer change
G-code (see [Slicer Configuration](../getting-started/slicer-config.md#machine-g-code)). Without it,
only *hyperlapse* mode records, which takes frames at a fixed interval instead.

| | Printer (SoC) | Raspberry Pi (tunnel) |
|---|---|---|
| Camera | The printer camera, through its snapshot URL | The webcam you set up in Fluidd or Mainsail |
| ffmpeg | FlashForge's own build, already on the printer | Installed from apt |
| Frames | `/usr/data/opencreator/timelapse/frames/` | `/tmp/timelapse/` |
| Videos | `/usr/data/opencreator/timelapse/` | `~/printer_data/timelapse/` |

!!! note "Rendering on the printer"
    On the printer, ffmpeg runs at the lowest priority so it never holds up
    Klipper, which makes rendering slow: expect a few minutes for a long print.
    Frames are kept on storage rather than in `/tmp`, which is RAM and too
    small for a long print.

Moonraker's update manager keeps Timelapse current, as the `timelapse` entry.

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

[![X axis graph from a Creator 5 Pro: one large resonance near 60 Hz, each shaper's vibration reduction, and the recommended MZV shaper at 61.0 Hz leaving almost none of it](../assets/images/shaper-graph-example.png){ .oc-shot loading=lazy }](../assets/images/shaper-graph-example.png)

- **Left axis:** the measured vibrations (X, Y, Z and their sum) at each
  frequency. Peaks are resonances; *After shaper* is what the recommended
  shaper leaves of them.
- **Right axis:** how much each shaper lets through at each frequency. The
  recommended shaper is dash-dotted; the legend gives each one's frequency,
  remaining vibrations, smoothing and the highest acceleration it suits.

The figures come from Kalico's own shaper code, so they match what
`SHAPER_CALIBRATE` reports in the console. 

## Flow Calibration in the Creator 5 factory firmware

The touchscreen calls this **Flow Calibration**, but the routine is intended
to test **pressure advance**. It does not measure a printed line's width, weigh
extruded plastic, or calculate an extrusion multiplier. The host tries several
pressure-advance values while the eboard observes the extruder motor driver's
`SG_RESULT` load signal. The eboard reports whether each sampled waveform
passes its check.

The sequence below is reconstructed from the factory `firmwareExe.i64`
database, principally `BuildPage::clearNozzlePrint` and
`CommMgr::paTestMgr`, and from the factory `eBoard.hex`. 

### The stock test, step by step

1. The host resets the extruder position with `G92 E0`, switches to relative
   extrusion with `M83`, sets acceleration to 5000 mm/s² and square-corner
   velocity to 9 mm/s, enables the X/Y motor-driver control pins, and waits
   for queued motion to finish.
2. It tries these pressure-advance candidates in this order: `0.0100`,
   `0.0200`, `0.0150`, `0.0350`, `0.0250`, `0.0300`, and `0.0400`. For each
   candidate it sends `PA_ACTION ACTION=11 PC=666` to arm the eboard
   measurement, then `SET_PRESSURE_ADVANCE ADVANCE=<candidate>`.
3. The carriage starts each candidate at X40 and a Y position from 50 to 80 
   in 5 mm steps. It extrudes across six X strokes ending at X60, X100, X120,
   X140, X180, and X200. The X and Y movements don't actually happen and get discarded, this is mostly to trick 
   Klippy into thinking PA can be used. The short strokes extrude 1.13573 mm of filament at
   `F1080` (18 mm/s); the long strokes extrude 2.27146 mm at `F10980`
   (183 mm/s). Alternating slow and fast motion creates the motor-load
   transient that the eboard examines. 
4. The host sends `PA_ACTION ACTION=0 PC=666`, waits with `M400`, and reads
   `PA_GET`. It treats a returned value of `9` as a pass for that candidate.

The eboard firmware's `pa_action` handler resets its result and sample area
when action `11` starts a measurement, switches its acquisition mode, then
finalizes the capture when action `0` arrives. `get_emcu_pa_value` reports the
result back to the host as `pa_value value=<number>`. `9` means "pass"; it
isn't the measured pressure advance. How the eboard decides is described
[below](#how-the-eboard-judges-a-stroke). The host always sends `PC=666`, and
what that value means isn't known yet.

### Where the waveform comes from

The host does not synthesize an electrical waveform. It commands a sequence
of extruder moves. Changing extrusion speed changes the motor's mechanical
load; the TMC2209 turns that load into successive `SG_RESULT` register values.
The eboard reads those values over UART and stores valid replies in time
order. Plotting sample index against `SG_RESULT` produces the waveform that
the classifier examines. Consecutive samples are roughly 2 ms apart when no
reply is lost; dropped replies make sample index an imperfect time axis. It is
a driver load estimate, **not a direct motor current measurement** or a
measurement of deposited plastic.

In the current OpenCreator/Kalico bucket test the carriage stays at the purge
bucket and runs the stock strokes: X/Y moves with extrusion, from X40 through
six strokes ending at X60, X100, X120, X140, X180 and X200. The X/Y steppers
are held, not stepped, so the nozzle doesn't move, but Klipper still treats
them as X/Y moves and applies pressure advance. The X/Y speeds are
`flow_slow_speed` (18 mm/s) and `flow_fast_speed` (183 mm/s) in
`[creator5_toolchanger]`, at 5000 mm/s² (`flow_test_accel`):

| Segment | X travel | Filament commanded | X/Y speed | Nominal time at speed |
| --- | ---: | ---: | ---: | ---: |
| Slow | 20 mm | 1.13573 mm | 18 mm/s | 1.11 s |
| Fast | 40 mm | 2.27146 mm | 183 mm/s | 0.22 s |
| Slow | 20 mm | 1.13573 mm | 18 mm/s | 1.11 s |
| Slow | 20 mm | 1.13573 mm | 18 mm/s | 1.11 s |
| Fast | 40 mm | 2.27146 mm | 183 mm/s | 0.22 s |
| Slow | 20 mm | 1.13573 mm | 18 mm/s | 1.11 s |

That is about 1 mm/s of filament on the slow strokes and about 10.4 mm/s on
the fast ones. Those durations are distance divided by speed, not exact
captured pulse widths: acceleration, motion planning, and transitions between
moves alter the actual timing. The test commands 9.08584 mm of filament per
candidate. `PA_ACTION ACTION=11` starts sampling before the moves; `M400`
drains them, and `PA_ACTION ACTION=0` closes the capture. The eboard polls the
driver about every 2 ms, accepts only complete replies with a valid CRC, and
reserves 2,000 sample slots (about four seconds). Missing or invalid replies
are not valid load observations.

A pass shows that the driver-load waveform matches the eboard's stroke
criteria; it does **not** prove that the selected pressure-advance value is
optimal.

### How the eboard judges a stroke

This is how OpenCreator's own eboard firmware (in Kalico, `src/c5_eboard_pa.c`)
does it.

**Sampling.** While a measurement runs, the eboard asks the extruder's TMC2209
driver for its load reading (`SG_RESULT`) about every 2 ms, roughly 500 times
a second. The response parser checks its framing and CRC before storing a
reading.

**Judging.** In those readings the eboard looks for a stroke:

1. **Start:** the reading climbs by more than 99 without dropping.
2. **End:** the reading stays at 70 or below for 0.4 s (or the readings run out).
3. **Plateau:** the part above 150, minus 60 ms at each end.

The stroke passes when all of these are true:

- The plateau averages more than 150.
- The reading stays above 150 for about 80–150 readings, about 160–300 ms
  (the whole span above 150, before the 60 ms are trimmed). That's about
  the length of one fast stroke (0.22 s at 183 mm/s), not a slow one.
- Early in the stroke the reading jumps more than 20% above the plateau,
  for at least 3 readings.
- At the end it drops cleanly, from between half and all of the plateau
  level down to near zero.

If any stroke passes, the eboard answers `9`.

### What can make it fail

- **Klipper talking to the same driver.** Klipper checks the extruder driver
  about once a second over the same wire, which garbles the eboard's readings
  and stops the test from ever passing. OpenCreator's flow test now pauses
  those checks while it runs.
- **No X/Y motion.** Klipper only applies pressure advance to moves that
  include X or Y motion, so extruding in place tests nothing. Like the stock
  firmware, OpenCreator runs the stock X/Y strokes, but with the X/Y motors
  held still: they stay powered and locked, they just aren't sent any steps.
  The nozzle stays over the bucket, and afterwards the printer knows exactly
  where it is again, so no re-homing is needed.
- **Driver mode.** The TMC2209 only gives a useful `SG_RESULT` in its quiet
  StealthChop mode, so OpenCreator runs the extruder driver in StealthChop
  (`stealthchop_threshold: 999999` on `[tmc2209 extruder]` to
  `[tmc2209 extruder3]`). Klipper's default would be SpreadCycle. On stock
  firmware the eboard sets up the driver itself, so the stock config has no
  driver settings to compare with.

To see the driver settings the stock eboard uses, run
`DUMP_TMC STEPPER=extruder` in the console of a printer still on stock
firmware.

### How it chooses and applies a result

One pass tests up to seven candidates and keeps the **smallest** candidate
for which the eboard returned `9`. The host allows up to five passes, stopping
once three passes produce a valid candidate. It averages those three selected
values to produce that tool's result. If fewer than three passes succeed, the
test reports failure rather than producing a new value. The routine also
cleans up its motor-driver test mode after completion or interruption.

After preparing the tools, the print-start code sends `SET_PA_ADVANCE` with
the successful T0–T3 results and `ENABLE=1`. Entries without a result are
filled with `99.0` as placeholders. If flow testing is off, or no valid tool
result is available, it sends `SET_PA_ADVANCE T0=99.0 T1=99.0 T2=99.0
T3=99.0 ENABLE=0`. These final per-tool settings are distinct from the
temporary `SET_PRESSURE_ADVANCE` candidate applied during each test.

## Host pressure-advance test (OpenCreator, experimental)

A host-side pressure-advance test is in development on a separate branch and
isn't in the current release; see the **host_pressure_advance** row in
[How to toggle features](../cfw/toggle-features.md#switches).

## Filament dryer (VDS)

On the SoC install, OpenCreator drives FlashForge's two-chamber VDS filament dryer the same way the stock
firmware does: over the printer's internal serial port `/dev/ttyS3` at 115200 baud. Plug the dryer in where
FlashForge says to before installing: the installer only turns the dryer controls on when a dryer answers.
It then writes `printer.accessory.dryer.cfg`, which loads `printer.dryer.cfg`. If you add a dryer later, rerun the
installer or add `[include printer.dryer.cfg]` to `printer.cfg` yourself.

| Command | What it does |
| --- | --- |
| `C5_DRYER_START CHAMBER=A\|B\|AB TEMP=45-85 HOURS=1-48` | Dry one or both chambers (`MINUTES=60-2880` works instead of `HOURS`) |
| `C5_DRYER_STOP CHAMBER=A\|B\|AB` | Stop drying |
| `C5_DRYER_PAUSE CHAMBER=A\|B\|AB` | Turn the heaters off; start again with `C5_DRYER_START` |
| `C5_DRYER_DEHUMIDIFY CHAMBER=A\|B\|AB ENABLE=0\|1` | Keep a chamber dry after drying |
| `C5_DRYER_STATUS` | Firmware version, and each chamber's state, temperature, humidity and time left |
| `C5_DRYER_PLA`, `C5_DRYER_PETG`, `C5_DRYER_ABS`, `C5_DRYER_OFF` | Presets (50, 65 and 80 °C for 6 hours) and stop; add `CHAMBER=A` or `B` for one chamber |

`CHAMBER` defaults to both. The chambers also show up as the temperature sensors **dryer_a** and **dryer_b**,
with their humidity, so Fluidd and Mainsail graph them. Macros can read `printer.creator5_dryer`
(`connected`, `firmware_version`, and per chamber `drying`, `temperature`, `humidity`, `remaining_minutes`).

The dryer's own firmware limits drying to 45-85 °C and 1-48 hours. OpenCreator doesn't update the dryer's
firmware; if `C5_DRYER_STATUS` says it is in its bootloader, update it from stock FlashForge firmware.

## Offset Calibration

Offset calibration aligns the *nozzles* of T0–T3 for printing. It is separate
from locating their docks. The Creator 5 port exposes it through
`C5_CALIBRATE_OFFSETS`; measurements and the levelboard reference are kept in
`/usr/data/firmwareRes/config/extruder.json`.

Calibration cannot run during a print. If a tool is
attached, the carriage first raises it to the safe Z clearance and docks it.
The ordinary calibration pin is then probed at two known locations. Their
contact-height difference is used to reject a plate that may still be
installed and to set a safe approach floor for the following measurements.

With the carriage bare, the routine contacts the levelboard fixture to
establish its Z reference, then scans outward from its center for the X+,
Y+, X-, and Y- edges. Each edge scan is limited to 7 mm; opposite edges
give the fixture's X/Y center. The routine then picks up T0, probes its Z
against the fixture, scans its four X/Y edges, raises clear of the fixture,
and docks it. It repeats that sequence for T1, T2, and T3. The saved X/Y
printing offsets are each tool's measured center relative to T0. Its nozzle
Z offset uses the tool's measured Z relative to the fixture reference, plus
the separate per-tool Z fine adjustment. The code rejects measurements beyond
its configured correction limits or an unsafe resulting nozzle Z offset.

**CFW**

The all-tool run saves only after all four tools succeed. It makes a backup
of `extruder.json` and replaces that file atomically, so a failed tool does
not leave a partially saved set. The measured offsets are also applied to
the active tool through Klipper's G-code offset when it is selected.

A single tool can be recalibrated with `TOOL=0` through `TOOL=3`. It still
requires removing and checking the build plate; it docks any attached tool,
checks the ordinary pin, and automatically picks up the requested tool.
`LEVELBOARD=0` skips refreshing the *bare fixture reference* for a single
tool, but does not skip that tool's levelboard measurement. `Z=0` performs
XY-only calibration and needs a configured scan height or `SCAN_Z`; the
default `Z=1` probes the nozzle Z automatically. `TOOL=ALL` always refreshes
the fixture reference and requires `Z=1`.

### Running it

`C5_CALIBRATE_OFFSETS` with no parameters (or `TOOL_OFFSETS_MENU`) starts a
wizard. It asks which tools (all, or one), homes first for all tools, raises
the nozzle so you can take the plate out, and waits for **Plate removed**. For
a single tool it asks whether to recalibrate the probe's levelboard reference
too; **No** reuses the saved one.

With parameters it runs straight away:

| Parameter | Default | |
| --- | --- | --- |
| `TOOL` | required | `0`–`3`, or `ALL` (needs X/Y/Z homed) |
| `BUILDPLATE_REMOVED` | `0` | Must be `1`: confirms you took the plate out |
| `Z` | `1` | `0` for XY only |
| `SCAN_Z` | none | XY scan height for `Z=0`; not allowed with `Z=1` |
| `LEVELBOARD` | `1` | Single tool only: `0` reuses the saved fixture reference |
| `SAVE` | `1` | `0` measures without saving |

For example `C5_CALIBRATE_OFFSETS TOOL=ALL BUILDPLATE_REMOVED=1`.

| Message | Meaning |
| --- | --- |
| `Remove the build plate before offset calibration. Once removed, rerun C5_CALIBRATE_OFFSETS with BUILDPLATE_REMOVED=1` | Add `BUILDPLATE_REMOVED=1` after taking the plate out. |
| `Build plate may still be installed; ordinary calibration pin heights differ by less than 0.80 mm` | The two probe points (X43 Y226 and the fixture) read too close: the plate is still on, or the fixture is dirty. |
| `Home XYZ before all-tool offset calibration` | Run `G28` first, or use the wizard. |
| `XY-only calibration needs scan_height or SCAN_Z=<height>` | Give `SCAN_Z`, or use `Z=1`. |
| `TOOL=ALL always calibrates the levelboard reference` / `TOOL=ALL requires automatic Z probing (Z=1)` | Leave out `LEVELBOARD=0` and `Z=0` for all tools. |

## Baby stepping

Baby stepping a tool's Z offset during a print, from Fluidd's or Mainsail's
Z adjust buttons or `SET_GCODE_OFFSET Z_ADJUST=`, is saved as you go. It's
saved as that tool's Z adjustment in `/usr/data/firmwareRes/config/zoffset.json`,
the same value the touchscreen's Z offset sets. Each nozzle keeps its own
value: a step goes to whichever head is attached. The next print, and the same
nozzle after a toolchange, start from it, read from that file each time, so
it's kept across restarts too.

| Macro | What it does |
| --- | --- |
| `LIST_BABYSTEP` | Shows the saved Z adjustment for every tool. `TOOL=2` shows only T2. |
| `CLEAR_BABYSTEP TOOL=1` | Resets T1's saved Z adjustment to 0. With no `TOOL`, or `TOOL=ALL`, it resets all four. |

Clearing the attached tool also takes the adjustment off its current Z offset.
Because the touchscreen uses the same value, clearing a tool also clears its
touchscreen Z offset.

A Z change of more than 1 mm at once isn't treated as baby stepping and isn't
saved. To stop saving baby stepping, add `persist_babystep: False` to
`[creator5_toolchanger]`.

## Toolhead Dock Calibration

Toolhead dock calibration, called **Extruder Position Calibrate** in the
factory UI, finds the physical pickup/docking X/Y coordinates for one tool.
It does **not** change the nozzle offsets used to align layers during a
print. In the Creator 5 port, run `C5_CALIBRATE_TOOL_POSITION T=0` through
`T=3`, or use the underlying `EXTRUDER_POSITION_CALIBRATE T=n` command.

Before starting, park all four tools, home the printer, raise Z to at least
the configured safe clearance (10 mm in the supplied config), and let every
toolhead cool below 50 °C. A print must not be active. The build plate does
not need to be removed for this calibration. `CAL_DOCK_MENU` homes X/Y if
needed and asks which tool; `C5_CALIBRATE_TOOL_POSITION` without `T` stops
with `Specify T=0..3, e.g. C5_CALIBRATE_TOOL_POSITION T=1`.

1. The routine disables X/Y motors and asks you to move the bare master
   carriage by hand to the chosen parked tool. It waits up to 30 seconds
   (`position_calibration_timeout`) for both that dock's holder sensor and
   its grab sensor to register contact.
2. Once contact is detected, it asks you to release the carriage and waits
   5 seconds (`position_calibration_release_wait_ms`) before taking over. It
   latches the tool and pulls it clear, checking that the holder sensor
   released while the grab sensor remains active. The measuring moves run at
   a reduced 5000 mm/s² (`position_calibration_accel`).
3. It measures X and Y against the printer's X/Y home references, calculates
   the dock coordinates, and rejects a correction beyond the configured
   limit (2 mm in the supplied config).
4. It rehomes X/Y, redocks the tool using the measured coordinates, and only
   then saves them as `x_check_pos`/`y_check_pos` for T0, or the corresponding
   numbered keys for T1–T3, in `extruder.json`. A timestamped backup is made
   first.

If contact, sensor verification, measurement, or redocking fails, the
routine does not save new dock coordinates.

### Dock and pickup errors

Every tool move first reads all four dock sensors and grab sensors. These
messages stop the move before anything happens:

| Message | Meaning |
| --- | --- |
| `Missing dock confirmation for T…; motion blocked` | That head is neither in its dock nor on the carriage. Right after a Klipper restart this can show for a few minutes; wait, then retry `G28`. If it stays, seat the head in its dock, then run this calibration for it. |
| `Conflicting dock/grab sensors; motion blocked` | A head reads as docked and grabbed at once, usually halfway in or out of its dock. |
| `Multiple heads appear attached; motion blocked` | More than one grab sensor is on. Check the heads and their sensors. |
| `Attached head remains after recovery; Z homing blocked` | Print homing couldn't dock the attached head. Dock it by hand. |

`C5_PREPARE_MACHINE` homes X/Y and docks a head that's still on the carriage,
with the build plate left in.

## Clog detection

With the **clog_detection** switch on, a print pauses when the printing
tool's filament wheel stops turning while its filament presence switch still
sees filament:

```
E0163: Paused. T1 clog detected: filament is present but the wheel stopped moving. Clear the filament path before resuming.
```

Before it pauses, it waits 1 second (`clog_confirm_ms`) and checks the
presence switch once more, so the tail of a running-out spool isn't taken for
a clog. When the switch is empty, it's a runout instead and AFC's runout
handling takes over. Docked tools are never checked, and nothing is checked
during a tool change. If you get false pauses, turn the switch off.

## Other macros

| Macro | What it does |
| --- | --- |
| `C5_SCREWS_TILT` | Homes if needed and measures the four bed screws (X27/X250, Y15/Y245), then shows the turns for each (`CW-M4` threads) |
| `NOZZLE_HOURS` | Print hours per nozzle, T0–T3. Counted per minute while printing and saved in `c5_misc_variables.cfg` |
| `RESET_NOZZLE_HOURS T=2` | Zero one nozzle's hours after swapping it |
| `BEEP` | Sound the buzzer: `DURATION` ms (5000), `FREQUENCY` Hz (2500), `LEVEL` 0–100 (100). Silent with **quiet_mode** on |
| `PLAY_MIDI FILE=<name>` | Play a MIDI file from the `midi` folder in the config folder on the buzzer: `SPEED` (1.0), `LEVEL` (60), `TRANSPOSE` (0), `CHANNEL` (0). Without `FILE` it lists the files |
| `STOP_MIDI` | Stop the MIDI playback |
| `C5_DOORS` | Shows whether the top and front doors are open |
| `C5_PREPARE_MACHINE` | Homes X/Y and docks an attached head |

## Mainboard and power supply fans

The mainboard has two fans of its own: one cooling the board and the X/Y/Z
motor drivers, and one in the power supply. Stock runs both at full speed
whenever the motors are powered or a hotend is heating. OpenCreator only runs
them as fast as the printer needs, so they are much quieter most of the time.

- **Mainboard fan:** follows the mainboard chip's own temperature. Off below
  54.5 °C, from 30% at 54.5 °C up to full speed at 65 °C, and at least 40%
  while the motors are powered, for the drivers.
- **Power supply fan:** follows the power supply's estimated load, from the
  hotends' heater power and the motors. 30% at light load, at least 50% while
  a hotend is heating, full speed at about 120 W. It never runs slower than
  the mainboard fan. Once the load is gone it keeps running for a minute at
  most 80%, then stops.

Both ramp up and down smoothly instead of switching between off and full. They
are checked every second on their own timer, so long commands such as PID
calibration, heat-up waits or homing don't stop them.

During input shaper, VFA and ripple calibration both fans are held at 50%,
so their vibration stays the same through the measurement.

`C5_BOARD_FANS` shows both speeds, the mainboard temperature and the
estimated load. `C5_BOARD_FANS HOLD=0.5` holds both fans at 50% (`HOLD=-1`
releases them), and any setting can be changed until the next restart, e.g.
`C5_BOARD_FANS MAX_TEMP=65`. To keep a change, edit `[c5_board_fans]` in
`printer.base.cfg`.

## MCU temperatures

Fluidd and Mainsail show the temperature of the mainboard chip
(`mainboard_mcu`) and of the toolhead board's chip (`toolhead_mcu`). They are
only for keeping an eye on things; the mainboard one also drives the
mainboard fan.

## Motion guard

The motion guard watches the X, Y and Z motors for skipped steps and stalls
during a print, from the mainboard's own motor control. It is off by default,
as it reported too many false alarms while the motors were crawling or
holding still. `C5_MOTION_GUARD ENABLE=1` turns it on until the next restart
(`ACTION=pause` to pause the print instead of warning), and
`C5_MOTION_STATUS` shows what it has counted.

## Wired Ethernet

The Creator 5 only has Wi-Fi, and FlashForge's firmware has no drivers for USB network
adapters. OpenCreator adds them, so a USB Ethernet adapter in the printer's USB port
gives it a wired connection. Android USB tethering works the same way.

| Adapter | Examples |
|---|---|
| Realtek RTL8152, RTL8153, RTL8156 | Most USB Ethernet adapters, 100 Mbit to 2.5 Gbit |
| ASIX AX88772 | 100 Mbit adapters |
| ASIX AX88179, AX88178A | Gigabit adapters |
| Standard CDC ECM / NCM | Adapters that use the generic USB network class |
| RNDIS | Android phones with USB tethering on |

Plug the adapter in and connect it to your router; within about 10 seconds it gets an
address by DHCP, like Wi-Fi does. It can be plugged in or out while the printer is on.

- **The cable is used while it's in.** Wi-Fi stays connected, and if the cable is
  pulled out or loses its link, the printer goes back to Wi-Fi at once.
- **The adapter has its own IP address**, different from the printer's Wi-Fi one.
  Find it in your router's list of devices, and use it in your browser and slicer.
- **SoC installs only.** On a [Raspberry Pi tunnel](../cfw/rpi-klipper.md) install the
  printer's USB port talks to the Pi, so this isn't used.
- **Kernel 2.0.7 or 2.0.8.** The drivers were built and checked for FlashForge's kernel
  packages 2.0.7 and 2.0.8 only, and aren't loaded on others. Over SSH,
  `ls /usr/prog/PROGRAM/kernel/` shows which one the printer has.

If the adapter isn't picked up, `/usr/data/logs/usb-ethernet.log` says why, and
`ip addr` over SSH shows the adapter and its address.
