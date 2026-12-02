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

1. **Safety check.** It refuses during a print.
2. **Homes and docks.** A tool on the toolhead is docked first, so it also
   runs from the recalibrate dialog with nobody at the printer. It stops only
   if a tool is missing from its dock.
3. **Picks up T0** (the weight it prints with) and parks at `Z100`,
   `X130 Y130`, as stock does.
4. **Calibrates each motor's own ripple** with the accelerometer, X then Y:
   the 1, 2, 4, 6 and 8 times per motor cycle ripples together, in both
   directions. A quick sweep first finds the up to 4 speeds where that motor
   vibrates most (usually where its ripples cross the frame's resonance), and
   it calibrates there; about three and a half minutes a motor. Then the
   new correction, the old one and no correction are measured alternately
   (old, new, off, off, new, old). Each ripple keeps whichever wins both
   times and by at least 5% on average, so one lucky or unlucky reading
   doesn't decide. A ripple is judged only where its frequency can be
   measured (20 Hz and up), and in a direction where its correction would
   add vibration it's turned off instead of riding along with the others.
   How it works and what it measured:
   [Quieter motors](motor-noise.md#ripple-correction).
5. **Saves.** `SAVE_CONFIG` writes the corrections to `printer.cfg` and
   restarts Klipper.

Run it if you see VFA lines on your prints, and again after changing motors or
re-tensioning belts.

`MCLIB_RIPPLE_CALIBRATE STEPPER=stepper_x FIT=AUTO` tries one value per ripple
for all speeds instead of one per speed. It uses one value only where every
speed agrees with it and an extra speed the fit didn't use confirms it;
anything else stays per speed. `FIT=SPEEDS` (one value per speed) is the
default, because on the test printer most ripples did change with speed.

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
