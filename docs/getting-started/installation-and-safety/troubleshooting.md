---
description: "What to do when the OpenCreator installer stops with an error or the Creator 5 doesn't start properly afterwards."
---

# Installation troubleshooting

Start with the message shown by the installer or printer. The complete warning
and error tables are in [Installer messages](../installer/messages.md); for
problems elsewhere in OpenCreator, use the main
[Troubleshooting hub](../troubleshooting.md).

## The installer stops

When a step fails, the installer shows *Installation stopped* with the error
in red. Tap **Log** (top right) to see every step's output; the same log is
saved on the USB drive as `opencreator/backups/opencreator-installer.log`. If
there's a backup, the error page offers *Restore backup*. Most messages say
*nothing was changed*; then you can fix the cause and run the installer again.

| Message | What to do |
| --- | --- |
| `No internet connection. Connect the printer to Wi-Fi and try again; nothing was changed` | Join a network from the installer's Wi-Fi list, or plug in a cable. |
| `Could not join <network>. Check the password and try again` | Wi-Fi passwords are 8 to 63 characters. Retype it. |
| `Joined <network> but there is no internet through it` | The network has no route to the internet (or a captive portal). Use another one. |
| `unsupported FlashForge kernel package ...` | Your FlashForge firmware is newer than this installer. Wait for an installer update. |
| `unsupported or undetected printer model` | `/usr/prog/app_startup.sh` must declare `Creator5` (PID 0028) or `Creator5Pro` (PID 0029). |
| `only ... MB free on /usr/data; a new install needs 2048 MB. Nothing was changed` | Free space, for example with [Clean up storage](../installer/restore-and-rollback.md#clean-up-storage). |
| `backup destination missing` or `backup destination is not writable` | The `opencreator/backups/` folder on the drive is missing or the drive is read-only. Re-extract the zip to a FAT32 drive. |
| `Entware's package list can't be downloaded; check the printer's internet (a captive portal or DNS filter can block bin.entware.net)` | The network blocks Entware's server. Try another network. |
| `Entware's server (bin.entware.net) didn't deliver opkg after 5 tries; it's probably down for a moment. Run the installer again later` | Wait, then run the installer again. |
| `failed: <step>.sh` | One install step failed. The lines above it in the log say why. |

If HTTPS downloads fail with *certificate is not yet valid*, the printer's
clock is wrong; it has no hardware clock. The installer sets it from time
servers, and if every one fails, the log says
`Could not set the clock; HTTPS downloads may fail` and shows the `date -s`
command to set it by hand.

## Entware warnings

Warnings about Entware are usually repairs, not failures. The installer only
uses Entware's tools while they work; until then it uses the system's tools and
says `Entware on /opt does not work; using the system tools until it is repaired`.
The Entware step then reinstalls a broken Entware (keeping the old one as
`/usr/data/bin/opt.broken`, which you can delete once everything works),
reinstalls damaged packages, and moves aside any `/opt/bin` tool that doesn't
run. See [Entware repairs](../installer/what-gets-installed.md#entware-repairs)
and [Entware](../../reference/architecture/firmware-and-updates.md#entware).

## The printer won't move after a restart

Right after Klipper restarts, homing and other moves can fail with
`Missing dock confirmation for T0,T1,T2,T3; motion blocked` (the list names
the heads concerned). Each of the four heads must report that it's either in
its dock or on the carriage, and Klipper refuses to move until they do. On the
test printer this cleared on its own within a few minutes: wait, then try
`G28` again. A refused `G28` is harmless. If it doesn't clear, check that every
head sits properly in its dock, and see
[Toolhead Dock Calibration](../../reference/printer-features/tool-calibration.md#toolhead-dock-calibration).

## The wrong touchscreen starts

The touchscreen UI that runs is the `"touchscreen"` value in
`/usr/data/opencreator/install.json`: `happy` for HappyScreen, `yes` for
GrumpyScreen, `helix` for HelixScreen, `no` for none. The installer writes it, and at boot each screen's
startup script reads it and only starts its own screen. To switch between
installed screens, run the `switchscreen` macro in Fluidd or Mainsail, or over SSH:

```sh
oc-switchscreen            # which screen is on, and whether it's running
oc-switchscreen happy      # HappyScreen on; downloads it if it isn't installed
oc-switchscreen grumpy     # GrumpyScreen on
oc-switchscreen helix      # HelixScreen on
```

It switches right away and keeps the choice after a reboot. It refuses while a
print is running or paused, and apart from HappyScreen it can only switch to a screen that's installed;
otherwise run the installer and use *Update Configs*. Until the printer has
booted once with the command, run it as
`sh /usr/data/opencreator/startup/commands/oc-switchscreen`.

## Asking for help

Ask on the [Discord](https://discord.gg/RsdkqDtfww) and attach a support zip.
In HappyScreen, tap **Settings**, **Tools**, **Support ZIP**. GrumpyScreen has it in its
menu. Or run this over SSH:

```sh
sh /usr/data/opencreator/startup/commands/support-zip.sh
```

It writes `support.zip` to the config folder, so you can download it from the web UI's configuration
files. It holds:

- the last 2 MB of `printer.log`, `moonraker.log`, `AFC.log` and every log in `/tmp`;
- your `.cfg` files, `moonraker.conf` and the AFC configs, with lines for URLs,
  passwords, tokens, secrets and keys replaced by `<removed>`;
- system details: `install.json`, the Kalico and opencreator-fs commits, free
  space, memory and running processes.

Logs in `/tmp` are lost at a reboot, so make the zip before rebooting. For an
installer problem, send `opencreator-installer.log` from the USB drive instead.
On a stock printer, the [printer info USB drive](../installer/tools.md#without-the-installer)
writes the model, RAM, storage and versions to `printer-info.txt` without
installing anything.
The full list of logs is in
[Printer-side layout](../../reference/architecture/printer-layout.md#logs).
