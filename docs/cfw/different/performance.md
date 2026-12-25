---
full_title: "Creator 5 performance and motion vs stock"
description: OpenCreator's host performance, handling of short moves, and motor VFA compensation compared with stock firmware.
---

# Performance and motion

## Up to 3x* better performance

With our custom compiled special ingredients that we sprinkle into our custom firmware, you are less likely to ever run into a Timer Too Close, or Motor Too Far In The Past, and can run a print without a purge tower without the printer crashing.

(* - 3x best case scenario, most of the time from 1.5 to 2x from completely stock 1.9.9)

## No slowed-down short moves

Since 1.9.9, stock firmware avoids Timer Too Close by slowing down short moves,
whether your print needed it or not:

- Every move of 0.75 mm or less is slowed so it takes at least 2.5 ms. A 0.2 mm
  move can go no faster than 80 mm/s, however fast the slicer asked for.
- Any short move that extrudes (0.75 mm or less across) is capped at 80 mm/s.
- On top of that, the motion planner limits acceleration on them. In 1.9.9,
  always: short moves to 5000 mm/s², and short extruding moves to 80 mm/s at
  1500 mm/s². In 2.0.0, moves of 0.3 mm or less are limited to 10000 mm/s², and
  extruding moves of 0.5 mm or less to 120 mm/s at 5000 mm/s². That applies when
  moves come in faster than 80 a second (fully from 200), and for the first 100
  moves of a print.

Curves, arcs, small details and fine infill are made of exactly these short
moves, so stock prints them slower than the slicer planned for.

OpenCreator CFW has none of these limits: every move runs at the speed in your
G-code. We keep up with the moves instead of slowing them down (see
[above](#up-to-3x-better-performance)).

## Better VFA compensation

FlashForge keeps a lot of their special sauce for their VFA calibration disabled. We fix up their disabled options and make it better.

OpenCreator cancels each X/Y motor's own ripple at every speed. **VFA** in
Calibrations measures it with the accelerometer in about 5 minutes, and keeps
a correction only where it measurably helps. See
[Quieter motors](../../reference/motor-noise/index.md) and
[VFA correction](../../reference/architecture/motor-control.md#vfa-correction).

Read the wiki page on [VFA Compensation](../../reference/vfa-compensation/index.md).
For toolchange speed and the mainboard motor-control differences, see
[The difference with OpenCreator](index.md).
