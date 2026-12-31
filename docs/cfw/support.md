---
full_title: "Creator 5 SSH commands and support"
description: OpenCreator's printer-side SSH commands, support bundle contents, and common toolchanger and configuration messages.
---

# Commands and support

## Commands over SSH

Log in over SSH (see [Root login](../getting-started/installer/root-login.md)). These are on the
path after the printer has booted once with OpenCreator:

| Command | What it does |
| --- | --- |
| `oc-switchscreen` | Shows which touchscreen is on and whether it's running |
| `oc-switchscreen happy` / `grumpy` / `helix` | Switches the touchscreen, see [Touchscreen](touchscreen.md) |
| `oc-switchhost printer` / `sbc` | Moves Klipper between the printer and its SBC, see [Moving Klipper](rpi-klipper/link.md#moving-klipper) |
| `oc-config-sync` | On an SBC: shows and copies the [settings](rpi-klipper/link.md#keeping-the-settings-the-same) of the SBC and the printer |
| `oc-plugin` | Finds, installs and manages plugins, see [Plugins](../reference/plugins/index.md) |
| `oc-tunneled` | Tunneled printers only: updates OpenCreator's files on the printer, see [Updating the printer side](rpi-klipper/printer-setup.md#updating-the-printer-side) |

These scripts are in `/usr/data/opencreator/startup/commands/`. HappyScreen
(under **Settings**, **Tools**) and GrumpyScreen run them from their menus too:

| Script | What it does |
| --- | --- |
| `support-zip.sh` | Packs logs, configs and system details into `support.zip`, see [Getting help](#getting-help) |
| `restart-klipper.sh` | Stops Klippy; `10-klipper.sh` starts it again |
| `restart-gui.sh` | Stops the touchscreen; its startup script starts it again |
| `restart-wifi.sh` | Asks the Wi-Fi network for a new address |

Run them with `sh`, for example
`sh /usr/data/opencreator/startup/commands/support-zip.sh`.

## Getting help

Our Kalico and some other parts are
[heavily changed forks](index.md#whats-on-the-printer), so ask us first and not
the original projects.

Ask in the Discord (linked on the [home page](../index.md)) and attach a support
zip. To make one on the touchscreen, tap **Settings**, **Tools**, **Support ZIP**
in HappyScreen, or use the support zip command in GrumpyScreen's menu. Or run
over SSH:

```sh
sh /usr/data/opencreator/startup/commands/support-zip.sh
```

It writes `support.zip` to the config folder, so you can download it from
Fluidd or Mainsail's config file list. It holds:

- the last 2 MB of `printer.log`, `moonraker.log`, `AFC.log` and every log in
  `/tmp` (the startup scripts, the updater, the launcher);
- every `.cfg` in the config folder and `AFC/`, and `moonraker.conf`, with
  URLs, passwords, tokens, secrets and keys replaced by `<removed>`;
- system details: date, kernel, `install.json`, the Kalico and opencreator-fs
  commits, free space, memory and running processes.

Logs in `/tmp` are lost on reboot, so make the zip before you restart the
printer. Where each log comes from is in
[Printer layout](../reference/architecture/printer-layout.md#logs).

## Common messages

| Message | What it means |
| --- | --- |
| `Missing dock confirmation for T0,T1,T2,T3; motion blocked` | A head is neither seen in its dock nor on the carriage. Right after a Klipper restart this can show for a few minutes while the boards settle; wait and home again. If it stays, check that every head sits fully in its dock |
| `Multiple heads appear attached; motion blocked` | More than one head reads as picked up. Check the heads and docks before moving anything |
| `Conflicting dock/grab sensors; motion blocked` | A head reads as both docked and picked up |
| `<file>.conflict` in the config folder | An update changed lines you also changed; see [Resolving a conflict](configs-guide/updates.md#resolving-a-conflict) |
| `Creator 5 bed soak skipped: bed target ... is below 45 C` | Bed soak is on, but the bed target is too low to need it |
| AFC says a tool is loaded when it's empty, or the other way round | Set it right with `UNSET_LANE_LOADED` or `SET_LANE_LOADED`; see [AFC commands](afc-commands.md#fix-the-loaded-status) |
