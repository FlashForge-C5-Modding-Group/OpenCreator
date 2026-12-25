---
full_title: "OrcaSlicer settings for the Creator 5"
description: "Recommended OrcaSlicer and Flash Studio settings for the Creator 5 with OpenCreator: print profile, Moonraker connection and 3MF uploads."
---

# Slicer settings

These settings are for OrcaSlicer or Flash Studio with an OpenCreator printer.
The machine G-code is on the [next page](machine-gcode.md); the values the
printer reads from each file are described in the
[Slicer Configuration overview](index.md#what-the-printer-reads-from-your-file).

## Print profile

- [x] Under **Quality → Precision**, switch `Arc fitting` **off**.

    OpenCreator's Klipper turns every arc back into straight segments of
    1 mm (`[gcode_arcs] resolution: 1.0` in `printer.base.cfg`), so arc
    fitting gains nothing in quality and only adds work for the printer.

- [x] Under **Others → G-code output**, switch `Label objects` and `Exclude objects` **on**.

    This lets adaptive bed meshing work correctly, and lets you exclude objects from the
    touchscreen and Fluidd/Mainsail. KAMP places the purge line by the object
    outlines too: without them, the
    [purge line for every tool](../../reference/print-workflow/print-start.md#preparation-order)
    is left out.

- [x] For multi-tool prints with [notower](machine-gcode.md#notower),
  switch the **prime tower off**.

## Printer profile

These settings control how the slicer connects and sends prints.

### Connection

- [x] Click the Wi-Fi connect button (next to the printer) and change the host type to `Moonraker`.
- [x] Remove any serial numbers or API keys.

### Printer settings

- [x] **Printer Agent:** switch to `Moonraker`.
- [x] **Use 3MF instead of G-code:** switch from `on` to `off`.
- [x] **Disable set remaining print time:** `off`.

[![OrcaSlicer printer settings, Basic information: Printer Agent set to Moonraker, Use 3MF instead of G-code and Disable set remaining print time both unticked](../../assets/images/orca-printer-settings.png){ .oc-shot loading=lazy }](../../assets/images/orca-printer-settings.png)

!!! tip "3MFs"
    `.gcode.3mf` files will get automatically changed to normal `.gcode` on
    upload, so to optimize file size uploading, you may use it. This has a
    downside of unzip / parse time being much higher, but the time you save via
    internet uploading could be worth it.

OpenCreator's Moonraker component `opencreator_3mf` does this: it repacks the
upload as a `.ufp` file (`part.gcode.3mf` becomes `part.ufp`), which Moonraker
then unpacks into G-code with its thumbnail. Only the first sliced plate in the
3MF is used. A 3MF without sliced G-code is refused with
`Unable to read 3MF <file>: 3MF contains no sliced plate gcode`.

## Optional / niceties

!!! tip "Faster retractions"
    Set retraction and deretraction speed to 45 on all extruders. It should make it much faster,
    and doesn't seem to cause much stringing.

!!! tip "Lower Z-hop"
    Set Z-hop height to 0.3 on all extruders. It reduces stress on the Z axis and makes your
    prints slightly faster.
