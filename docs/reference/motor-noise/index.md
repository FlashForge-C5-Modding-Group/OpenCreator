---
description: How OpenCreator makes the Creator 5's X and Y motors quieter, step interpolation and ripple correction, with measurements.
---

# Quieter motors

!!! note "New in Beta 1"
    The lag-compensated correction and the **VFA** calibration below are new in
    [Beta 1](../beta-1.md), with its mainboard firmware.

!!! danger "After updating: recalibrate VFA"
    This version changes how the mainboard corrects the motors. Motor
    corrections saved before it (`ripple_<n>` in `printer.cfg`) **don't work
    with it and are switched off** until you calibrate again. Run **VFA**
    (`VFA_MOTORS`, or **Calibrate now** in the dialog), about 5 minutes. Until then the
    printer shows a red warning and a dialog at every start.

The Creator 5's mainboard drives the X, Y and Z motors itself, through
FlashForge's MCLib motor control (see
[VFA compensation](vfa-compensation.md)). OpenCreator changes two things in
it to make the motors quieter, mostly at printing speeds up to about
100 mm/s:

- **Step interpolation** follows the real move between steps.
- **Ripple correction** cancels the motors' own wobble, calibrated per motor
  with the toolhead accelerometer.

## Step interpolation

Klipper sends the mainboard a step for each 1/16 of a full step. Between
steps the mainboard moves the motor smoothly on to the next one, about
20,000 times a second. Stock guesses when the next step comes by assuming it
takes as long as the last one. That is right at a steady speed but wrong
whenever the speed changes, so the motor runs ahead or falls behind and then
snaps back on the next step. Speed changes are constant in a print:
acceleration, input shaping and pressure advance all change it.

On OpenCreator the mainboard's step queue already knows exactly when the next
step is due, so the motor is moved on at the real rate. After the last step
of a move it stays on that step, instead of running nearly a step past it
like stock does.

Nothing changes on the Klipper side: homing, endstops and positions work as
before.

## Ripple correction

A stepper motor doesn't turn perfectly evenly. Its detent torque and the
shape of its current give it a small wobble at fixed multiples of its
electrical cycle (four full steps). On the Creator 5 the strong ones are 2,
4, 6 and 8 times per cycle; 4 is once per full step. The wobble shakes the
toolhead at those frequencies, so it moves with speed: at 10 mm/s the
once-per-step wobble is at 49 Hz, at 20 mm/s at 99 Hz. That is most of the
hum you hear at printing speeds.

Ripple correction adds a small opposite current to each motor at those
multiples, timed to the motor's position. What the motor needs is the same at
every speed, but the mainboard's current control lags behind what it's told,
more so the faster the ripple. So the mainboard works out that lag from its own
settings and sends each correction ahead of it, by the right amount for the
current speed. A correction measured at slow speed then holds at fast speed:
each multiple has up to six calibrated points, and past the fastest one the
last value carries on instead of fading out. That covers travel speeds up to
about 560 mm/s of belt travel, where the mainboard's high-speed mode takes over.

It is calibrated per motor, and per direction of travel, with the toolhead
accelerometer.

### Calibrating

Run **VFA** from Calibrations in Fluidd or on the touchscreen, or send
`VFA_MOTORS` in the console. It homes, docks the tool on the toolhead if there
is one, picks up the first tool (the weight it prints with), parks in the
middle, calibrates
X and then Y, and ends with `SAVE_CONFIG`. Add `AXIS=X` or `AXIS=Y` for one
motor, or `SAVE=0` to leave saving for later. Underneath it runs
`MCLIB_RIPPLE_CALIBRATE STEPPER=stepper_x` (and `stepper_y`). **VFA +
Graphs** (`VFA_MOTORS_GRAPH`) also measures each motor before and after and
draws a graph of each into `vfa/` in the config folder.

For each motor it moves along the diagonal that turns only that motor. First a
quick sweep (20 speeds spread on a log scale from 10 to 150 mm/s, about 35
seconds) finds where it
vibrates most: usually where the 4, 2 and 1 times ripples cross the frame's
resonance, around 13, 27 and 50-55 mm/s on a Creator 5 Pro, plus one faster
speed. It then calibrates the 1, 2, 4, 6 and 8 times ripples together at up to
4 of those speeds (8, 15, 30, 60 and 120 mm/s if nothing stands out). It takes
about two and a half minutes a motor. Each speed prints the vibration before
and after, in nm:

```
stepper_x at 15 mm/s motor (nm): h2 fwd 2002.7 -> 63.0, rev 2063.6 -> 73.6; h4 fwd 2186.9 -> 162.7, rev 1321.3 -> 248.1; ...
```

