# Installation and safety

OpenCreator CFW is in public beta ([what's new in Beta 1](../beta-1.md)). Download the
[latest release on GitHub](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest).

!!! warning "Beta"
    This is a beta. Expect the odd bug, keep a backup, and know how to go back to stock.
    Report problems on the [Discord](https://discord.gg/RsdkqDtfww).

CFW is installed with the [OpenCreator Installer](installer.md), a touchscreen app
that backs up the printer before changing anything. If you want a mostly stock printer
instead, use the [Legacy path](../legacy/index.md) and its own instructions.

## What changes on the printer

Almost everything goes on the writable `/usr/prog` and `/usr/data` partitions,
next to the stock software.
In FlashForge's own program folder only one file is replaced: the launcher
`/usr/prog/PROGRAM/software/firmwareExe`. The stock one is kept as
`/usr/data/opencreator/firmwareExe.stock`, and the installer's backup has
another copy.

`/usr/prog` is under 1 GB, so every install also backs up and removes
FlashForge's leftover update archives and all but the newest version folders
in `/usr/prog/PROGRAM` (the stock startup runs the newest). Restore backup puts
them back.

The new launcher is switched in by the very last install step. Until then the
printer still boots FlashForge's firmware, so an install that stops halfway
leaves a working stock printer. See [Boot and services](../reference/architecture/boot-and-services.md)
for what the launcher starts, and [Printer-side layout](../reference/architecture/printer-layout.md)
for where everything lives.

A few other files change too:

| What | Why | How it goes back |
| --- | --- | --- |
| `/usr/prog/logo.jpeg` | OpenCreator boot logo | Full rollback, or [by hand](#restoring-the-stock-boot-logo) |
| `/usr/prog/module/driver.sh` | The [early boot hook](../reference/early-boot.md) | Both rollbacks remove it |
| `/etc/passwd` and `/etc/profile.d/opencreator.sh` | The [root login](installer.md#root-login) and the [login banner](installer.md#login-banner) | Both rollbacks remove the banner hook; the login stays |

The installer also flashes OpenCreator's firmware onto the four MCU boards and
updates the camera to FlashForge's camera firmware 1226. See
[MCU firmware](../reference/architecture/firmware-and-updates.md#mcu-firmware).

## Supported FlashForge firmware

OpenCreator supports every FlashForge firmware version released for the Creator 5 and Creator 5 Pro,
from 1.7.8 up to the latest, 2.0.0. You don't need to update or downgrade before installing.

| FlashForge firmware | Kernel package |
| --- | --- |
| 1.7.8 to 1.9.7 | 2.0.1 to 2.0.5 |
| 1.9.8 | 2.0.6 |
| 1.9.9 | 2.0.7 |
| 2.0.0 | 2.0.8 |

A newer FlashForge release with a new kernel needs an installer update first; until then the installer
stops on *Unsupported FlashForge firmware* without changing anything. See
[Supported kernel packages](installer.md#supported-kernel-packages).

On kernel package 2.0.8 (FlashForge 2.0.0) the MCU boards aren't flashed during
the install. The firmware is left in `/usr/data/opencreator/mcu-flash-pending/`
and flashed at the next power-on, before anything wakes the boards. It tries on
up to 3 boots and logs to `/usr/data/logs/oc-mcu-flash-pending.log`.

## Requirements for USB

- [x] FAT32 Partition
- [x] At least 4GB in size
- [x] USB is recommended to have at least 8GB for the backup step

The backup goes to the USB drive, in `opencreator/backups/`, next to the
installer's log. The installer warns when the drive has less than 256 MB free,
or when the backup folder is missing or read-only. The stock timelapse frames
(`/usr/data/firmwareRes/camera/jpeg`) can be large; if the drive has no room
for them, they're skipped with a warning and the rest is still backed up.

## Requirements for printer

- [x] A Creator 5 (PID 0028) or Creator 5 Pro (PID 0029)
- [x] At least 200MB on the prog partition
- [x] At least 2 GB free on `/usr/data` for a new install. Updates and setup changes don't need this.
- [x] An active and stable internet connection of at least 1 mbps. Everything except the MCU firmware is downloaded during the install.

If `/usr/data` is short of space, the *Ready to install* page says
*Not enough free space* and offers **Check again** and
[Clean up storage](installer.md#clean-up-storage). The space taken by other
custom firmware that the installer removes counts as free.

A wired connection is more reliable than Wi-Fi for the downloads. If the
printer has no internet, the installer lists the Wi-Fi networks it can see so
you can join one from the screen.

## Steps to install OpenCreator

1. Download the zip from the [latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest) and extract it to the root of the USB drive.
   The root of the drive should then hold `runFirmwareExe.sh` and an `opencreator/` folder.
2. Reboot the printer with the USB drive plugged in. The stock startup runs
   `runFirmwareExe.sh` from the drive, as it would for a FlashForge update, and
   that starts the installer.
3. Tap **Get started** and follow the on-screen steps. If you're not sure what "tunneled" means, choose *On printer SoC*.
4. Wait for the install. The installer says it often takes 30 minutes or more:
   Entware, the Python packages and the MCU firmware are installed one after
   another, and the backup adds to that. Don't power off; the MCU firmware is
   flashed last.
5. When it finishes, unplug the USB drive, then turn the printer off and on
   with its power switch. Unplug first: a drive left plugged in can be picked
   up again on the next start.
6. After it starts you'll see the new boot logo, the touchscreen UI you chose,
   and Fluidd or Mainsail in your browser at the printer's IP address.
7. Work through the [first-time setup](../reference/printer-features.md#first-time-setup) dialog in the web UI.
8. Set up your slicer for OpenCreator: follow [Slicer Configuration](slicer-config.md) before your first print.

Each choice in the installer, and what it installs, is described on the
[OpenCreator Installer](installer.md) page.

## Steps to update OpenCreator
There are two ways.

### Way 1: Fluidd/Mainsail
Fluidd and Mainsail have a way for smaller updates that don't affect most packages on the printer.

1. Navigate to the software update section
2. Update **opencreator**. Kalico appears as **klipper**; the updater below brings it to the newest commit of its branch anyway, so updating **klipper** too is optional
3. Reboot via switch or host restart

Updating **opencreator** pulls the opencreator-fs repository. Within a minute
the printer's updater merges the new config templates into your configs,
keeping your edits, updates OpenCreator's startup scripts, brings Kalico to the
newest commit of its branch (not while printing) and flashes new MCU firmware
once the printer is idle. It doesn't restart Klipper for you. Details are in
[The updater](../reference/architecture/firmware-and-updates.md#the-updater) and
[Making the configs yours](../cfw/configs-guide.md#how-updates-treat-your-changes).

The update manager's entries come from `moonraker.conf` and the installer:
**opencreator**, **mainsail** and **fluidd** (in the shipped `moonraker.conf`),
**timelapse**, **grumpyscreen** or **helixscreen** (added by their install
steps), plus Moonraker's own **klipper** and **moonraker** entries and any
[plugins](../reference/plugins.md) you installed.

### Way 2: OpenCreator Installer Update
Sometimes an update can't be distributed like that, this is the other way for more major updates.

1. Load the update by copying files overtop the existing files
2. Plug in the USB drive and reboot
3. The installer opens on **Update available**. Choose *Back up and update* or *Update without backup* (backups make it last significantly longer and are not required for updates)
4. Restart when it prompts you

An update keeps your configs and files, and saves OpenCreator files you changed
to the backup. *Change setup* on the same page lets you pick the mode, web UI
and touchscreen again. See [Update available](installer.md#update-available).

## Uninstalling OpenCreator
Launch the installer from the USB drive and choose **Rollback to stock**. It
offers two kinds of rollback:

| | Quick rollback | Full rollback |
| --- | --- | --- |
| Offered | When a stock `firmwareExe` copy is on the printer | Always, once the model is detected |
| `firmwareExe` | FlashForge's, from the copy OpenCreator kept | FlashForge's, from the kept copy, or downloaded if the printer has none |
| Boot logo | Stays OpenCreator's | Stock logo put back |
| MCU firmware | Left as it is | FlashForge's newest for your model is downloaded and flashed by the stock firmware at the next boot (a few minutes) |
| Needs internet | No | Yes |
| Early boot hook and login banner | Removed | Removed |

Full rollback downloads from the FlashForge-C5-Modding-Group firmware archive
for your model and checks every file against its hash before anything changes.
Use it to go back to bone stock. After it, unplug the USB drive, reboot, and
don't power off while the stock firmware flashes the boards.

Both rollbacks rename `install.json` to `install.json.rolled-back`, so the next
installer run offers a fresh install. OpenCreator's files stay on the printer;
install again to go back. When you do, the installer notices that
`firmwareExe` is back to stock and runs a full install, flashing the MCUs again.

There's also **Restore backup**, which unpacks the installer's last backup from
the USB drive. That puts back FlashForge's `firmwareExe`, Moonraker, the
`opencreator` folder, the web UIs, nginx and the boot logo as they were before
the install, and removes folders that didn't exist then. It does not roll back
MCU firmware, and Entware stays.

!!! warning "Files left over"
    Some files are left over after uninstalling. They can be removed manually:
    `/usr/data/opencreator`, `/usr/data/grumpyscreen`, `/usr/data/helixscreen`
    and `/usr/data/python-hf`.

    Moonraker is also updated by OpenCreator, so if you go back to stock you'll need
    to reinstall FlashForge's original version from their download.

    If you picked Fluidd during install, you'll also need to revert Nginx to the stock config.

The [SSH login banner](installer.md#login-banner) doesn't need cleaning up: a
rollback removes it, and it turns itself off whenever FlashForge's firmware is
back in place.

### Restoring the stock boot logo
The OpenCreator boot logo will be removed when you use the full-rollback option. Here's a way if you do it via normal software updates.

1. Download the [stock logo](../assets/images/stock-boot-logo.jpeg)
2. Copy it over `/usr/prog/logo.jpeg` on the printer, keeping that file name
3. Reboot the printer

[![Stock FlashForge boot logo](../assets/images/stock-boot-logo.jpeg){ loading=lazy width=160 }](../assets/images/stock-boot-logo.jpeg)

OpenCreator also keeps the original as `/usr/data/opencreator/logo.jpeg.stock`.

## Safety

- **Don't power off while the installer runs**, especially while it flashes the
  MCU boards. A power loss there can leave the printer needing firmware
  recovery. The same applies to the first boot after a full rollback, while
  the stock firmware flashes the boards.
- **Every step checks the boot script.** After each install step, and after a
  failure, the installer makes sure stock's `/usr/prog/app_startup.sh` is still
  there and executable, so the printer can always boot.
- **A broken startup can be fixed from outside.** OpenCreator's
  [early boot hook](../reference/early-boot.md) boots it even if `app_startup.sh` breaks,
  and runs a recovery script from a USB stick.
- **Change the default root password.** Every install gets the same one; see
  [Root login](installer.md#root-login).

## Troubleshooting

### The installer stops

When a step fails, the installer shows *Installation stopped* with the error in
red. Tap **Log** (top right) to see every step's output; the same log is saved
on the USB drive as `opencreator/backups/opencreator-installer.log`. If there's
a backup, the error page offers *Restore backup*. Most messages say
*nothing was changed*; then you can fix the cause and run the installer again.

| Message | What to do |
| --- | --- |
| `No internet connection. Connect the printer to Wi-Fi and try again; nothing was changed` | Join a network from the installer's Wi-Fi list, or plug in a cable. |
| `Could not join <network>. Check the password and try again` | Wi-Fi passwords are 8 to 63 characters. Retype it. |
| `Joined <network> but there is no internet through it` | The network has no route to the internet (or a captive portal). Use another one. |
| `unsupported FlashForge kernel package ...` | Your FlashForge firmware is newer than this installer. Wait for an installer update. |
| `unsupported or undetected printer model` | `/usr/prog/app_startup.sh` must declare `Creator5` (PID 0028) or `Creator5Pro` (PID 0029). |
| `only ... MB free on /usr/data; a new install needs 2048 MB. Nothing was changed` | Free space, for example with [Clean up storage](installer.md#clean-up-storage). |
| `backup destination missing` or `backup destination is not writable` | The `opencreator/backups/` folder on the drive is missing or the drive is read-only. Re-extract the zip to a FAT32 drive. |
| `Entware's package list can't be downloaded; check the printer's internet (a captive portal or DNS filter can block bin.entware.net)` | The network blocks Entware's server. Try another network. |
| `Entware's server (bin.entware.net) didn't deliver opkg after 5 tries; it's probably down for a moment. Run the installer again later` | Wait, then run the installer again. |
| `failed: <step>.sh` | One install step failed. The lines above it in the log say why. |

If HTTPS downloads fail with *certificate is not yet valid*, the printer's
clock is wrong; it has no hardware clock. The installer sets it from time
servers, and if every one fails, the log says
`Could not set the clock; HTTPS downloads may fail` and shows the `date -s`
command to set it by hand.

### Entware warnings

Warnings about Entware are usually repairs, not failures. The installer only
uses Entware's tools while they work; until then it uses the system's tools and
says `Entware on /opt does not work; using the system tools until it is repaired`.
The Entware step then reinstalls a broken Entware (keeping the old one as
`/usr/data/bin/opt.broken`, which you can delete once everything works),
reinstalls damaged packages, and moves aside any `/opt/bin` tool that doesn't
run. See [Entware](../reference/architecture/firmware-and-updates.md#entware) for the details.

### The printer won't move after a restart

Right after Klipper restarts, homing and other moves can fail with
`Missing dock confirmation for T0,T1,T2,T3; motion blocked` (the list names
the heads concerned). Each of the four heads must report that it's either in
its dock or on the carriage, and Klipper refuses to move until they do. On the
test printer this cleared on its own within a few minutes: wait, then try
`G28` again. A refused `G28` is harmless. If it doesn't clear, check that every
head sits properly in its dock, and see
[Toolhead Dock Calibration](../reference/printer-features.md#toolhead-dock-calibration).

### The wrong touchscreen starts

The touchscreen UI that runs is the `"touchscreen"` value in
`/usr/data/opencreator/install.json`: `yes` for GrumpyScreen, `helix` for
HelixScreen, `no` for none. The installer writes it, and at boot each screen's
startup script reads it and only starts its own screen. To switch between
installed screens, log in over SSH and run:

```sh
oc-switchscreen            # which screen is on, and whether it's running
oc-switchscreen grumpy     # GrumpyScreen on, HelixScreen off
oc-switchscreen helix      # HelixScreen on, GrumpyScreen off
```

It switches right away and keeps the choice after a reboot. It refuses while a
print is running or paused, and can only switch to a screen that's installed;
otherwise run the installer and use *Update Configs*. Until the printer has
booted once with the command, run it as
`sh /usr/data/opencreator/startup/commands/oc-switchscreen`.

### Asking for help

Ask on the [Discord](https://discord.gg/RsdkqDtfww) and attach a support zip.
Over SSH, run:

```sh
sh /usr/data/opencreator/startup/commands/support-zip.sh
```

GrumpyScreen runs the same script from its menu. It writes `support.zip` to
the config folder, so you can download it from the web UI's configuration
files. It holds:

- the last 2 MB of `printer.log`, `moonraker.log`, `AFC.log` and every log in `/tmp`;
- your `.cfg` files, `moonraker.conf` and the AFC configs, with lines for URLs, passwords, tokens, secrets and keys replaced by `<removed>`;
- system details: `install.json`, the Kalico and opencreator-fs commits, free space, memory and running processes.

Logs in `/tmp` are lost at a reboot, so make the zip before rebooting. For an
installer problem, send `opencreator-installer.log` from the USB drive instead.
The full list of logs is in [Printer-side layout](../reference/architecture/printer-layout.md#logs).
