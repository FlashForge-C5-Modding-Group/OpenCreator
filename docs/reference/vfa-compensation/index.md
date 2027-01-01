---
full_title: "VFA calibration on the Creator 5"
description: How VFA (vertical fine artifact) calibration works on the stock Creator 5 firmware and on OpenCreator.
---

# VFA compensation

VFA (vertical fine artifacts) are fine, evenly spaced vertical lines on
printed walls. They come from small ripples in how the X and Y motors turn,
and from the belts, as their teeth run over the pulleys and idlers. At certain
speeds a ripple matches the frame's resonance and shakes the toolhead enough
to show on the print.

The compensation on these pages is for the motors' part. Lines from the belts
can remain.

The Creator 5's mainboard drives its motors through FlashForge's MCLib motor
library, which can cancel these ripples. It adds a small opposite ripple to
each motor's current. The stock firmware corrects three ripples per motor:
once, twice and four times per motor cycle (`td1`, `td2` and `td4`), each
with an amplitude and two phases, one per direction of travel. Calibration
measures those numbers with the toolhead's accelerometer.

OpenCreator replaces that fixed, single-speed approach with per-speed tables
for five ripples, checks each proposed correction against the previous one
and against no correction, and saves the result. The mainboard applies the
selected correction continuously while the motor turns.

| Page | What it covers |
| --- | --- |
| [OpenCreator calibration](calibration.md) | Running `VFA_MOTORS`, its safety and measurement sequence, and how correction behaves during a print |
| [Commands and saved values](commands.md) | Menu commands, low-level measurement commands, configuration options, saved tables and troubleshooting |
| [Stock calibration](stock-calibration.md) | The factory routine, OpenCreator's optional stock-damping calibration, and a stock/OpenCreator comparison |

For the motor physics, step interpolation, measurements and the relationship
to Prusa's phase stepping, see [Quieter motors](../motor-noise/index.md). For
the mainboard implementation, see
[MCLib and motor control](../architecture/motor-control.md#vfa-correction).
