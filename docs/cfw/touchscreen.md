---
full_title: "Creator 5 touchscreen: HappyScreen, GrumpyScreen, HelixScreen"
description: Choosing HappyScreen, GrumpyScreen, HelixScreen or no touchscreen, and switching screens safely over SSH.
---

# Touchscreen

Only one touchscreen UI runs at a time. Which one is the `"touchscreen"` value
in `/usr/data/opencreator/install.json`:

| Value | Screen |
| --- | --- |
| `happy` | HappyScreen (recommended) |
| `yes` | GrumpyScreen |
| `helix` | HelixScreen |
| `no` | None |

The installer writes it, and `oc-switchscreen` changes it. At every boot,
`40-grumpyscreen.sh`, `41-helixscreen.sh` and `42-happyscreen.sh` read it, and
the screens that weren't chosen have their binary made non-executable and aren't
started. That boot
check matters: an update from Moonraker's update manager unpacks a screen's
binary as executable again, which would otherwise start two screens.

## HappyScreen

[HappyScreen](../happyscreen/index.md) is the recommended screen. It has a home
screen you can arrange, a filament page for every head and ACE lane, printing
progress in the sidebar, dark and light mode, and 13 languages.
It also runs [your own plugins and apps](../happyscreen/plugins.md): Lua, Python and native ones.
[Its own section](../happyscreen/index.md) shows what each page does.

You can [switch](#switching-screens) to another screen and back at any time.

- **To get it on a printer that already runs OpenCreator**, update
  **opencreator** in Fluidd or Mainsail, wait a minute for it to finish, then run
  `oc-switchscreen happy` over SSH. It downloads the latest
  [release](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/releases) and
  switches to it.
- **Its settings** are in `happyscreen.cfg` in the config folder, so you can edit
  them in Fluidd or Mainsail. GrumpyScreen keeps its own `grumpyscreen.cfg`, and
  changes in one don't carry over to the other.
- **Speed**: from 0.6.7 on it draws with the printer's
  [2D graphics engine](../reference/architecture/graphics.md), which makes scrolling
  smoother. OpenCreator loads the driver for it at startup. Without the driver the
  processor draws, as before. While printing it draws at most 30 frames per second,
  to leave the processor to Klipper.
- **Updates** come through Moonraker's update manager, as **happyscreen**. After
  `oc-switchscreen` installed it, the entry shows up once Moonraker restarts. On a
  tunneled printer, run `oc-tunneled` over SSH on the printer instead.
- **Animated background**: it follows the season by default and pauses while
  printing. Turn it off in **Settings**, **Display** if you want the screen to
  use as little of the processor as possible.

## HelixScreen

HelixScreen is meant for **512 MB printers**. On a
[256 MB printer](../getting-started/installation-and-safety/256mb-printers.md)
running Klipper itself, the installer warns against it and asks again before
installing it, and `oc-switchscreen helix` needs `--force`. A tunneled printer
is fine with 256 MB: Klipper and Moonraker run on the SBC.

## Switching screens

Run the `switchscreen` macro in Fluidd or Mainsail and pick one, or name it:
`switchscreen screen=happy`, `helix` or `grumpy`. It doesn't work during a print. On a
tunneled printer the SBC and the printer have to be [linked](rpi-klipper/link.md) first.

Over SSH, on the printer or a linked SBC, `oc-switchscreen happy`, `oc-switchscreen grumpy` or `oc-switchscreen helix`
switches right away, with no reboot, and the choice stays after one. It stops the
screens and their startup loops, then starts the chosen one. `happy` also
downloads HappyScreen first if it isn't installed. It refuses with:

| Message | Why |
| --- | --- |
| `this printer has N MB of RAM; HelixScreen is meant for 512 MB printers and may run it out of memory (freezes, MCU shutdowns). To switch anyway: oc-switchscreen helix --force` | A [256 MB printer](../getting-started/installation-and-safety/256mb-printers.md) not tunneled. Add `--force` if you accept the risk |
| `a print is running; switch after it ends` | A print is running or paused. HelixScreen needs about 60 MB more memory than GrumpyScreen |
| `<screen> isn't installed. Install it with the OpenCreator Installer (touchscreen setting).` | GrumpyScreen or HelixScreen was never installed |
| `HappyScreen isn't installed, and this OpenCreator is too old to add it. ...` | Update **opencreator** first, or use the installer. A tunneled printer always needs the installer for this |
| `could not find a HappyScreen release ...` or `could not download HappyScreen ...` | The printer can't reach GitHub. Nothing was changed |
| `run it as root` | You aren't logged in as root |

If the command isn't found yet, run it as
`sh /usr/data/opencreator/startup/commands/oc-switchscreen`.

On a tunneled printer the screen connects to Moonraker on the SBC, so its host
address also matters. See [Touchscreen and plugins](rpi-klipper/touchscreen.md).
For other printer-side commands, see [Commands and support](support.md).
