# Slicer Configuration for Orca / Flash Studio

A collection of configurations and settings for Custom Firmware OpenCreator.

## New - OrcaSlicer Cloud Profile
For those who do not want to do this manually, we now have an Orca Cloud Profile!
Check it out [here](https://cloud.orcaslicer.com/b/4e8284d5f077)

## OrcaSlicer Plugin
For those who want to replicate FlashForge's send dialogs, you can now use our
OrcaSlicer 2.5.0 plugin! Just set it as a slicer pipeline plugin. Check it out
[here](https://cloud.orcaslicer.com/p/499aed191b01)

## What the printer reads from your file

You don't need a print start macro in the slicer. When a file has no
`C5_PRINT_START` line, the printer builds one from Orca's own lines in the
file: the first tool, the first-layer temperatures, the bed temperature, the
materials, the used tools, the idle temperatures and the chamber temperature.
[How a print starts](../reference/print-workflow.md#how-a-print-starts) lists every value
and where it comes from.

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
[baby stepping](../reference/printer-features.md#baby-stepping) to fine-tune the first
layer instead; it's saved per nozzle.

## Print profile

- [x] Under **Quality → Precision**, switch `Arc fitting` **off**.

    OpenCreator's Klipper turns every arc back into straight segments of
    1 mm (`[gcode_arcs] resolution: 1.0` in `printer.base.cfg`), so arc
    fitting gains nothing in quality and only adds work for the printer.

- [x] Under **Others → G-code output**, switch `Label objects` and `Exclude objects` **on**.

    This lets adaptive bed meshing work correctly, and lets you exclude objects from the
    touchscreen and Fluidd/Mainsail. KAMP places the purge line by the object
    outlines too: without them, the
    [purge line for every tool](../reference/print-workflow.md#preparation-order) is
    left out.

- [x] For multi-tool prints with [notower](../reference/print-workflow.md#notower-no-prime-tower),
  switch the **prime tower off**.

## Printer profile

These will change stuff like printer agents.

### Connection

- [x] Click the Wi-Fi connect button (next to the printer) and change the host type to `Moonraker`.
- [x] Remove any serial numbers or API keys.

### Printer settings

- [x] **Printer Agent:** switch to `Moonraker`.
- [x] **Use 3MF instead of G-code:** switch from `on` to `off`.
- [x] **Disable set remaining print time:** `off`.

[![OrcaSlicer printer settings, Basic information: Printer Agent set to Moonraker, Use 3MF instead of G-code and Disable set remaining print time both unticked](../assets/images/orca-printer-settings.png){ .oc-shot loading=lazy }](../assets/images/orca-printer-settings.png)

!!! tip "3MFs"
     .gcode.3mf files will get automatically changed to normal .gcode on upload, so to optimize file size uploading, you may use it.
     This has a downside of unzip / parse time being much higher, but the time you save via internet uploading could be worth it.

OpenCreator's Moonraker component `opencreator_3mf` does this: it repacks the
upload as a `.ufp` file (`part.gcode.3mf` becomes `part.ufp`), which Moonraker
then unpacks into G-code with its thumbnail. Only the first sliced plate in the
3MF is used. A 3MF without sliced G-code is refused with
`Unable to read 3MF <file>: 3MF contains no sliced plate gcode`.

### Machine G-code

- [x] **File header G-code:** clear it (leave it empty).
  The FlashForge profile puts a FlashForge-style time estimate there, and Orca
  also copies that setting into the end of the file, where Moonraker reads it
  instead of the real estimate. With it in place, Fluidd and Mainsail show no
  slicer time estimate.

!!! note "Files sliced before the change"
    OpenCreator's Moonraker component works around this for files uploaded from
    now on. Files already on the printer show no estimate until you upload them
    again.

- [x] Set your start G-Code to this:

```
;start_gcode
SET_PRINT_STATS_INFO TOTAL_LAYER=[total_layer_count]
M140 S[bed_temperature_initial_layer_single]
M191 S[overall_chamber_temperature]
M106 
M106 P2 S0 ; Center_Fresh_Air_Input_Fan_for_PLA30%_(80_0-255)
M106 S0 ; Model_Fan_(Heat_Break_Cooler_80-255)100%=255
M106 P3 S0 ; Filter_Unit_Fan_0-255(ABS=255)
G90
M83
;start_gcode end
```

What each line does on OpenCreator:

| Line | Effect |
| --- | --- |
| `SET_PRINT_STATS_INFO TOTAL_LAYER=…` | Gives Fluidd and Mainsail the layer count |
| `M140 S…` | Bed target. Print start has already heated the bed to the first `M140` it found in the file |
| `M191 S…` | Chamber target on a Pro; with **chamber_wait** on, it also waits for it. A Creator 5 without chamber heater ignores it (`No chamber heater on a Creator 5; M191 ignored`) |
| `M106` / `M106 S0` | Part cooling fan, full then off. Without `P`, `M106` drives the part fan; no `S` means full speed |
| `M106 P2 S0`, `M106 P3 S0` | Pro only: chamber circulation and cooling fans (`P2`) and the filter fan (`P3`). Ignored on a Creator 5 |
| `G90`, `M83` | Absolute moves, relative extrusion |

There's no `C5_PRINT_START` in it on purpose. To change print start for one
profile, for example to skip the purge line, add a `C5_PRINT_START` line with
the settings you want; see
[For one print only](../cfw/toggle-features.md#for-one-print-only). A
`C5_PRINT_START` line replaces the one the printer would build, so it then
needs `TOOL`, `HOTEND` and `BED` itself.

- [x] **Remove or comment out some G-code Print End (Newer versions of the profile):**
    `G1 X150 Y150 E-1.2 F12000`

    The printer runs `C5_PRINT_STOP` by itself at the end of the file
    (heaters off, tool docked), see
    [Ending, cancelling and pausing](../reference/print-workflow.md#ending-cancelling-and-pausing).
    The end G-code doesn't need to park or turn anything off.

- [x] **Layer change G-code:**
  - Add `SET_PRINT_STATS_INFO CURRENT_LAYER={layer_num + 1}` to its own line, so the "current layer" is updated every layer and make Fluidd show it.
  - Optional: Add `TIMELAPSE_TAKE_FRAME` on its own line, so [Timelapse](../reference/printer-features.md#timelapse) takes a frame at every layer.

### Notower

To purge into the bucket instead of printing a prime tower, add this line to
the start G-code, with the grams to purge per tool change:

```
; poop=0.05
```

It only takes effect on prints that use more than one tool. See
[Notower](../reference/print-workflow.md#notower-no-prime-tower).
  
## Optional / niceties

!!! tip "Faster retractions"
    Set retraction and deretraction speed to 45 on all extruders. It should make it much faster,
    and doesn't seem to cause much stringing.

!!! tip "Lower Z-hop"
    Set Z-hop height to 0.3 on all extruders. It reduces stress on the Z axis and makes your
    prints slightly faster.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Print stops at once with `No hotend temperature found in G-code header; add C5_PRINT_START TOOL=n HOTEND=n BED=n` | The file has no `M109`/`M104` and no Orca config block. Check that the file is sliced by Orca with its config in the file, or add the `C5_PRINT_START` line it suggests. |
| No time estimate in Fluidd or Mainsail | Clear the **File header G-code** and upload the file again. |
| Upload of a 3MF fails with `3MF contains no sliced plate gcode` | The 3MF is a project, not a sliced file. Slice it and export the plate. |
| The wrong plate prints from a 3MF | Only the first plate is used. Export each plate on its own. |
| No adaptive mesh or purge line by the objects | Turn on **Label objects** and **Exclude objects**. |
| A Z offset in the slicer has no effect | It's ignored on purpose; use baby stepping. |
| A used tool cancels the print as empty | Every tool the print uses must have filament loaded. Check the slicer's filament-to-tool mapping. |
