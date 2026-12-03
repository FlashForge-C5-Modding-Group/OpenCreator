---
description: How VFA (vertical fine artifact) calibration works on the stock Creator 5 firmware and on OpenCreator.
---

# VFA compensation

VFA (vertical fine artifacts) are fine, evenly spaced vertical lines on
printed walls. They come from small ripples in how the X and Y motors turn.
At certain speeds a ripple matches the frame's resonance and shakes the
toolhead enough to show on the print.

The Creator 5's mainboard drives its motors through FlashForge's MCLib motor
library, which can cancel these ripples. It adds a small opposite ripple to
each motor's current. The stock firmware corrects three ripples per motor:
once, twice and four times per motor cycle (`td1`, `td2` and `td4`), each
with an amplitude and two phases, one per direction of travel. Calibration
measures those numbers with the toolhead's accelerometer.

## On the stock firmware

The **VFA** button on the stock touchscreen sends:

1. `G1 Z100`, then `G1 X130 Y130`: the bed down and the head to the middle.
2. `STEPPER_RESONANCE_FACTORY_CALIBRATE`, a macro in the stock
   `printer.vibration.cfg`.

That macro turns all compensation off, then calibrates X and Y with
`STEPPER_RESONANCE_SEARCH_CALIBRATE`. For each ripple and each direction, the
search:

- moves the head back and forth along one motor's axis at the speed where that
  ripple should hit the resonance, worked out from a **fixed 200 Hz**
  (`stepper_x_freq` / `stepper_y_freq`). The macro's step that would measure
  the real frequency is commented out.
- measures the vibration with no compensation, then probes four phases, then
  finer phases, then amplitudes, and settles on the best phase and amplitude.
  Each measurement is about 0.6 s from the middle of one move.
- uses the larger of the two directions' amplitudes, because the motor has one
  amplitude for both.

The results are sent to the motors straight away. The macro's `SAVE_CONFIG` is
commented out, and the stock touchscreen doesn't send one with it, so as far as
we can tell the results last until the next restart. After that the
factory-calibrated values in `printer.cfg` come back.

The stock config also has a `STEPPER_RESONANCE_DAMP_ENABLE` macro, but it sets
fixed numbers rather than calibrated ones: X off, and one hard-coded set for Y.
Anything that ran it would replace a calibration's results with those.

The calibration also doesn't check that its result is better than no
compensation. It leaves the printer's acceleration at the test's 5000 mm/s²,
and the analysis code crashes if the accelerometer gives no usable data five
times in a row.

## On OpenCreator

Run **VFA** from the touchscreen or Fluidd's *Calibrations* group, or send
`VFA_MOTORS` in the console. It's loud and takes about 5 minutes. Add `AXIS=X`
or `AXIS=Y` to redo just one motor, or `SAVE=0` to leave saving for later.

1. **Safety check.** It refuses during a print or while paused.
2. **Homes and docks.** A tool on the toolhead is docked first
   (`AFC_UNSELECT_TOOL`), so it also runs from the recalibrate dialog with
   nobody at the printer. It stops only if a tool is missing from its dock.
3. **Picks up T0** (the weight it prints with) and parks at `Z100`,
   `X130 Y130`, as stock does.
