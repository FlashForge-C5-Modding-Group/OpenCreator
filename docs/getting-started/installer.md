# OpenCreator Installer

The OpenCreator Installer is a touchscreen app that runs on the Creator 5's own
screen. It walks you through installing OpenCreator CFW from a USB drive: on the
printer itself, or tunneled to a Raspberry Pi / SBC. It backs everything up
first, so you can go back. It is also a recovery tool: the same app restores a
backup, changes your setup, frees storage and rolls the printer back to stock.
Its source is the `opencreator-installer` repository.

How it works inside (the backend script, payload steps and Entware repairs) is
in [Firmware, installer and updates](../reference/architecture/firmware-and-updates.md#the-installer).
This page is the user's view.

## Download

The installer is part of each [OpenCreator release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest); use the latest one.
Extract the zip to the root of a FAT32 USB drive, then follow
[Steps to install OpenCreator](installation-and-safety.md#steps-to-install-opencreator).

The drive then holds:

```text
runFirmwareExe.sh            # run by the stock app_startup.sh at boot
opencreator/
  opencreator-installer      # the app
  install.sh                 # the backend that does the work
  payload/                   # the install steps, MCU and camera firmware
  backups/                   # backups and opencreator-installer.log
```

At boot, FlashForge's `app_startup.sh` runs `runFirmwareExe.sh` from a USB
drive, as it would for a FlashForge update. That starts the installer instead
of the normal boot. Unplug the drive afterwards, or the installer starts again
at the next boot.

## What you need

- [x] A Creator 5 or Creator 5 Pro on any [supported FlashForge firmware](installation-and-safety.md#supported-flashforge-firmware)
- [x] A USB drive that meets the [requirements](installation-and-safety.md#requirements-for-usb)
- [x] Internet on the printer (Entware, Kalico, Moonraker and the web UIs are downloaded during install)
- [x] For tunnel mode: an SBC with USB gadget mode, see [OpenCreator for SBC](../cfw/rpi-klipper.md)
- [x] At least 200MB on the prog partition, and 2 GB free on `/usr/data` for a new install

## How it goes

```mermaid
flowchart TD
  W[Welcome: Get started] --> A[Check printer model<br/>and kernel package]
  A --> B{Supported?}
  B -->|no| S[Stop: nothing is changed]
  B -->|yes| N{Online?}
  N -->|no| O[Pick a Wi-Fi network]
  O --> A
  N -->|yes| E{Where should<br/>Klipper run?}
  E -->|On printer SoC| F[Choose Fluidd or Mainsail]
  E -->|Tunneled| T[Read the tunneled-mode warning]
  F --> G[Touchscreen: GrumpyScreen,<br/>HelixScreen or No]
  T --> G
  G --> H[Ready to install:<br/>summary]
  H --> I[Back up, then install]
  I --> J[Reboot]
```

1. **Welcome.** Tap **Get started** to check the printer.
2. **Checking.** The installer reads the printer model and FlashForge kernel
   package. Everything is installed next to the stock software on the
   writable partitions. The bottom of the screen shows the
   installer version, the MCU firmware on the drive (and what the boards last
   got, if OpenCreator flashed them before), the kernel package and the build
   date.

   [![Installer checking the printer, with the OpenCreator logo](../assets/images/installer/check.png){ .oc-shot loading=lazy }](../assets/images/installer/check.png)

   Warnings found here (low space, a missing backup folder, other custom
   firmware or old Moonraker copies that will be backed up and removed) are
   shown on the next page. See [Warnings](#warnings).
3. **Where should Klipper run?** *On printer SoC* installs everything on the
   printer. *Tunneled* turns the printer's board into a bridge for an SBC.
   Both work on every supported FlashForge firmware version.

   [![Where should Klipper run? On printer SoC, Tunneled and Clean up storage](../assets/images/installer/mode.png){ .oc-shot loading=lazy }](../assets/images/installer/mode.png)

   Choosing *Tunneled* first shows **Tunneled mode: read this first**: you must
   have read [OpenCreator for SBC](../cfw/rpi-klipper.md) and have an SBC with USB
   gadget mode, such as a Pi Zero 2 W or a Pi 4/5 on its USB-C port, or the
   printer won't work. **I understand** unlocks after 30 seconds. The warning
   is skipped when the printer is already tunneled.
4. **Web interface** (SoC only): Fluidd (recommended) or Mainsail. Both are installed; the
   one you pick is the one the printer's web page shows.

   [![Choose web interface: Fluidd (recommended) or Mainsail](../assets/images/installer/web.png){ .oc-shot loading=lazy }](../assets/images/installer/web.png)
5. **Touchscreen**: *GrumpyScreen (recommended)*, *HelixScreen* or *No*.
   HelixScreen has limited support: it uses a lot of the printer's CPU and
   memory, which Klipper needs too, so a print may stop with
   "Timer too close". A warning page asks you to accept that first. It's
   installed from its newest release, betas included, using its build for the
   FlashForge AD5X, which has the same chip. See [Touchscreen choice](#touchscreen-choice).

   [![Install touchscreen UI? page](../assets/images/installer/touch.png){ .oc-shot loading=lazy }](../assets/images/installer/touch.png)
6. **Ready to install** shows the printer, mode, web UI and touchscreen you
   chose. *Back up and install* starts; *Install without backup* skips the
   backup (faster when re-running). If the model wasn't detected, installing
   is blocked here. If a new install doesn't have 2 GB free on `/usr/data`,
   this page says *Not enough free space* and offers **Check again** and
   [Clean up storage](#clean-up-storage) instead.

   [![Ready to install: printer, mode, web UI and touchscreen summary](../assets/images/installer/ready.png){ .oc-shot loading=lazy }](../assets/images/installer/ready.png)
7. **Installing** shows each step live with its number (*Step 3 of 11*), a
   progress bar, elapsed time and a rotating tip. The installer says it often
   takes 30 minutes or more: Entware, the Python packages and the MCU firmware
   are installed one after another. Don't power off.

   [![Installing, with the current step, progress bar and elapsed time](../assets/images/installer/installing.png){ .oc-shot loading=lazy }](../assets/images/installer/installing.png)
8. **Installation complete**: unplug the USB drive, then turn the printer off
   and on with its power switch. There's no reboot button.
   On a tunneled printer with GrumpyScreen, it reminds you to set `host` under
   `[moonraker]` in `/usr/data/grumpyscreen/grumpyscreen.cfg` to your SBC's
   address; until then the screen can't reach Klipper. HelixScreen's setup
   wizard asks for the SBC's Moonraker address (port 7125) on its first start.

   [![Installation complete](../assets/images/installer/done.png){ .oc-shot loading=lazy }](../assets/images/installer/done.png)

### Already installed

If the printer already has OpenCreator from the same installer version, the
installer opens on **OpenCreator is up to date**:

[![OpenCreator is up to date: Recovery, Update Configs, Update again and Clean up storage](../assets/images/installer/installed.png){ .oc-shot loading=lazy }](../assets/images/installer/installed.png)

- **Update again** re-runs the update with the current setup.
- **Recovery** runs the whole setup again, as above.
- **Update Configs** asks the same questions (where Klipper runs, web UI,
  touchscreen), then shows only what differs from the current setup and
  changes just that. For example, switching from *On printer SoC* to
  *Tunneled* only installs the bridge, and switching back only installs what
  SoC mode needs and isn't on the printer yet. Switching web UI changes which
  one the printer serves; turning a touchscreen off keeps it on
  the printer but stops starting it. Nothing is backed up. Anything the new
  setup needs that isn't on the printer yet is downloaded, so the printer
  needs internet. Reboot afterwards.
- **Restore backup** and **Rollback to stock** show up when there's a backup or
  the model is known. See [Restore and rollback](#restore-and-rollback).

### Update available

With an older OpenCreator installed, it opens on **Update available**, which
updates in place with the setup shown. Your configs and files are kept; OpenCreator
files you changed are saved to the backup. *Back up and update* and
*Update without backup* both keep the setup; *Change setup* asks the questions
again.

[![Update available: 0.0.3 to Public Alpha 4, with the setup that's kept](../assets/images/installer/update.png){ .oc-shot loading=lazy }](../assets/images/installer/update.png)

If `firmwareExe` is back to stock on a printer that has had OpenCreator (after
a rollback or a FlashForge update), the installer warns
*firmwareExe is back to stock, so OpenCreator is not running. Continuing will reinstall OpenCreator.*
and runs a full install, flashing the MCUs even if they were current, since
stock firmware may have been put back on them.

### No internet

Without internet, it lists the Wi-Fi networks it can see. Tap one and type its
password on the screen's keyboard. Quit starts the printer normally. After
joining, the installer sets the printer's clock, since HTTPS downloads fail on
a wrong date and the printer has no hardware clock.

[![No internet connection: a list of Wi-Fi networks with their signal strength](../assets/images/installer/offline.png){ .oc-shot loading=lazy }](../assets/images/installer/offline.png)

### Clean up storage

Every start page (first install, update, already installed, no internet,
unsupported kernel) has **Clean up storage**. Its confirmation page warns that
nothing can be brought back, and *Yes, delete* only works after a 10-second
countdown. It deletes:

[![Clean up storage? The list of what is deleted, the warning, and Yes, delete counting down from 10](../assets/images/installer/cleanup.png){ .oc-shot loading=lazy }](../assets/images/installer/cleanup.png)

- every print file (`.gcode`, `.3mf`, `.stl`), `.mp4` and log under `/usr/data`
  and `/usr/prog`;
- everything in `/usr/data/logs`, `/usr/data/update` (FlashForge update
  downloads), `/usr/data/opencreator/timelapse`,
  `/usr/data/opencreator/klipper/logs` and the Entware caches;
- other mods' leftovers, old Moonraker copies, and the stock
  Klipper docs and man pages.

Git checkouts (Klipper, Moonraker, opencreator-fs and the rest), the stock
firmware's own model files, the installer's backups and its log are kept.
When it's done, it shows how much space it freed and how much is free. It
can't be undone, and OpenCreator takes no responsibility for anything it breaks or
removes. Based on [CleanFlashforgeCreator5Pro](https://github.com/d3dorsett/CleanFlashforgeCreator5Pro).

### Supported kernel packages

Entware needs *legacy NaN*, which is switched on with one byte written at
an address that depends on the FlashForge kernel package. The installer
recognises the running kernel by its build banner in `/proc/version`, not by
the folders in `/usr/prog/PROGRAM/kernel/`, since after a FlashForge update
those can still hold the old package.

| Kernel package | FlashForge firmware | Address |
| --- | --- | --- |
| 2.0.1 to 2.0.6 | 1.7.8 to 1.9.8 | `0x00a130d1` |
| 2.0.7 | 1.9.9 | `0x00B330D1` |
| 2.0.8 | 2.0.0 | `0x00B030D1` |

On any other package the installer opens on *Unsupported FlashForge firmware*
and stops without changing anything.

## What gets installed

=== "On printer SoC"

    | Step | What happens |
    | --- | --- |
    | Entware | The Entware package manager in `/usr/data/bin/opt`, with git, gcc, Python and Moonraker's build dependencies. A broken Entware is repaired; see [Entware repairs](#entware-repairs). |
    | LoopScript | OpenCreator's startup system from [opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs): it replaces FlashForge's `firmwareExe` (a copy of the original is kept) and starts everything below at boot. It also installs the [early boot hook](../reference/early-boot.md) (`/usr/prog/module/driver.sh`), which boots OpenCreator even if `app_startup.sh` breaks and runs a recovery script from a USB stick, and replaces the boot logo with the OpenCreator one (the original is backed up). These are switched in by the last step, so a failed install leaves the stock ones. A rollback to stock removes the hook. |
    | Python | A hard-float Python in `/usr/data/python-hf`, which Kalico, Moonraker and `oc-plugin` run on. |
    | Klipper | [Kalico](https://github.com/FlashForge-C5-Modding-Group/kalico) with the OpenCreator printer config, including the [first-time setup dialog](../reference/printer-features.md#first-time-setup) and the OpenCreator Fluidd theme, in `/usr/data/opencreator/klipper`. A first install takes the printer's input shaper and hotend and bed PID tuning from FlashForge's config; a config you already have there is kept. |
    | Moonraker | The latest Moonraker, replacing FlashForge's older one. Its update manager lists Kalico, Moonraker, Mainsail, Fluidd and **opencreator** (the OpenCreator configs). Updating *opencreator* merges the new config templates into yours within a minute, keeping your own edits. Restart Klipper afterwards to load them. |
    | Timelapse | moonraker-timelapse, kept current by Moonraker's update manager. |
    | Web UI | The latest Mainsail and Fluidd; the printer's web page (port 80) shows the one you chose. |
    | Touchscreen | The latest [GrumpyScreen](https://github.com/FlashForge-C5-Modding-Group/grumpyscreen) release, or HelixScreen, if chosen. |
    | Root login and SFTP | Adds the root login `opencreator` (password `FlashForge2026`) for SSH, and SFTP on the same login. See [Root login](#root-login). |
    | Dryer | Turns on the dryer config only when a VDS dryer answers. See [Filament dryer](../reference/printer-features.md#filament-dryer-vds). |
    | MCU firmware | Last of all: flashes all four boards (eBoard, heaterBoard, levelBoard, mainBoardGD) from the package on the USB drive, after checking its checksum. Skipped if the boards already run that firmware. On kernel 2.0.8 the boards are flashed at the next power-on instead. |
    | Camera firmware | Updates the camera to FlashForge's camera firmware 1226 from their 2.0.0 update, which they ship but don't flash. Only an older camera is flashed; any problem is only a warning. |

=== "Tunneled"

    | Step | What happens |
    | --- | --- |
    | Entware | The Entware package manager, with git, gcc and socat. |
    | LoopScript | Same as SoC mode; in tunnel mode it starts the bridge instead of Klipper. |
    | Python | The hard-float Python in `/usr/data/python-hf`, for `oc-plugin` and `oc-tunneled`. |
    | Bridge | Installs the socat bridge in `/usr/prog/c5-tunnel-socat` and switches the printer's board to bridge-only mode, so it forwards the four boards to your SBC over USB. |
    | Touchscreen | The latest [GrumpyScreen](https://github.com/FlashForge-C5-Modding-Group/grumpyscreen) release, or HelixScreen, if chosen. Point GrumpyScreen at your SBC afterwards: set `host` under `[moonraker]` in `/usr/data/grumpyscreen/grumpyscreen.cfg`. |
    | Root login and SFTP | Same as SoC mode. |
    | MCU firmware | Same as SoC mode. |
    | Camera firmware | Same as SoC mode. |
    | SBC | Not done by the installer: after rebooting the printer, run the SBC installer from [OpenCreator for SBC](../cfw/rpi-klipper.md#on-the-sbc). |

The full list of payload steps, with their file names, is in
[The install](../reference/architecture/firmware-and-updates.md#the-install).

### Touchscreen choice

Your touchscreen choice is saved as `"touchscreen"` in
`/usr/data/opencreator/install.json`: `yes` for GrumpyScreen, `helix` for
HelixScreen, `no` for none. At boot, `40-grumpyscreen.sh` and
`41-helixscreen.sh` read it and only start their own screen; the one you
didn't choose stays on the printer but isn't started. Each screen is also added
to Moonraker's update manager.

To switch later, use *Update Configs* in the installer, or `oc-switchscreen`
over SSH (no reboot needed):

| Command | Does |
| --- | --- |
| `oc-switchscreen` | Shows which screen is on and whether it's running |
| `oc-switchscreen grumpy` | GrumpyScreen on, HelixScreen off |
| `oc-switchscreen helix` | HelixScreen on, GrumpyScreen off |

`oc-switchscreen` refuses while a print is running or paused (HelixScreen
needs about 60 MB more memory), and can't switch to a screen that was never
installed. It updates `install.json`, so a later install or update keeps the
choice. See also [Touchscreen](../reference/architecture/interfaces.md#touchscreen).

### Entware repairs

The installer only puts Entware's tools ahead of the system's while they work,
so a half-installed Entware can't break the backup or later steps. The Entware
step then repairs what it finds:

- an Entware whose `opkg` can't run is moved aside to `/usr/data/bin/opt.broken`
  and installed again (delete the old copy once everything works);
- damaged packages, from an interrupted download for example, are reinstalled;
- a tool in `/opt/bin` that doesn't run gets its package reinstalled, or is
  moved to `/opt/bin/<tool>.broken` when no package owns it.

Entware's server sometimes answers busy, so it tries up to five times.

## Restore and rollback

| Action | Where | What it does |
| --- | --- | --- |
| **Restore backup** | Start pages and the error page after a failed install, when a backup exists | Puts back FlashForge's `firmwareExe`, Moonraker, the `opencreator` folder, the web UIs, nginx, the tunnel bridge, the boot logo and the stock timelapse frames from the newest backup, and removes folders that didn't exist before. MCU firmware isn't rolled back, and Entware stays. |
| **Quick rollback** | *Rollback to stock*, when a stock `firmwareExe` copy is on the printer | Puts only FlashForge's `firmwareExe` back. The printer boots as stock; MCU firmware and the boot logo stay. No internet needed. |
| **Full rollback** | *Rollback to stock* | Puts FlashForge's `firmwareExe` back (downloaded if the printer has none), the stock boot logo, and FlashForge's newest MCU firmware for the model, which the stock firmware flashes at the next boot (a few minutes). Every download is checked against its hash first. |

Both rollbacks remove the early boot hook and the login banner hook, and
rename `install.json` to `install.json.rolled-back`. OpenCreator's files stay
on the printer; install again to go back. The user's view is in
[Uninstalling OpenCreator](installation-and-safety.md#uninstalling-opencreator).

## Root login

The installer adds a root login named `opencreator`, so you can SSH and SFTP
into the printer:

```sh
ssh opencreator@<printer IP>
```

Its default password is `FlashForge2026`. The installer's log shows it too
(the *Root login added* line): tap **Log** on the installer, or open
`opencreator/backups/opencreator-installer.log` on the USB drive.

!!! warning "Change the password"
    Everyone who installs OpenCreator gets the same default password. To set
    your own, log in over SSH and run:

    ```sh
    passwd opencreator
    ```

    Type the new password twice. Running the installer again keeps the
    password you set: an existing `opencreator` login is left alone.

### Login banner

Logging in over SSH shows the OpenCreator logo next to some details about the
printer, with the model underneath:

```text
        ▄▄▄▄▄▄▄▄      ▄▄▄▄▄▄▄▄▄
    ▗▟████████████▙▞▜███████████▄       OpenCreator
   ▟██▛▘        ▝▜██▙▝       ▝▜███▄     -----------
  ▐██▌            ███▌                  Uptime   2d 13h 22m
  ▐██▌            ███▌                  IP       <printer IP> (wlan0)
  ▐██▌            ███▌                  Storage  1.8 GB free of 5.5 GB in /usr/data
  ▐██▙▖           ▜██▙        ▄▄▄▄▖     Host     flashforge
   ▝▜█████████████▄▀████████████▀       Plugins  1 installed (oc-plugin list)
      ▝▀▀▀▀▀▀▀▀▀▀     ▀▀▀▀▀▀▀▀▀
            Creator 5 Pro

root@flashforge:/usr/data/opencreator#
```

The Plugins line counts the installed [plugins](../reference/plugins.md); with none it
points to `oc-plugin search`. The prompt is coloured and shows the folder
you're in. It works in the printer's own shell, so nothing extra needs
installing. If bash is installed through Entware, the login uses bash instead.

- Only interactive logins get it. SFTP, `scp` and `ssh <printer> <command>`
  aren't affected, so scripts and file transfers work as before.
- The logo needs a UTF-8 terminal. Windows Terminal, PuTTY and the macOS and
  Linux terminals all use UTF-8 by default.
- With bash, your own `~/.bashrc` can still set a different prompt.
- Rolling back to stock removes it. It also turns itself off if FlashForge's
  firmware is put back any other way, such as a FlashForge update.

To turn it off on your printer, delete `/etc/profile.d/opencreator.sh` and
`/usr/data/opencreator/startup/scripts/03-login.sh`.

## Safety features

<div class="grid cards" markdown>

-   :material-printer-3d-nozzle-alert: **Model check**

    ---

    Only a Creator 5 (PID 0028) or Creator 5 Pro (PID 0029) on a supported
    kernel package is accepted. Otherwise installing is blocked.

-   :material-backup-restore: **Backup first**

    ---

    Before anything changes, FlashForge's `firmwareExe`, Moonraker, the
    `opencreator` folder (Klipper and your config), the web UI folders, the
    nginx config, the boot logo, `app_startup.sh` and the stock timelapse
    frames are archived to the USB drive.

-   :material-restore: **Restore**

    ---

    If a backup exists, the installer offers *Restore backup*, also right after
    a failed install. Folders that did not exist before are removed again. MCU
    firmware is not rolled back, and Entware stays installed.

-   :material-alert-circle-check: **Preflight warnings**

    ---

    Warns when there is less than 256 MB free on the printer or the USB drive,
    or the backup folder is missing or read-only.

-   :material-text-box-search: **Log**

    ---

    The *Log* button shows everything the installer did. The same log is saved
    to the USB drive as `opencreator-installer.log`, with timestamps.

-   :material-shield-check: **Stock until the end**

    ---

    OpenCreator's launcher, boot logo and early boot hook are switched in by
    the last install step. After every step the installer checks that stock's
    `app_startup.sh` is still there and executable.

</div>

During the install, the eMMC runs at 100 MHz instead of FlashForge's 25 MHz,
and `/usr/data` and `/usr/prog` are remounted without the `sync` option, so
package installs don't wait for the flash on every write. The `sync` option
comes back when the installer exits, however it exits.

When the install finishes, it records what was installed (installer version,
model and PID, kernel package, mode, web UI, touchscreen, backup location and
time) in `/usr/data/opencreator/install.json`. The next run shows that as the
previous install.

!!! danger "Power"
    Do not power off the printer while the installer is running, especially
    during MCU flashing. A power loss there can leave the printer needing
    firmware recovery.

## Warnings

These show on the page after the check. None of them stops the installer on
its own.

| Warning | Meaning |
| --- | --- |
| `Low space on /usr/data: ... MB free, 256 MB recommended` | Free some space, for example with [Clean up storage](#clean-up-storage). |
| `Only ... MB free on the printer (/usr/data). A new install needs 2 GB free: free up space first. Updates and config changes still work.` | A new install will be blocked until there's room. |
| `Low space on backup drive: ... MB free` | Use a bigger USB drive, or *Install without backup*. |
| `Backup destination missing` / `Backup destination is not writable` | Re-extract the release to a FAT32 drive that isn't write-protected. |
| `Previous ... install detected! This will be backed up and removed!` | Another custom firmware is on the printer. It's archived to the backup drive, then removed. |
| `Old Moonraker copies found in /usr/prog/moonraker! These will be backed up and removed!` | Leftover Moonraker copies are archived, then removed. |
| `Printer model not detected (expected Creator5 or Creator5Pro in /usr/prog/app_startup.sh)` | Installing is blocked. |
| `firmwareExe is back to stock, so OpenCreator is not running. Continuing will reinstall OpenCreator.` | See [Update available](#update-available). |

## Errors

When something fails, the installer shows *Installation stopped* (or
*Restore stopped*, *Rollback stopped*, *Cleanup stopped*) with the error in
red, and runs no later steps. Open **Log** for the details. Messages that end
in *nothing was changed* mean you can fix the cause and start over.

| Error | What to do |
| --- | --- |
| `No internet connection. Connect the printer to Wi-Fi and try again; nothing was changed` | Join a Wi-Fi network from the installer, or use a cable. |
| `No Wi-Fi adapter found` / `Cannot start Wi-Fi` | Use a wired connection. |
| `Wi-Fi passwords are 8 to 63 characters` | Retype the password. |
| `Could not join <network>. Check the password and try again` | Wrong password, or the network is out of range. |
| `Joined <network> but there is no internet through it` | Use another network. |
| `unsupported or undetected printer model` | See [Supported kernel packages](#supported-kernel-packages) and the model check above. |
| `unsupported FlashForge kernel package ...` | Wait for an installer that supports your FlashForge firmware. |
| `the printer is missing: ...; nothing was changed` | A system tool the installer needs is missing from the printer. Ask on Discord. |
| `only ... MB free on /usr/data; a new install needs 2048 MB. Nothing was changed` | Free space first. |
| `backup destination missing: ...`, `backup destination is not writable`, `cannot create backup directory` | Check the USB drive. |
| `backup failed: /...` | The drive filled up or failed while backing up. |
| `Entware's package list can't be downloaded; ...` | Something blocks `bin.entware.net`: a captive portal or DNS filter. Try another network. |
| `Entware's server (bin.entware.net) didn't deliver opkg after 5 tries; ...` | Entware's server is busy. Run the installer again later. |
| `Entware packages still damaged after reinstalling: ...` | Run the installer again; if it repeats, send the log. |
| `failed: <step>.sh` | One install step failed. The lines above it in the log say why. |
| `no stock firmwareExe found on the printer; nothing was changed` | Quick rollback has nothing to restore. Use *Full rollback*. |
| `could not download ... ; nothing was changed`, `... failed its checksum; nothing was changed` | Full rollback couldn't fetch FlashForge's files. Check the internet and try again. |
| `backup archive damaged: ...` | Restore found a damaged backup archive. |

When the MCU firmware package on the drive fails its checksum, nothing is
flashed and the error page offers **Flash anyway**. That runs the install
again and flashes only if every firmware file inside the package matches its
own checksum list; otherwise it stops with nothing flashed. You can also
extract the release to the drive again and start over. If a board fails to
flash, `/usr/data/logs/` is copied to the drive as
`opencreator/logs/mcu-flash-<date>-<time>/`.

If downloads fail with *certificate is not yet valid*, the clock is wrong.
The installer asks time servers and then web servers for the time; if all of
them fail, the log says `Could not set the clock; HTTPS downloads may fail`
with the `date -s` command to set it by hand.

For help, send `opencreator-installer.log` from the USB drive on the
[Discord](https://discord.gg/RsdkqDtfww). For problems after the install, see
[Asking for help](installation-and-safety.md#asking-for-help).
