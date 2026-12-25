---
description: "Vibration measured on a Creator 5 Pro before and after OpenCreator's motor ripple correction."
---

# Motor-noise measurements

These measurements are from a Creator 5 Pro using its toolhead accelerometer.
They describe the tested printer and firmware changes; repeated moves can
vary considerably, especially inside a frame resonance.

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

See [Step interpolation](index.md#step-interpolation) and
[Ripple correction](ripple-correction.md) for the mechanisms being measured.
