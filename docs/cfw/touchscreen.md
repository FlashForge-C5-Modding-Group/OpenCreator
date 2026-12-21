---
description: Choosing GrumpyScreen, HelixScreen or no touchscreen, and switching screens safely over SSH.
---

# Touchscreen

Only one touchscreen UI runs at a time. Which one is the `"touchscreen"` value
in `/usr/data/opencreator/install.json`:

| Value | Screen |
| --- | --- |
| `yes` | GrumpyScreen |
| `helix` | HelixScreen |
| `no` | None |

The installer writes it, and `oc-switchscreen` changes it. At every boot,
`40-grumpyscreen.sh` and `41-helixscreen.sh` read it, and the screen that
wasn't chosen has its binary made non-executable and isn't started. That boot
check matters: an update from Moonraker's update manager unpacks a screen's
binary as executable again, which would otherwise start both screens.

HelixScreen is meant for **512 MB printers**. On a
[256 MB printer](../getting-started/installation-and-safety/256mb-printers.md)
running Klipper itself, the installer warns against it and asks again before
installing it, and `oc-switchscreen helix` needs `--force`. A tunneled printer
is fine with 256 MB: Klipper and Moonraker run on the SBC.

## Switching screens

`oc-switchscreen grumpy` or `oc-switchscreen helix` switches right away, with
no reboot, and the choice stays after one. It stops both screens and their
startup loops, then starts the chosen one. It refuses with:

| Message | Why |
| --- | --- |
| `this printer has N MB of RAM; HelixScreen is meant for 512 MB printers and may run it out of memory (freezes, MCU shutdowns). To switch anyway: oc-switchscreen helix --force` | A [256 MB printer](../getting-started/installation-and-safety/256mb-printers.md) not tunneled. Add `--force` if you accept the risk |
| `a print is running; switch after it ends` | A print is running or paused. HelixScreen needs about 60 MB more memory than GrumpyScreen |
| `<screen> isn't installed. Install it with the OpenCreator Installer (touchscreen setting).` | That screen was never installed |
| `run it as root` | You aren't logged in as root |

If the command isn't found yet, run it as
`sh /usr/data/opencreator/startup/commands/oc-switchscreen`.

On a tunneled printer the screen connects to Moonraker on the SBC, so its host
address also matters. See [Touchscreen and plugins](rpi-klipper/touchscreen.md).
For other printer-side commands, see [Commands and support](support.md).
