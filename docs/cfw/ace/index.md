---
full_title: "ACE Pro and ACE 2 Pro on the Creator 5"
description: How to set up and control an Anycubic ACE Pro or ACE 2 Pro on an OpenCreator Creator 5.
---

# ACE Pro and ACE 2 Pro

OpenCreator runs an Anycubic ACE Pro or ACE 2 Pro through AFC's own ACE unit
(`AFC_ACE` for the ACE Pro, `AFC_ACE2` for the ACE 2 Pro). On a Creator 5 each
ACE slot feeds its own head: slot 1 feeds T0, slot 2 feeds T1, and so on. The
heads' filament switches, about 450 mm before the gears, are where a feed
stops.

| Page | What it covers |
| --- | --- |
| [ACE 2 Pro on the USB port](usb-port.md) | Use a ready-made multiACE adapter or wire a Waveshare adapter for the left USB port |
| [ACE 2 Pro on the VDS port](vds-port.md) | Right-hand socket pinout, passive crossover and serial setup for the Creator 5 Pro |
| [Unit, lanes and hubs](configuration.md) | Every option of the ACE unit, and the lane, hub and head sections that set the filament path |
| [Commands](commands.md) | The `AFC_ACE_*` commands and the AFC commands that work with an ACE |
| [Drying](drying.md) | The dryer, spool rotation, and the ACE's temperature and humidity on the dashboard |
| [Multiplexing](multiplexing.md) | Several ACE slots feeding one head, with the filament swapped on a tool change |
| [Several ACEs](several.md) | Two or more ACEs on one printer, also an ACE Pro and an ACE 2 Pro together |
| [Spool tags and firmware](tags-and-firmware.md) | NFC spool tags, and flashing ACE 2 Pro firmware from the printer |
| [Troubleshooting](troubleshooting.md) | Running without the ACE, common messages, and what to send for support |

## Turning it on

OpenCreator ships a config for each unit, off by default. In Fluidd or
Mainsail, open `printer.cfg`, uncomment the line for your ACE near the top and
restart Klipper (`FIRMWARE_RESTART`):

```ini
#[include ace/ace-pro.cfg]       # ACE Pro
[include ace/ace-2-pro.cfg]      # ACE 2 Pro
```

The settings are in `ace/ace-pro.cfg` or `ace/ace-2-pro.cfg` (and the shared
macros in `ace/ace-macros.cfg`), set up for one ACE with slot 1 feeding T0 to
slot 4 feeding T3; everything on these pages is in there. Change it in Fluidd
or Mainsail and restart Klipper to apply. Updates keep the values you change.

Both files are the same apart from the unit type (`AFC_ACE` or `AFC_ACE2`)
and the temperature sensor's `afc_type` (`ACE` or `ACE2`). Include only one of
them, also with an ACE of each kind (see [Several ACEs](several.md)). `ace-macros.cfg` is included by them and is not meant to be included on
its own.

With no ACE line uncommented, the heads run as AFC standalone lanes
(`extruder0` to `extruder3`, from `printer.afc-standalone.cfg`), the same as
without an ACE. See [AFC and tool changing](../../reference/architecture/interfaces.md#afc-and-tool-changing)
for how AFC and the toolchanger split the work.

## What happens with filament

| You do | The printer does |
| --- | --- |
| Put a new spool in a slot | The ACE grips it, then feeds it all the way to that head's filament switch and stops. A spool put in during a print waits until the print ends. |
| Press load (Fluidd, Mainsail or GrumpyScreen) | The filament goes from the switch into the gears, the head heats to the filament's temperature and purges. |
| Press unload on an ACE lane | The head heats first, the filament is pulled out of the head, and the ACE winds it back to just outside the unit. |
| Press unload on a head lane (`extruder0` to `extruder3`) | Nothing moves. A prompt says to cut the filament where it enters the head, then pull it back out of the tube by hand. |
| Press eject | The ACE winds the filament fully back into the unit so you can take the spool out. |

How far each of these moves, and how fast, is set on
[Unit, lanes and hubs](configuration.md).

### What the load button runs

`ace-macros.cfg` wraps two AFC commands so the UIs' buttons do the right thing
on a Creator 5:

| Macro | What it does |
| --- | --- |
| `CHANGE_TOOL LANE=<lane>` | The UIs' lane load button. When the printer is not printing or paused: a head lane (`extruder1` to `extruder3`) loads with `C5_LOAD_FILAMENT`; an ACE lane that is not in its head yet runs `_ACE_AUTOLOAD`. Otherwise it is AFC's normal head swap. |
| `TOOL_LOAD LANE=<lane> [TEMP=<C>]` | `TEMP=` first saves that spool's load temperature (`AFC_SET_SPOOL_TEMP`). A head lane loads with `C5_LOAD_FILAMENT` when idle; anything else goes to AFC's own `TOOL_LOAD`. |
| `TOOL_UNLOAD [LANE=<lane>]` | From `printer.afc-standalone.cfg`. An ACE lane (an `AFC_lane`) runs AFC's own unload. A head lane, with or without an ACE, is unloaded by hand: it only shows the cut-and-pull prompt (`_C5_UNLOAD_PROMPT`). Without `LANE`, it's the loaded lane. |
| `_ACE_AUTOLOAD LANE=<lane>` | `TOOL_LOAD` (which picks the head up and feeds it), then `_ACE_PURGE`, then `_ACE_AUTOLOAD_DOCK`. |
| `_ACE_PURGE` | Sets the head's automatic nozzle Z (`C5_AUTO_NOZZLE_Z ... FIRST_LAYER_HEIGHT=0.2`), as print start does, then purges with `C5_TOOL_PURGE KEEP_Z=1`. |
| `_ACE_AUTOLOAD_DOCK` | Waits for the nozzle to cool for docking (`C5_COOL_FOR_DOCK`) if it was heated, docks the head (`AFC_UNSELECT_TOOL`) and turns its heater off. |

Loading a head lane needs X and Y homed. If they are not, `_C5_REQUIRE_HOMED`
asks you to home and stops the load.

The load temperature comes from the spool: its Spoolman temperature if it has
one, otherwise its material (`default_material_temps` in `AFC/AFC.cfg`, then a
built-in table of about 50 filament types), otherwise the `default` there.
A spool with an NFC tag fills these in by itself; see
[Spool tags and firmware](tags-and-firmware.md#nfc-spool-tags).
