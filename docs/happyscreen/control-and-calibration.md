---
full_title: "HappyScreen control and calibration"
description: "Moving, heating, fans, macros, the console and the calibration page in HappyScreen."
---

# Control and calibration

The page below Print in the sidebar has everything for working on the printer.

[![Tiles for Move, Extruder, Preheat, Fans, Fine Tune, Macros, Console and LED](../assets/images/happyscreen/control.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/control.png)

| Tile | What it does |
| --- | --- |
| Move | Homes and moves the head and the bed. A map of the bed lets you tap where the head should go |
| Extruder | Heats a tool and pushes or pulls filament |
| Preheat | Heats the nozzles, the bed and the chamber for a material, see [Preheat](#preheat) |
| Fans | The tile shows each fan you can control with its speed. The page sets them, and also lists the ones that run by themselves |
| Fine Tune | Speed, flow, Z offset and pressure advance |
| Macros | Your macro buttons. Hold one that has a small gear for its settings |
| Console | What Klipper says and when, and a line to send G-code |
| LED | A tap switches the light, holding it opens brightness and colour |

<div class="oc-shots" markdown>

[![The extruder page](../assets/images/happyscreen/extruder.png){  loading=lazy }](../assets/images/happyscreen/extruder.png)
[![Preheat presets](../assets/images/happyscreen/preheat.png){  loading=lazy }](../assets/images/happyscreen/preheat.png)
[![The fans page](../assets/images/happyscreen/fans.png){  loading=lazy }](../assets/images/happyscreen/fans.png)

</div>
<div class="oc-shots" markdown>

[![Fine tuning](../assets/images/happyscreen/finetune.png){  loading=lazy }](../assets/images/happyscreen/finetune.png)
[![Macro buttons](../assets/images/happyscreen/macros.png){  loading=lazy }](../assets/images/happyscreen/macros.png)
[![The console](../assets/images/happyscreen/console.png){  loading=lazy }](../assets/images/happyscreen/console.png)

</div>

**Plugins' tiles are here too** (HappyScreen 0.10.2), on pages after this one. Swipe sideways to get to them; the dots
at the bottom show how many pages there are. They come by themselves when you turn a [plugin](plugins.md) on.

**Hold a tile to change its colour.** The LED tile's colour is in the row of tiles
in the same window.

[![Choosing a tile's colour](../assets/images/happyscreen/tile-colours.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/tile-colours.png)

## Preheat

The cards at the top show the heaters. The framed ones are heated when you tap a
material: tap a card to include it or leave it out. At first that is the tool in use,
the bed and the chamber.

- **Nozzle T0 to T3** are the printer's real toolheads, and any of them can be heated
  together. They stay in their docks. A printer with one nozzle shows a single
  **Nozzle**, however many filaments an ACE or another MMU feeds it.
- **Chamber** shows up on a printer with a chamber heater, such as the Creator 5 Pro.
  ABS/ASA warms it to 60 °C. A material without a chamber temperature turns it off.
- **Infinite preheat** keeps the heaters on until you turn them off. Without it, Klipper
  turns them off after its idle time, 10 minutes on OpenCreator. The motors stay on as
  well. It lasts until you switch it off or Klipper restarts; pausing and resuming a
  print also ends it on OpenCreator. Don't leave the printer alone with it.

From HappyScreen 0.9.5 on, the materials are PLA, PETG, ABS/ASA, PC/HT (275° nozzle, 110°
bed, 65° chamber) and TPU, and you can change them under **Settings**, **Prints**,
**Preheat temperatures**. Older versions can only change the temperatures there.

- Tap a temperature to change it.
- Tap a name to rename the material, move it or remove it.
- **Add a material** adds your own, and **Restore** brings the original ones back.

## Calibration

**Settings**, **Calibration** lists the printer's calibrations and what each is for.

[![The calibration page](../assets/images/happyscreen/calibration.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/calibration.png)

- On OpenCreator it uses OpenCreator's own menus. **Maintenance** shows the print hours
  since the last one and what to do; it also comes up by itself
  [every 100 print hours](../reference/printer-features/other-features.md#maintenance-reminder).
- On another Klipper printer it offers Klipper's calibrations that the printer is set
  up for: gantry level, Z tilt, bed screws, bed mesh, input shaper and the temperature
  tuning of nozzle and bed. It homes first when that is needed, and asks whether to save.
- **Choose calibrations** adds or removes any of them, or any other macro.

Nothing starts without asking, and nothing starts during a print.

## Switches

**Settings**, **Switches** turns the printer's options on and off, such as the purge
line or bed leveling before a print. They are the switches Fluidd and Mainsail show, so
a change in one is a change in all.

[![The switches page](../assets/images/happyscreen/switches.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/switches.png)