Run it again after changing motors or belts. Corrections saved before this
version (`ripple_<n>` in `printer.cfg`) are ignored, because they had the lag
inside them; the new ones are saved as `vfa_<n>`. While a motor has only old
ones, Klipper lists a warning, and every start shows a red console error and a
**RECALIBRATE VFA NOW** dialog with a red **Calibrate now** button.

### How it finds the correction

Each multiple shakes the toolhead at its own frequency, so one move measures
all of them. At each speed it measures with the corrections as they are, then
with two small test corrections on every multiple at once; the vibration
changes in proportion, which gives the correction that cancels each one. Two
more moves refine them together, and a correction is only kept if it takes off
at least 20%. Both directions are measured on the same out-and-back move, and
each speed starts from the last one's corrections. A multiple is only
calibrated at a speed where its frequency is between 20 and 700 Hz: below
20 Hz the accelerometer's noise swamps it. Corrections are capped at 0.06 A;
good ones on the Creator 5 stay under 0.05 A.

Then it checks the mainboard's lag: if any were left over, each multiple's
corrections would turn steadily with speed. It tries delays from 0 to 400 µs
and takes the one that makes them agree best, but only if it tightens them by
at least 20%; otherwise the old delay stays. It saves it with them
(`vfa_delay`).

Last, the new corrections, the old ones and none at all are measured
alternately (old, new, off, off, new, old), so a drift during the run weighs
on all three alike. The 1x and 2x multiples are measured at the calibrated
speeds: their corrections change slowly with speed, and the quick sweep's
short moves are too noisy for them. The 4x to 8x multiples are measured over
the quick sweep's 20 speeds, with each reading's noise taken off: between its
points the table is interpolated and past its ends held, their corrections
turn fast with speed, and before the check covered the sweep, tables that
were best at every calibrated speed added vibration at 10 and 20 mm/s. Each
multiple is judged on its own: it
takes the new correction only if that beats the old one in both pairs and by
at least 5% on average. Then, per direction, if no correction beats the
chosen one the same way, that direction is turned off. When the delay
changed, old or new is first chosen for all multiples together, since old
corrections only fit their own delay. If nothing changes, the old correction
stays, nothing is saved, and the console says the calibration didn't reduce
the vibration. Otherwise it prints, per multiple, which it kept and the mean
vibration with the new, the previous and no correction, forward and reverse.

