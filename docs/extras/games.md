---
description: "DOOM, Sonic Mania and other community game ports that run on the FlashForge Creator 5's own touchscreen with OpenCreator."
---

# Games on the Creator 5

The Creator 5 runs on an **Ingenic X2600**, a low-power embedded chip that's very
*slow* by modern standards. That's what makes these ports a feat: real games
running on hardware that was never meant to do much more than drive a print UI.

These are community-built ports you can install on OpenCreator CFW.

!!! warning "Games are not part of printing"
    Games run on the printer's application processor, separate from the motion
    firmware. They don't affect printing, but don't run them *while* a print is
    in progress. The touchscreen will be used as the display and actively shares resources.

## DOOM

The classic 1993 shooter, running on the Creator 5's touchscreen with on-screen
controls (D-pad, action buttons, and the status bar).

![DOOM running on the Creator 5 with on-screen touch controls](../assets/images/doom.jpg){ .oc-shot }

On [HappyScreen](../happyscreen/plugins.md#doom) 0.9.0 or newer it's a plugin.
[Install it](../reference/plugins/using.md#without-ssh) on the touchscreen, or over SSH with `oc-plugin install doom`.
Then turn it on under **Settings**, **HappyPlugins**. It comes with the free game
[Freedoom](https://freedoom.github.io/), so there's nothing else to get. The printer's
[graphics chip](../reference/architecture/graphics.md) puts its picture on the screen.

With GrumpyScreen or HelixScreen, the
[DOOM-C5](https://github.com/FlashForge-C5-Modding-Group/DOOM-C5#by-itself) page says how to
build and run it by itself.

### DOOM WADs

DOOM's game data lives in `.wad` files, and you can use others than Freedoom:

- **Registered `DOOM.WAD` / `DOOM2.WAD`** - from a retail copy you own.
- **Community WADs** - free fan-made games that are complete by themselves. Add-ons that need
  a retail WAD next to them don't work in the plugin.

Put the file into the plugin's folder, next to `freedoom1.wad`, and choose it with
**Change game**. Each has its own saves and settings, and the touch controls are the same.

## Sonic Mania

Sonic Mania, the 2017 & 2018 platformer by SEGA, Christian Whitehead, PagodaWest Games and Headcannon, running at full speed during 2D sections, and almost full speed
during 3D sections to get emeralds. Fully completable from start to finish. Using RSDK 5U.

![Sonic Mania running on the Creator 5](../assets/images/sonic-mania.jpg){ .oc-shot }

## Installing

DOOM is in the [plugin catalog](../reference/plugins/using.md). Other games are installed as git
repositories. Some may not be available, and need to be asked for.

## Notes

- These are made by OpenCreator, but not encouraged. Expect rough edges.
- Touch input is mapped to on-screen buttons, and some games may support gamepad input or keyboard.
- Performance is limited by the slow embedded processor, and may encounter slowdown.
- The [screen timeout](../reference/printer-features/other-features.md#screen-timeout) doesn't turn the backlight off while
  you play Sonic Mania or DOOM, or while a keyboard or gamepad on the printer's USB is in use.
- The games use the same touchscreen as GrumpyScreen or HelixScreen. If the screen app is stuck
  after you quit a game, `sh /usr/data/opencreator/startup/commands/restart-gui.sh` over SSH stops
  it, and its startup script starts it again.
