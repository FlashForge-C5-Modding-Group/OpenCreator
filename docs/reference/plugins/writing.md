---
description: "How to write an OpenCreator plugin for the Creator 5: the manifest, Klippy modules, macros and Moonraker components."
---

# Writing an OpenCreator plugin

Copy the [example plugin](https://github.com/FlashForge-C5-Modding-Group/OpenCreator-Plugin-Example). Its
README lists every manifest key. In short:

```json
{
  "id": "hello",
  "name": "Hello OpenCreator",
  "version": "1.0.0",
  "klippy_extras": ["klippy/oc_hello.py"],
  "klipper_config": "config/hello.cfg",
  "moonraker_components": ["moonraker/oc_hello.py"],
  "moonraker_config": "moonraker/hello.conf",
  "happyscreen": "happyscreen"
}
```

- **`klippy_extras`:** Klippy modules, the same as a file in `klippy/extras`. A module is loaded by
  the config section of the same name, so `oc_hello.py` is loaded by `[oc_hello]`.
- **`klipper_config`:** one Klipper config file, with your module's section and macros. It's included after
  the rest of `printer.cfg`, so it can add to OpenCreator's sections.
- **`moonraker_components`** and **`moonraker_config`:** the same, for Moonraker.
- **`happyscreen`:** a folder with a [HappyPlugin](../../happyscreen/plugins.md): tiles and pages for HappyScreen.
  The example's page shows a value from its Klippy module, runs its command and asks its Moonraker endpoint.
- **`restart`:** optional, `["klipper"]`, `["moonraker"]` or both, for a plugin that needs a restart without
  having those parts itself, for example one whose install script changes a config file.

`id`, `name` and `version` are required. The id is 2 to 41 characters: lowercase letters, digits, `-` and `_`,
starting with a letter or digit. Module file names are lowercase letters, digits and `_`, ending in `.py`. Every
path is relative and must stay inside the plugin folder, and the file must exist. A manifest that breaks one of
these rules is refused with a message naming the key.

Module names must be unique. A plugin whose module has the same name as one of Kalico's, or as
another plugin's, is refused and isn't installed. Give yours a prefix.

## Startup items and scripts

A plugin can also run its own programs:

```json
"startup": [{ "name": "server", "exec": "bin/server.sh", "type": "service" }],
"scripts": { "install": "bin/install.sh", "update": "bin/install.sh", "uninstall": "bin/uninstall.sh" }
```

- **`startup`:** programs started when the plugin is installed or enabled and at every boot, and stopped
  when it's disabled or removed. A `service` is started again if it exits (5 s later, backing off to a
  minute while it keeps failing). A `once` item runs at boot and stops. `args` and `delay` (up to 600 s)
  are optional.
- **`scripts`:** `install` runs before anything is linked, and the plugin isn't installed if it fails.
  `update` runs after `oc-plugin update` pulls a new version, and `uninstall` before `oc-plugin remove`.
  Each gets up to 15 minutes.

Both run in the plugin folder with `OC_PLUGIN_ID`, `OC_PLUGIN_DIR`, `OC_PLUGIN_DATA`, `OC_CONFIG_DIR`,
`OC_KLIPPER_DIR`, `OC_MOONRAKER_URL`, `OC_INSTALL_MODE` (`soc` or `sbc`) and `OC_TUNNELED` set, and `/opt/bin`
on the `PATH`. A file ending in `.sh`, or one that isn't executable, is run with `sh`. Startup item names
follow the same rule as plugin ids. Stopping an item sends it SIGTERM, then SIGKILL if it's still running
5 seconds later. `OC_PLUGIN_DATA` is a folder for the plugin's own files, and it's
kept across updates. Startup items log to `/tmp/oc-plugin-<id>-<name>.log`, which `oc-plugin logs` shows. On
the printer, `/tmp` is in RAM, so a log is moved aside to `.log.1` once it passes 512 KB.

### Updating from inside a plugin

A startup item can update its own plugin, for example from a button on its page:

```sh
oc-plugin update "$OC_PLUGIN_ID"
```

- **Check that nothing is printing first.** The update stops the plugin's startup items, runs its `update` script and starts
  them again. Klipper and Moonraker aren't restarted during a print, but `oc-plugin` doesn't hold the update back.
