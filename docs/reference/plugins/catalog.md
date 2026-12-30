---
description: "The official and community plugins you can install on a Creator 5 with OpenCreator, and where each one runs."
---

# Plugin catalog

`oc-plugin search` lists the plugins in OpenCreator's catalog, split into official and unofficial ones, with
where each one runs (SoC, SBC or both). Install one by its id, for example `oc-plugin install hello`, or
[without SSH](using.md#without-ssh) on the touchscreen, in Fluidd or in Mainsail.

| Plugin | Id | Runs on | |
| --- | --- | --- | --- |
| [Hello OpenCreator](https://github.com/FlashForge-C5-Modding-Group/OpenCreator-Plugin-Example) | `hello` | SoC, SBC | Official. The example plugin: a Klippy module, a macro and a Moonraker endpoint. |
| [Creator 5 AI](https://github.com/FlashForge-C5-Modding-Group/c5-ai) | `sep-ai` | SoC, SBC (on the printer) | Official. Print failure detection on the printer's own X2600 RISC-V core, with a web page on port 7180. On a tunneled printer it's installed on the printer and finds the SBC's Moonraker by itself. |
| [Shake&Tune (numpy only)](https://github.com/FlashForge-C5-Modding-Group/numpy-shaketune) | `numpy-shaketune` | SoC | Official, experimental. Klippain Shake&Tune on the printer itself, with a numpy-only stand-in for matplotlib. Needs a lot of system resources: each graph keeps the CPU busy for about a minute and uses up to about 130 MB of memory. Needs git (`opkg install git`). Graphs go to `ShakeTune_results` next to `printer.cfg`. |
| [eMMC expand](https://github.com/FlashForge-C5-Modding-Group/emmc-expand) | `emmc-expand` | SoC, SBC (on the printer) | Official. For a bigger eMMC than stock: grows `/usr/data` to use all of it, only when you run it. Installing it changes nothing: as root, `sh /usr/data/opencreator/plugins/emmc-expand/bin/emmc-expand.sh` checks, `--expand` grows it. |
| [Screen Mirror](https://github.com/FlashForge-C5-Modding-Group/screen-mirror) | `screen-mirror` | SoC, SBC (on the printer), 512 MB printers only | Official. See and touch the printer's screen from anywhere, through a link of your own. Needs a small relay first, free on Cloudflare. Whoever has the link can use the printer, so treat it like a password. |
| [OctoEverywhere for OpenCreator](https://github.com/KidCe/opencreator-octoeverywhere) | `octoeverywhere` | SoC | Unofficial. OctoEverywhere remote access and cameras. After installing, run `sh /usr/data/opencreator/plugins/octoeverywhere/install.sh` and follow its README. |
| [OpenCreator Display Manager](https://github.com/pappicio/display-manager) | `display-manager` | SoC, SBC | Unofficial. Switch between HelixScreen and GrumpyScreen with Klipper macros. Install Script Runner first. May slow the printer down; no support in SoC mode, including for slowdowns or MCU shutdowns. |
| [OpenCreator Spoolman Integration](https://github.com/JayKuswahey/OpenCreator-Plugin-Spoolman) | `oc_spoolman_integration` | SoC, SBC | Unofficial. A Spoolman spool per tool through AFC, so each tool books filament on its own spool. After installing, put your Spoolman server's address in `oc-spoolman.conf` (next to `moonraker.conf`), uncomment its `[spoolman]` section, then restart Moonraker and run `FIRMWARE_RESTART`. |
| [Orca Filament Profiles](https://github.com/Xmister/opencreator-orca-filament-profiles) | `orca-filament-profiles` | SoC, SBC | Unofficial. Pick which OrcaSlicer filament preset each AFC material uses when Orca syncs filaments (OrcaSlicer 2.5 or later). AFC now supports this itself, so this plugin may be of little use. If you still want it, put your mappings in `orca-filament-profiles/mapping.cfg` next to `printer.cfg` and restart Klipper. |
| [Samba Share](https://github.com/pappicio/samba-share) | `samba-share` | SoC, SBC | Unofficial. Shares `/usr/data` on the network over SMB. Needs Entware. The share is writable with guest access, so use it only on a trusted local network. |
| [Script Runner](https://github.com/pappicio/oc-script-runner) | `script-runner` | SoC, SBC | Unofficial. Runs your own shell and Python scripts at startup, in SoC and tunneled mode, from `/usr/data/opencreator/scripts/` (`both/`, `soc/` or `tunneled/`). Needed by Touchscreen Server, so install it first. |
| [Touchscreen Server](https://github.com/pappicio/touchscreen-server-plugin) | `touchscreen-server` | SoC, SBC | Unofficial. Remote access to the GrumpyScreen or HelixScreen touchscreen from a web browser. Install Script Runner first; after installing, open the URL shown in the install output. May slow the printer down, and it's only supported on tunneled printers. |
| [API Server](https://github.com/pappicio/api-server) | `api-server` | SoC, SBC | Unofficial. HTTP API endpoints for Creator 5 mode switching and synchronization with a remote Linux host. Requires Script Runner on the Creator 5 and [Mode Monitor](https://github.com/pappicio/Raspberry-C5-klipper_mode_monitor) on the Raspberry Pi, Radxa ZERO 3W or other compatible remote Linux host. Both components are required for complete mode switching and data synchronization. |
| [Auto light](https://github.com/ni4223/opencreator-plugin-light-off) | `light-off-on-end` | SoC, SBC | Unofficial. Turns the chamber light on when a print starts and off when it finishes; cancelling or an error leaves it on. Enabled by default and can be disabled with the `auto_light` toggle in Fluidd. |
| [ACE 2 Pro with ace2k](https://github.com/ni4223/opencreator-plugin-ace2k) | `ace2k` | SoC | Unofficial, early test version. Runs one Anycubic ACE 2 Pro on the open [ace2k](https://github.com/tobecwb/ace2k) firmware instead of its own. Installing it doesn't flash the ACE: `oc-ace-firmware ace2k` does, and `oc-ace-firmware original` goes back. You supply the original firmware file yourself. Read its README first: flashing may void the ACE's warranty. |
| [OpenCreator Commander](https://github.com/pappicio/opencreator-commander) | `opencreator-commander` | SoC, SBC | Unofficial. Filesystem manager with file browsing and editing, an integrated SSH terminal, customizable interface settings and read-only protection for critical system files. Supported only on tunneled printers. Use at your own risk. |
| [OpenCreator Notifier](https://github.com/pappicio/opencreator_notifier) | `opencreator_notifier` | SoC, SBC | Unofficial. Notifications through Apprise: Discord, email (SMTP), Google Chat, Gotify, Matrix, Mattermost, Microsoft Teams, ntfy, Pushover, Slack and Telegram, with a web page to set it up. Notifications and printer monitoring only work in SoC mode; the web page works in both modes. |
| [Printer Log Cleaner](https://github.com/pappicio/printer-log-cleaner) | `printer-log-cleaner` | SoC, SBC | Unofficial. Once a day, empties printer and system logs larger than 50 MiB and deletes rotated logs. Restarting the plugin forces a cleanup. Its own logs are in `/tmp`. |
| [OpenCreator Macro Importer](https://github.com/pappicio/opencreator_macro_importer) | `opencreator-macro-importer` | SoC, SBC | Unofficial. Finds the Klipper macros through Moonraker and sorts them into macro groups for Fluidd and Mainsail. Checks Fluidd's `macros.json` every 10 seconds and backs it up before changing it. |
| [OpenCreator mDNS](https://github.com/pappicio/opencreator-mdns) | `opencreator-mdns` | SoC, SBC | Unofficial. Gives the printer and the tunnel SBC fixed names (`opencreatorsoc.local` and `opencreatorsbc.local`) with Avahi, and keeps API Server's and Mode Monitor's addresses current. Needs Entware. Its installer offers to set up the SBC over SSH. |
| [OpenCreator WLED](https://github.com/pappicio/oc-wled) | `oc-wled` | SoC, SBC | Unofficial. Drives a Wi-Fi WLED strip from the printer state; reads the SBC's Moonraker in tunneled mode. |
| [OpenCreator Filaman Connector](https://github.com/MarkSau/OC_Filaman_Plugin) | `oc-filaman` | SoC, SBC | Unofficial. A Moonraker component that connects Filaman to the printer; needs the Moonraker plugin in Filaman and an `oc_filaman.conf`. |
| [OpenCreator Config Sync](https://github.com/pappicio/oc-cfg-sync) | `oc-cfg-sync` | SoC, SBC | Unofficial. A web page on port 8791 that compares the SBC's Klipper config with the latest one from opencreator-fs and copies lines across. Install it on the printer. It writes nothing to the SBC until you confirm, and backs up every file it changes. |
| [OpenCreator Power Manager](https://github.com/pappicio/opencreator_power_manager) | `opencreator_power_manager` | SoC, SBC | Unofficial. Controls smart plugs and other devices from printer events and temperature limits, with safety settings per device and energy tracking. |
| [OpenCreator WireGuard](https://github.com/pappicio/oc-wireguard) | `oc-wireguard` | SoC, SBC | Unofficial. A WireGuard VPN on the printer for reaching it from anywhere, with users, roles and QR codes on a web page on port 8792. Needs a static IP, a public IP or DDNS name, and UDP port 51820 forwarded on your router, which opens it to the internet. Create the admin account right after installing. |

Official plugins are made or checked by the OpenCreator team. Unofficial ones are listed so they're easy to
find, but nobody from OpenCreator has reviewed them: read what a plugin does before installing it.

The catalog is the [plugin-catalog](https://github.com/FlashForge-C5-Modding-Group/plugin-catalog) repo.
It has a folder for each plugin, inside `official/` or `unofficial/`, and each folder holds an
`opencreator-plugin.json` manifest with the plugin's catalog entry. The folder decides whether a plugin is
official or unofficial; manifests do not set it. `oc-plugin` downloads it from GitHub each
time, so a newly listed plugin shows up right away, without an OpenCreator update. Offline, it uses the last
download (`plugins/.catalog.json`), or the bundled copy in `opencreator-fs`
(`fs/usr/data/opencreator/plugin-manager/catalog.json`). To get a plugin listed, open a pull request adding
its folder and manifest; the
[example plugin's README](https://github.com/FlashForge-C5-Modding-Group/OpenCreator-Plugin-Example#getting-into-the-catalog)
shows an entry.

Plugins installed from git (by catalog id or URL) also show up in Fluidd and Mainsail's update manager as
**oc-plugin-&lt;id&gt;**, so they can be updated from there like OpenCreator itself. The entry follows the branch
the plugin was installed from, and lists Klipper (and Moonraker, if the plugin has Moonraker components) as
the services to restart after an update. A plugin installed from a tag with `--ref` sits on no branch, so it
gets no entry; neither does one installed from a folder.

Each catalog entry has an `id`, `name`, `author`, `description` and `url`, and optionally `requires` (as in a
[manifest](writing.md#compatibility)), `install_on` for a plugin that belongs on the printer even with an SBC, a
`note` shown by `oc-plugin search`, and a `ref` to install by default.
Whether a plugin is official comes from its `official/` or `unofficial/` folder.

To browse every plugin in the catalog, run `OC_PLUGIN_MARKET`, tap **Plugin Marketplace** in GrumpyScreen's
macros, tap **Browse** under **Settings**, **HappyPlugins** in HappyScreen, or tap **Marketplace** at the bottom of the
`OC_PLUGINS` dialog. It shows the official plugins; the unofficial ones are on a screen of their own behind
**Unofficial**. Installed ones are grey and ones that don't run on this printer red. Tap one for its description,
author, notes and link, and to install it. The list comes from the catalog the printer last
fetched: it's refreshed at every boot and whenever `oc-plugin search`, `install` or `update` runs, and
the dialog shows the new list right away.

See [Using plugins](using.md) for installation and the installed-plugin dialog,
and [Writing a plugin](writing.md) for the manifest format.