The other commands and the `[mclib_ripple]` options are listed on
[VFA compensation](vfa-compensation.md#macros-and-options).
`MCLIB_RIPPLE_MEASURE STEPPER=stepper_x SPEED=30` shows the vibration at each
multiple at one speed, and `MCLIB_SET_RIPPLE STEPPER=stepper_x` shows the
saved corrections and delay. How the mainboard applies them is on
[MCLib and motor control](architecture/motor-control.md#vfa-correction).

### With VFA compensation

[VFA compensation](vfa-compensation.md) corrects the 1, 2 and 4 times
ripples with one value each. On the mainboard both are now one correction: a
ripple with a calibrated table uses the table at every speed, and one without
uses its VFA value as before.

### Fans during calibration

Calibration holds the mainboard and power supply fans at 50% and waits for
them to settle before measuring, like input shaper and VFA calibration do.
Otherwise they speed up as the mainboard warms during the test, and their
changing vibration throws the measurements off.

## Measured: lag-compensated correction

Creator 5 Pro, toolhead accelerometer, board fans held at 50%. Vibration at the
2, 4, 6 and 8 times ripples, above their noise, both directions added, in nm.
Before is the earlier ripple correction (tables that faded out past their
points) with VFA; after is the new correction, calibrated once at 8 to
120 mm/s. 150 mm/s is past the fastest calibrated speed.

| Motor speed | X before | X after | Y before | Y after |
|---|---|---|---|---|
| 15 mm/s | 3600 | 454 | 2384 | 164 |
| 30 mm/s | 1115 | 1656 | 781 | 959 |
| 60 mm/s | 299 | 86 | 343 | 265 |
| 120 mm/s | 90 | 125 | 59 | 62 |
| 150 mm/s | 0 | 23 | 8 | 0 |
| **All speeds** | **5103** | **2344** | **3575** | **1449** |

Overall the motors' own ripple is down 54% on X and 59% on Y. 30 mm/s puts the
2x ripple at 74 Hz, inside the frame's 55–80 Hz resonance, where the same move
repeated reads 178 to 642 nm with the correction and about 3000 nm without it.
So single readings there vary several times over; the 30 mm/s row is that
scatter, not the correction getting worse. Calibration takes about two and a
half minutes a motor instead of about ten.

Against the stock damping alone, measured with its speed sweep
(diagonal moves at 20–300 mm/s print speed, mm/s², the average in each speed
range), both in the same session:

| Motor | Ripple | 20–40 mm/s | 40–80 | 80–130 | 130–200 | 200–300 |
|---|---|---|---|---|---|---|
| X | 1x | 48 → 32 | 177 → 82 | 80 → 61 | 112 → 98 | 178 → 151 |
| X | 2x | 413 → 108 | 106 → 46 | 67 → 54 | 174 → 120 | |
| X | 4x | 168 → 52 | 68 → 32 | 146 → 47 | | |
| Y | 1x | 36 → 36 | 107 → 96 | 126 → 78 | 152 → 108 | 186 → 195 |
| Y | 2x | 277 → 52 | 183 → 135 | 268 → 167 | 140 → 92 | |
| Y | 4x | 154 → 59 | 208 → 135 | 128 → 53 | | |

All three ripples together: 54% less on X and 42% less on Y. Above 120 mm/s of
motor speed (about 85 mm/s print speed on these diagonal moves) nothing was
calibrated, so those columns are the held corrections. Blank cells are above
what the accelerometer can measure.

## Measured: step interpolation and the first ripple correction

Creator 5 Pro, toolhead accelerometer, board fans held at 50% throughout. The
new firmware (step interpolation plus calibrated ripple correction) is the
average of three sessions, against the firmware before these changes. Numbers
are how much less the toolhead shakes, in three frequency bands:
10–100 / 100–300 / 300–800 Hz. "Diagonal" moves one motor only.

| Move | Change |
|---|---|
| Y 5 mm/s | −24% / −39% / −58% |
| Y 10 mm/s | −37% / −38% / −52% |
| Y 20 mm/s | −42% / −54% / −45% |
| Y 80 mm/s | −4% / −30% / +1% |
| X 5 mm/s | −40% / −15% / −17% |
| X 10 mm/s | −34% / +18% / −4% |
| X 20 mm/s | −23% / −42% / −36% |
| X 40 mm/s | +2% / −27% / −4% |
| X 80 mm/s | −12% / −22% / −9% |
| X 150 mm/s | −11% / −6% / −4% |
| Diagonal 5 mm/s | −34% / −29% / −16% |
| Diagonal 20 mm/s | −32% / −62% / −14% |
| Diagonal 80 mm/s | +2% / −14% / −13% |
| Slow speed changes | −2 to −17% / −6 to −10% / −5 to −14% |

Repeating the same test 15 minutes apart moves single numbers by up to about
±30%, so read small changes as no change. At the speed each point was
calibrated at, the wobble it targets drops by 75 to 95%. The rest of the
vibration is the frame and belts, which this doesn't touch; input shaping
handles that.

## Inspiration: Prusa's phase stepping

This work builds on what Prusa Research published about
[phase stepping](https://blog.prusa3d.com/phase-stepping-how-we-busted-vibrations-and-improved-print-quality-on-the-xl-printer-with-just-a-firmware-update_94793)
on the Original Prusa XL (firmware 6.0) and later the CORE One. They showed
that every stepper motor turns slightly unevenly in its own way, which causes
both noise and vertical fine artifacts, and that correcting each motor's drive
signal, calibrated by moving the head diagonally at several speeds while
recording the toolhead accelerometer, removes most of it. Prusa reported over
96% less motor vibration on the XL. Their
[help article](https://help.prusa3d.com/article/phase-stepping_673616) covers
the calibration.

What we took from it: per-motor correction of the motor's own ripple,
calibrated with the accelerometer on moves that turn one motor at a time, at
several speeds. No Prusa code is used. What differs on the Creator 5:

| | Prusa phase stepping | OpenCreator |
|---|---|---|
| Motor driver | Trinamic stepper drivers | The mainboard's own motor control (MCLib), adding a correcting current |
| Steps | Replaced: the firmware drives the motor phases from the motion plan (hence the name) | Kept: Klipper still sends steps, the mainboard follows the real move between them |
| Correction | Per motor and direction | Per motor and direction, with a table of corrections per speed |
| Crash detection | Turned off while it's on | Not affected (skipped step detection is the separate, optional motion guard) |

## Why not full phase stepping

Prusa's phase stepping has the printer's computer send the motor's exact path
instead of steps. Step interpolation already follows the path to within a
fraction of a 1/16 step, and the measurements show the remaining noise is the
motors' wobble, not step size. So OpenCreator does the part that removes it,
the ripple correction, without changing how Klipper talks to the mainboard.