4. **Calibrates each motor's own ripple** with the accelerometer, X then Y:
   the 1, 2, 4, 6 and 8 times per motor cycle ripples together, in both
   directions. A quick sweep first finds the up to 6 speeds where that motor
   vibrates most (usually where its ripples cross the frame's resonance), and
   it calibrates there. Then the new correction, the old one and no
   correction are measured alternately (old, new, off, off, new, old): the
   1x and 2x ripples at the calibration speeds, the 4x to 8x ripples over
   the whole 20-speed sweep, since their corrections change fast with speed
   and one that only fits its calibration speeds can add vibration in
   between. Each ripple keeps whichever wins both
   times and by at least 5% on average, so one lucky or unlucky reading
   doesn't decide. A ripple is judged only where its frequency can be
   measured (20 Hz and up), and in a direction where its correction would
   add vibration it's turned off instead of riding along with the others.
   How it works and what it measured:
   [Quieter motors](motor-noise.md#ripple-correction).
5. **Docks T0 and saves.** `SAVE_CONFIG` writes the corrections to
   `printer.cfg` and restarts Klipper.

Run it if you see VFA lines on your prints, and again after changing motors or
re-tensioning belts. How the correction runs on the mainboard is on
[MCLib and motor control](architecture/motor-control.md#vfa-correction).

### Macros and options

| Command | What it does |
|---|---|
| `VFA_MOTORS` | The calibration above. `AXIS=X`, `Y` or `XY` (default `XY`), `SAVE=1` (default) or `0`, `GRAPH=1` for graphs. |
| `VFA_MOTORS_GRAPH` | `VFA_MOTORS GRAPH=1`; takes `AXIS` and `SAVE` too. Before and after calibrating each motor it runs `MCLIB_RIPPLE_SWEEP` on ripples 1, 2, 4, 6 and 8, then draws `vfa_stepper_x.png` and `vfa_stepper_y.png` into `vfa/` in the config folder. The menu says about 8 minutes. |
| `VFA_MENU`, `VFA_GRAPH_MENU` | The **VFA** and **VFA + Graphs** menu entries: a confirmation dialog that runs `VFA_MOTORS` or `VFA_MOTORS_GRAPH`. They refuse during a print. |

Underneath, each motor gets `MCLIB_RIPPLE_CALIBRATE STEPPER=stepper_x` (and
`stepper_y`). You can run it yourself after `G28`, with T0 picked up and the
head parked as above:

| Parameter | Default | Meaning |
|---|---|---|
| `STEPPER` | required | `stepper_x` or `stepper_y` |
| `HARMONICS` | `1,2,4,6,8` | Which ripples to calibrate, each 1 to 8 |
| `SPEEDS` | `AUTO` | `AUTO` picks up to 6 speeds from a quick sweep; or a list of up to 6 motor speeds, each 5 to 150 mm/s |
| `FIT` | `SPEEDS` | `SPEEDS`, `ONE` or `AUTO` (below) |
| `ROUNDS` | 2 | Refining rounds per speed, 1 to 5 |
| `PASSES` | 2 | Moves averaged per measurement, 1 to 10 |
| `SAVE` | 1 | `0` keeps the result live only, until restart. Otherwise run `SAVE_CONFIG` to keep it. |

Speeds here are mm/s of motor (belt) travel: the test moves run along the
diagonal that turns only that motor.

`FIT` decides how the speeds' results become a table:

- `SPEEDS` (default): one value per calibrated speed. On the test printer most
  ripples did change with speed.
- `ONE`: one value per ripple and direction for all speeds.
- `AUTO`: one value only where every speed agrees with it and an extra speed
  the fit didn't use (the middle of the widest gap between the calibrated
  speeds) confirms it: there it must leave no more than 10% more vibration
  than the per-speed values. Anything else stays per speed.

The `[mclib_ripple]` section in `printer.vibration.cfg` takes these options.
The shipped config sets none of them:

| Option | Default | Meaning |
|---|---|---|
| `accel_chip` | `lis2dw` | Accelerometer to measure with |
| `center` | `130, 130` | Where the test moves are centered |
| `accel` | 5000 | Acceleration of the test moves (mm/s²), put back afterwards |
| `points` | 6 | Most speeds picked from the sweep, 2 to 6 |
| `fit` | `speeds` | Default `FIT` |
| `speeds` | `8, 15, 30, 60, 120` | Speeds used when the sweep shows nothing clearly above noise |
| `sweep` | `10, 150, 10` | Range of the quick sweep (20 speeds spread on a log scale), and the default range and step of `MCLIB_RIPPLE_SWEEP` |
| `probe` | 0.015 | Size of the test corrections (A) |
| `cruise_time` | 0.5 | Steady-speed time per test move (s) |
| `passes` | 2 | Default `PASSES` |
| `fan_hold`, `fan_settle` | 0.5, 3 | Board fan speed held during the test, and the time it waits for them to settle (s) |

### Other commands

| Command | What it does |
|---|---|
| `MCLIB_RIPPLE_MEASURE STEPPER=stepper_x SPEED=20` | Vibration of ripples 1 to 8 at one motor speed (default 20, 5 to 150 mm/s), per direction, with each one's frequency and noise level. Takes `PASSES`. |
| `MCLIB_RIPPLE_SWEEP STEPPER=stepper_x` | Peak vibration per ripple over `SPEED_MIN`, `SPEED_MAX` and `SPEED_STEP` (default from `sweep`, at most 40 speeds). Also `HARMONICS` (default all 8) and `PASSES` (default 1). Writes every speed to `/tmp/mclib_ripple_<stepper>_<NAME or time>.csv`. |
| `MCLIB_SET_RIPPLE STEPPER=stepper_x` | Shows the live `vfa_delay` and `vfa_<n>` tables. `CLEAR=1` removes them until restart (back to stock damping); add `HARMONIC=<n>` for one ripple. `SAVE=1` stores the live tables for `SAVE_CONFIG`. |

All of them need X and Y homed.

### What it saves

The result goes under `[mclib stepper_x]` and `[mclib stepper_y]` in the
saved part of `printer.cfg`:

- `vfa_<n>` for ripple `n`: groups of 5 numbers, one group per calibrated
  speed (up to 6): electrical frequency (Hz), forward amplitude (A), forward
  phase (rad), reverse amplitude, reverse phase. A single group at 10000 Hz
  holds one value at every speed. Klipper refuses to start with an amplitude
  over 0.1 A.
- `vfa_delay`: the current control lag the correction runs ahead of, in µs.
  75 if unset.

Old tables named `ripple_<n>` are ignored; see
[Quieter motors](motor-noise.md#calibrating).

### Troubleshooting

| Message | What to do |
|---|---|
| `VFA calibration is unavailable during a print` | Wait for the print to end, or cancel it. |
| `VFA calibration needs all four tools in their docks: T<n> isn't` | Put that tool back in its dock and run it again. |
| `AXIS must be X, Y or XY` | Fix the `AXIS` value. |
| `Home X and Y first` | Only from the `MCLIB_RIPPLE_*` commands: run `G28` first. `VFA_MOTORS` homes itself. |
| `<stepper> VFA calibration didn't reduce the vibration; kept the previous correction and saved nothing ...` | Not a failure: the new values didn't beat the old ones, and the macro carries on with the other motor. Check the accelerometer and run it again. |
| `No accelerometer data from lis2dw`, or `accelerometer samples missing in 3 moves in a row` | The toolhead accelerometer gave no data or broken data. The previous correction is put back. Check the tool is seated, run `ACCELEROMETER_QUERY`, and try again. |
| `ripple correction needs [mclib <stepper>] and newer mainboard firmware` | The mainboard firmware is too old. Let the updater flash the boards (see [Firmware, installer and updates](architecture/firmware-and-updates.md#mcu-firmware)). |
| `Missing dock confirmation for T0..T3` right after a restart | Motion is blocked for a while after Klipper starts. Wait a minute or two and run it again. |

### The stock damping calibration

`STEPPER_RESONANCE_FACTORY_CALIBRATE` (what the stock VFA button sends) still
calibrates the stock values (`td1`, `td2`, `td4`), with OpenCreator's fixes:
it measures each motor's real resonance instead of assuming 200 Hz, uses the
whole steady-speed part of each test move and measures a move again when the
accelerometer dropped samples in it, moves the toolhead directly so a
leftover `M220` speed factor or `G92` offset can't change the test, picks one
amplitude for the least vibration over both directions, and keeps a ripple's
values only if they're 5% better overall and no more than 10% worse in either
direction. It puts the acceleration back afterwards. Those values only act on
ripples the VFA correction has no table for, so it's no longer in the menus.

It takes `AXIS=X` or `AXIS=Y` (default both) and `GRAPH=1`. It holds the
board fans at 50%, and for each motor sets the stock damping to zero and runs
`STEPPER_RESONANCE_AUTO_CALIBRATE STEPPER=stepper_x` (or `stepper_y`). If
that fails, the saved values are put back (`MCLIB_APPLY_CALIBRATION`). Its
test speeds come from `[stepper_resonance_tester]` in
`printer.vibration.cfg` (`vel_range: 20, 300, 10`), and the resonance it
measures is saved as `stepper_x_freq` / `stepper_y_freq` by `SAVE_CONFIG`.

## During a print

Calibration only finds the numbers. The cancelling happens on the mainboard,
inside each motor's own control:

- **At Klipper start** each motor's corrections go to the mainboard. Print
  start (`STEPPER_RESONANCE_DAMP_ENABLE`) restores the stock damping values,
  and print end or cancel (`STEPPER_RESONANCE_DAMP_DISABLE`) turns those off;
  the VFA correction stays on.
- **While the motor turns**, the mainboard adjusts the motor's current about
  20,000 times a second. On top of the normal current it adds a small extra
  current that rises and falls with the motor's position, one per ripple, with
  the value calibrated for the current speed and direction, sent ahead of the
  lag of the motor's current control. A ripple with no calibrated table uses
  its stock damping value. It follows the motor's actual position, so it works
  through speed changes, with nothing for Klipper to calculate per move.
- **At high speed**, the mainboard switches a motor to a separate high-speed
  control mode, which doesn't add the correction. That happens at about
  560 mm/s of belt travel: roughly 390 to 560 mm/s of toolhead speed, depending
  on the direction of travel. Walls at 300 mm/s are always corrected.

## Side by side

| | Stock | OpenCreator |
|---|---|---|
| Ripples corrected | 1x, 2x, 4x per motor cycle | 1x, 2x, 4x, 6x, 8x |
| Values | One amplitude and a phase per direction for each | Amplitude and phase per direction at each calibrated speed, at the speeds a sweep finds worst |
| Current control lag | Not accounted for, so a value only fits the speed it was tuned at | Compensated, so the correction holds at every speed |
| Checked against the old values | No | Yes, per ripple: new, old or off, whichever wins both alternating measurements by 5% |
| Saved | No (lasts until restart) | Yes, unless `SAVE=0` |
| Tools | Must be docked by hand | Docks a tool on the toolhead itself |
| Accelerometer failure | Crashes | Stops with a clear error |
