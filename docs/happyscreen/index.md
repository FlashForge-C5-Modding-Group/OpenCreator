---
full_title: "HappyScreen: a touchscreen for Klipper printers"
description: "A touchscreen for Klipper printers that runs your own Lua and Python plugins, written once for every device. What it can do, and how to get it."
---

# HappyScreen

[HappyScreen](https://github.com/FlashForge-C5-Modding-Group/HappyScreen) is a touchscreen interface for Klipper printers. It draws
straight to the printer's own display and talks to Moonraker, so it needs no
desktop, no browser and no phone. On the Creator 5 it takes
about 2 MB of memory for itself. Tools may show about 7 MB, but the rest is the program
file, which Linux can drop from memory when something else needs the space.

It is the recommended touchscreen for OpenCreator, and it also runs on other
Klipper printers.

[![HappyScreen's home screen: the last print, temperatures, filament, fans and light](../assets/images/happyscreen/home.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/home.png)

## Runs your own apps

HappyScreen isn't only a menu for your printer. With [HappyPlugins](plugins.md), Python and native apps run
**inside** of it: they draw on its pages and get your touches there. A game, a camera viewer, a tool for your
workshop: if you can write it, it can be on your printer.

**Write it once, and it runs everywhere:** the same Lua and Python files work on a Creator 5, a Raspberry Pi and
[the other devices plugins run on](plugins.md#write-once-run-everywhere), without compiling anything.

- **Easy to start:** a tile and a page are a few lines of Lua, and `import happyapp` gives a Python app the screen.
- **Native apps for full speed:** C and C++ apps draw on the same pages and get the touches there, fast
  enough for games and smooth animations.
- **Safe for the print:** each plugin and app is a program of its own, below Klipper. One that crashes or hangs is
  stopped, and the screen and the print go on.
- **Free if you don't use it:** without a plugin, none of it runs.

<div class="oc-shots" markdown>

[![A Benchy in front of a sunset, painted in a Python app](../assets/images/happyscreen/plugin-paint.png){ loading=lazy }](../assets/images/happyscreen/plugin-paint.png)
[![A game made as a plugin](../assets/images/happyscreen/plugin-bricks.png){ loading=lazy }](../assets/images/happyscreen/plugin-bricks.png)
[![A plugin's page with a live graph and buttons](../assets/images/happyscreen/plugin-chamber.png){ loading=lazy }](../assets/images/happyscreen/plugin-chamber.png)

</div>

## What it does

- **Printing:** files with previews, sorting and search, progress, finish time,
  a summary at the end, print history and **Print again**.
- **Filament:** every head and lane with its spool, material and colour. It finds
  AFC and Happy Hare by itself, and works with Spoolman.
- **Control:** moving, temperatures, fans, lights, fine tuning, macros and a
  console.
- **Calibration:** bed mesh, input shaper, tool offsets and more, each with a line
  on what it is for.
- **Your look:** a home screen you arrange yourself, dark and light mode, your own
  colours, animated backgrounds and a screensaver.
- **13 languages.**
- **Any screen size:** the same program fits a small 480x272 screen, an 800x480
  one and a screen that hangs upright.

<div class="oc-shots" markdown>

[![The control page with its coloured tiles](../assets/images/happyscreen/control.png){  loading=lazy }](../assets/images/happyscreen/control.png)
[![A print in progress](../assets/images/happyscreen/printing.png){  loading=lazy }](../assets/images/happyscreen/printing.png)
[![The filament page with ACE lanes and heads](../assets/images/happyscreen/filament.png){  loading=lazy }](../assets/images/happyscreen/filament.png)

</div>

## Get it

=== "Creator 5 with OpenCreator"

    Choose HappyScreen in the
    [OpenCreator Installer](../getting-started/installer/index.md). On a printer that already runs
    OpenCreator, update **opencreator** in Fluidd or Mainsail, wait a minute, then
    run this over SSH:

    ```sh
    oc-switchscreen happy
    ```

    Or run the `switchscreen` macro in Fluidd or Mainsail, without SSH.
    See [Touchscreen](../cfw/touchscreen.md) for switching between screens.

=== "Another Klipper printer"

    There are ready builds for 64-bit and 32-bit ARM boards such as the Raspberry
    Pi. See [Use it on your own firmware](your-firmware.md).

## Thank you, GuppyScreen and GrumpyScreen

HappyScreen would not exist without two projects, and we owe them a big thank you:

- **[GuppyScreen](https://github.com/ballaswag/guppyscreen)** by ballaswag, which
  started it all: a fast, native touchscreen for Klipper that needs no desktop. It
  hasn't been updated since July 2024, but its work lives on in both screens after it.
- **[GrumpyScreen](https://github.com/pellcorp/grumpyscreen)** by pellcorp, which
  took GuppyScreen further, and which HappyScreen was built from. It is still being
  worked on.

Thank you to both of them, and to everyone who contributed to their projects, for
making their work open source so that others can build on it. If you like
HappyScreen, give theirs a star too.

## In this section

| Page | What it covers |
| --- | --- |
| [Home screen and printing](printing.md) | The home screen, files, a running print and the print history |
| [Filament](filament.md) | Spools, lanes, loading, and drying |
| [Control and calibration](control-and-calibration.md) | Moving, heating, fans, macros and the calibration page |
| [Settings](settings.md) | Look, language, network and updates |
| [HappyPlugins](plugins.md) | Installing plugins, and writing your own plugins and apps |
| [Anycubic Kobra (Rinkhals)](rinkhals.md) | Installing it as a Rinkhals app, and going back to Anycubic's screen |
| [Use it on your own firmware](your-firmware.md) | For developers: what it needs, starting it, and shipping it |
| [Config file](config.md) | Everything in `happyscreen.cfg` |
| [Building and translating](building.md) | Compiling, testing without a printer, and adding a language |