- **The program that ran the command is stopped too** when there is a new version, so nothing after that line runs. The rest
  of the output goes to the item's log. When there is no new version, it goes on as usual.
- The same is true for `restart`, `disable` and `remove`.
- A plugin installed from a folder can't update, only one from the catalog or a git URL.

With a half on [both machines](#using-both-machines), update the other one first:

```sh
oc-plugin --on printer update "$OC_PLUGIN_ID"     # --on sbc, when this runs on the printer
oc-plugin update "$OC_PLUGIN_ID"
```

This needs an up-to-date OpenCreator. Before December 31, 2026, put `setsid` in front of the plugin's own update, or it stops
halfway.

## Compatibility

```json
"requires": { "models": ["Creator5Pro"], "modes": ["soc"], "memory_mb": 512 }
```

- **`models`:** `Creator5` and/or `Creator5Pro`, for hardware only one of them has, like the Pro's chamber
  heater. The model comes from the stock boot script, or from `printer.model.cfg` on SBC installs. If it
  can't be told, `oc-plugin` only warns.
- **`modes`:** `soc` (Klipper on the printer itself) and/or `sbc` (Klipper on a Raspberry Pi or other SBC,
  including a printer tunneled to one).
- **`memory_mb`:** `512` for a plugin that needs the 512 MB units, `256` for one that runs on any. Some
  Creator 5s have 256 MB of RAM, reported by `grep MemTotal /proc/meminfo`; see
  [256 MB printers](../../getting-started/installation-and-safety/256mb-printers.md). On a 256 MB unit a
  `512` plugin isn't installed (`needs a 512 MB printer, this one has 256 MB`), and an update to one is
  rolled back as incompatible; `--force` overrides. The catalog and `oc-plugin info` show it as
  `Runs on: SoC, SBC on 512 MB printers only`. Leave it out if RAM doesn't matter to the plugin.

Leave `requires` out if the plugin runs everywhere.

A plugin that needs the printer's own hardware, files or screen, and so runs on the printer even when Klipper is
on an SBC, also sets this next to `requires` (not inside it):

```json
"install_on": "printer"
```

`oc-plugin` on the SBC then refuses it and says to install it on the printer. Put it in the
[catalog entry](catalog.md) too.

To try a plugin while writing it, install the folder straight from disk: `oc-plugin install /usr/data/my-plugin`.
That's a copy, so install it again after each change, and it isn't offered in the update manager.

## How it works

Plugins are kept in `/usr/data/opencreator/plugins/<id>` (a git checkout). Nothing from a plugin is copied into
Kalico or Moonraker. `oc-plugin sync` links it in:

| Plugin part | Where it goes |
| --- | --- |
| `klippy_extras` | Symlinked into Kalico's `klippy/plugins/` (Klipper without that folder: `klippy/extras/`) |
| `klipper_config` | Symlinked as `plugins/<id>.cfg` next to `printer.cfg`, which includes `[include plugins/*.cfg]` |
| `moonraker_components` | Symlinked into Moonraker's `moonraker/components/` |
| `happyscreen` | Symlinked as `plugins/<id>` next to the `happyscreen` program, which starts it by itself |
| `moonraker_config` | Copied, with the plugin's `[update_manager]` section, to `plugins/moonraker/<id>.conf`, included by `moonraker.conf` with `[include plugins/moonraker/*.conf]` |

The generated Moonraker file starts with a comment saying it's written by `oc-plugin`: edit the plugin's own
`moonraker_config` instead, since the copy is replaced at every sync.

Besides the plugin checkouts, the plugins folder holds:

| Path | What it is |
| --- | --- |
| `plugins/state.json` | Which plugins are disabled |
| `plugins/.data/<id>/` | Each plugin's `OC_PLUGIN_DATA`, kept across updates and reinstalls |
| `plugins/.run/` | The startup items' pid files |
| `plugins/.catalog.json` | The last catalog downloaded |
| `plugins/.moonraker-url` | Tunneled printers: the SBC's Moonraker |

Kalico's `klippy/plugins/` is git-ignored, so Kalico updates leave plugin links alone. Kalico also refuses to start
if a module there has the name of one of its own.

`oc-plugin` only removes or replaces links that point into the plugins folder. A file it didn't make is never
touched. If something is in its way, it reports that and the plugin isn't installed. The two include lines
are added to `printer.cfg` and `moonraker.conf` once, if they're missing. In `printer.cfg` the line goes
before the `SAVE_CONFIG` block. `plugins/moonraker/00-oc-plugins.conf` only holds a comment. It's there
because Moonraker, unlike Klipper, refuses an include that matches no files.

On the printer, `10-klipper.sh` runs `oc-plugin sync --only klipper` before every Klippy start, and `20-msmr.sh` runs
`oc-plugin sync --only moonraker` before every Moonraker start. This is why an update from Fluidd, which only does a
`git pull` and restarts, still links any file the new version added. `oc-plugin` itself lives in
`/usr/data/opencreator/plugin-manager/`, which the installer and the OpenCreator updater keep up to date.
`10-klipper.sh` links it into `/opt/bin`.

At boot, `startup.sh` runs `oc-plugin boot` in the background, which starts every enabled plugin's startup items
and refreshes the catalog for the marketplace dialog. Its output goes to `/tmp/oc-plugin-boot.log`. See
[Boot and services](../architecture/boot-and-services.md#startupsh) for where that sits in the boot.

## Tunneled printers

A tunneled printer counts as an SBC install, so it takes plugins made for `sbc`. `oc-plugin` runs on the
printer as usual, and `tunneled.sh` starts the plugins' startup items at boot. Klipper and Moonraker are on the
SBC, so a plugin's Klipper and Moonraker parts aren't linked on the printer, and nothing is restarted:
`oc-plugin` says to install the plugin [on the SBC](#on-the-sbc) for those. Startup
items and scripts get `OC_TUNNELED=1`. The touchscreen is on the printer, so a HappyScreen part is linked there.

Plugins that talk to Moonraker get the SBC's as `OC_MOONRAKER_URL`. `oc-plugin moonraker --find` finds it: it
keeps the saved address if it still answers, and otherwise tries port 7125 on every address in the printer's
own networks (neighbours it already knows first). It only accepts an OpenCreator tunnel SBC, one whose
Moonraker has the `opencreator-updater` update entry or whose Klipper's MCUs are on `/dev/ttyGS*`. With several
tunneled printers on one network it lists them all with their hostnames. Over SSH it asks which one is this
printer's; run by a plugin it stops and says so. Pick one with `oc-plugin moonraker --scan`, or set it by hand
with `oc-plugin moonraker http://<sbc>:7125`. The choice is saved in `plugins/.moonraker-url`.

## On the SBC

With OpenCreator for SBC, Klipper and Moonraker are on the SBC, so plugins with parts for them are installed
there. [Plugins on the SBC](../../cfw/rpi-klipper/touchscreen.md#plugins) covers setting it up. What differs from
the printer:

- `oc-plugin` runs as your normal user, not root, and so do the plugin's scripts and startup items.
- Plugins are in `~/opencreator-plugins/<id>`, Kalico in `~/klipper`, the config in `~/printer_data/config` and
  Moonraker in `~/moonraker`. There is no `/usr/data` or `/opt/bin`: use `OC_PLUGIN_DIR`, `OC_PLUGIN_DATA`,
  `OC_CONFIG_DIR` and `OC_KLIPPER_DIR` instead of fixed paths, and the plugin works in both places.
- `OC_INSTALL_MODE` is `sbc` on the SBC and on a tunneled printer. `OC_TUNNELED` is `1` only on the printer.
- Startup items log to `~/opencreator-plugins/.logs/`.
- `klipper.service` and `moonraker.service` run `oc-plugin sync` before every start, and `oc-plugins.service`
  runs `oc-plugin boot` at boot, like the printer's own scripts.

## Using both machines

A plugin can have a half on the printer and a half on the SBC that talk to each other: install the same plugin on
both, and give its web server's port as `link_port`:

```json
"link_port": 8790
```

Its other half is then at `$OC_PEER_URL/plugin/$OC_PLUGIN_ID/...`. `OC_HOST` (`printer` or `sbc`) says which half
is running. The addresses, an example and the limits are in
[Link the SBC and the printer](../../cfw/rpi-klipper/link.md#api-for-plugins).

For the catalog entry needed to distribute a plugin, see
[Plugin catalog](catalog.md). Installation errors and service logs are covered
in [Using plugins](using.md#troubleshooting).
