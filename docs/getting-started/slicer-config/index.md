---
full_title: "OrcaSlicer setup for the Creator 5"
description: "Setting up OrcaSlicer or Flash Studio for a FlashForge Creator 5 or 5 Pro running OpenCreator."
---

# Slicer Configuration for Orca / Flash Studio

OpenCreator uses OrcaSlicer's settings and embedded config to work out how a
print should start. Set up the printer and print profiles once, then keep the
machine G-code and filament settings with the profile.

| Page | What it covers |
| --- | --- |
| [Slicer settings](settings.md) | Print profile, Moonraker connection, 3MF uploads and optional retractions and Z-hop |
| [Machine G-code and notower](machine-gcode.md) | The recommended start G-code line by line, layer changes, print end and bucket purging |
| [Slicer troubleshooting](troubleshooting.md) | Missing temperatures, time estimates, 3MF plates, adaptive meshing and Z offsets |

## OrcaSlicer Cloud Profile

For those who do not want to do this manually, we now have an Orca Cloud Profile.
[Open the OpenCreator cloud profile](https://cloud.orcaslicer.com/b/4e8284d5f077).

## OrcaSlicer Plugin

For those who want to replicate FlashForge's send dialogs, you can use our
OrcaSlicer 2.5.0 plugin. Set it as a slicer pipeline plugin.
[Open the plugin](https://cloud.orcaslicer.com/p/499aed191b01).

## What the printer reads from your file

You don't need a print start macro in the slicer. When a file has no
`C5_PRINT_START` line, the printer builds one from Orca's own lines in the
file: the first tool, the first-layer temperatures, the bed temperature, the
materials, the used tools, the idle temperatures and the chamber temperature.
[How a print starts](../../reference/print-workflow/print-start.md#how-a-print-starts)
lists every value and where it comes from.

That only works when Orca writes its config block into the G-code, which it
does by default. Keep it in, and keep the per-filament settings right:

| Orca setting | What the printer uses it for |
| --- | --- |
| Filament type | The MPC heater model for that tool (PLA, PETG, ABS and so on) |
| Nozzle temperature, initial layer | Each tool's first-layer temperature when the file has no `M109`/`M104` for it |
| Idle temperature | The temperature a docked tool waits at during the print (100 °C without one) |
| Chamber temperature (with chamber control on) | The chamber target on a Creator 5 Pro |
| Filament density | Notower's purge length per gram |
| First layer height | The nozzle Z plan |

The printer also ignores any `G92 Z…` or `SET_GCODE_OFFSET Z=…` in the file,
since nozzle Z is measured automatically. Use
[baby stepping](../../reference/printer-features/tool-calibration.md#baby-stepping) to
fine-tune the first layer instead; it's saved per nozzle.

Continue with [Slicer settings](settings.md), then copy the recommended
[Machine G-code](machine-gcode.md).
