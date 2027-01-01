---
full_title: "Creator 5 calibration"
description: "Calibrating a Creator 5 or 5 Pro with OpenCreator: bed mesh, input shaper, pressure advance, PID, tool offsets and motor ripple."
---

# Calibration

OpenCreator can reuse the input shaper and heater PID values measured by the
stock firmware. It measures its own bed mesh, and provides calibration for
tool alignment, dock positions, pressure advance, input shaping and motor
ripple. Start with [First-time setup](first-time-setup.md) to see what a new
installation already has and what is worth recalibrating.

The [calibration menus](menus.md) wrap the common commands in confirmation
dialogs. Tool alignment has its own detailed pages:

- [Flow calibration](flow-calibration.md): the factory eBoard pressure-advance
  waveform test used by print start.
- [Tool offsets and docks](tool-calibration.md): nozzle X/Y/Z alignment, baby
  stepping, and the physical pickup coordinates.
- [VFA compensation](../vfa-compensation/calibration.md): per-motor,
  per-direction ripple correction at the speeds where vibration is worst.
- [Cartographer bed scanning](cartographer.md): faster bed meshes with an
  optional eddy current probe.

## Input shaper graphs

`CALIBRATE_INPUT_SHAPER_GRAPH` does the same as `CALIBRATE_INPUT_SHAPER`
(measures both axes, applies the recommended shaper and saves it; add `SAVE=0`
to save later), and also draws a graph of each axis on the printer, the same
graph Klipper's `calibrate_shaper.py` makes on a PC. It is under
**Calibrations** in Fluidd's and Mainsail's macros.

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

## Host pressure-advance test (OpenCreator, experimental)

A host-side pressure-advance test is in development on a separate branch and
isn't in the current release; see the **host_pressure_advance** row in
[How to toggle features](../../cfw/toggle-features/index.md#switches).

This is distinct from the factory eBoard test described in
[Flow calibration](flow-calibration.md), and from the ordinary Klipper
`SET_PRESSURE_ADVANCE` setting used while printing.
