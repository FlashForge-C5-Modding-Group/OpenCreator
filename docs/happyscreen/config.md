---
full_title: "HappyScreen config file reference"
description: "The sections and options of happyscreen.cfg: hardware, macros, commands, look and home screen."
---

# Config file

`happyscreen.cfg` is a plain text file with sections, like Klipper's. On OpenCreator it is in the
config folder, so you can edit it in Fluidd or Mainsail. Most options can be changed on the
screen, which saves them for you. Restart the screen after editing it by hand.

The [default file](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/happyscreen.cfg) lists every option with a comment.

## Hardware

Only what is named here is shown. The [first setup](your-firmware.md#the-first-setup) writes these sections for a
new printer.

```ini
[monitored_sensor "extruder"]
display_name: Extruder
color: red
controllable: true

[monitored_sensor "temperature_sensor chamber"]
display_name: Chamber
color: blue
controllable: false

[fan "fan_generic side_fan"]
display_name: Side fan

[led "neopixel case_light"]
display_name: Case light
```

- The name in quotes is Klipper's own, exactly as in `printer.cfg`.
- `color` is `red`, `purple`, `blue` or a number from 2 to 18 for
  [LVGL's palette](https://docs.lvgl.io/8.3/overview/color.html#palette).
- `controllable: true` lets a tap set its temperature.
- A light on an `output_pin` takes `pwm: true` when it can be dimmed, `false` when it only switches.

Names that HappyScreen has a translation for are translated, such as `Bed`, `Chamber Heater` or `Part Cooling`.

## Macros

```ini
[macro "CLEAN_NOZZLE"]
display_name: Clean nozzle
icon: extrude
```

A macro without a section can still get a button in **Settings**, **Home**, **Macro buttons**. It then gets
a name and an icon made from its own name.

## Sections

| Section | What is in it |
| --- | --- |
| `[ui]` | Everything about the screen itself: language, timeouts, home pages, sidebar, clock, presets |
| `[theme]` | `mode: dark` or `light`, `primary_colour`, `secondary_colour` and the other colours |
| `[moonraker]` | `host` and `port`, then `host_2` and `port_2`, `host_3` and `port_3` and so on for more printers. `use` is the number of the one it shows |
| `[default_macros]` | What the cooldown, extrude, retract, load and unload buttons run |
| `[commands]` | Shell commands for restarting the screen, factory reset, the support ZIP and Wi-Fi. Without one, its button is hidden |
| `[mmu]` | The materials and brands offered for a spool |

## Options worth knowing

All of these are in `[ui]`:

| Option | What it does |
| --- | --- |
| `first_setup` | `true` while the setup isn't done. A config with hardware or macros in it, or without this option, never gets the setup |
| `display_rotate` | Turns the picture: 0 to 3, in quarter turns |
| `display_sleep_sec` | Seconds until the screen turns off, `-1` for never |
| `wake_on_print` | `true` turns the screen on again when a print starts |
| `display_sleep_backlight` | `true` turns the backlight off too |
| `chamber_temp_sensor` | The sensor shown as the chamber on the print page |
| `preheat_presets` | `PLA 220/60, ABS 250/100/65` and so on: nozzle, bed and, on a printer with a chamber heater, the chamber. Without the third number it's 60 for ABS, ASA, PC and PA and off for the rest |
| `extruder_select_tool_change` | `true` picks a tool up with its `T` macro, `false` only activates its extruder |
| `log_level` | `info`, `debug` or `trace` |
