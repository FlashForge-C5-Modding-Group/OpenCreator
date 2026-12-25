---
description: "Every warning and error the OpenCreator Installer can show on the Creator 5, what it means and how to fix it."
---

# Installer messages

Warnings appear after the initial printer check. Errors stop the current
operation and appear in red. In either case, **Log** shows the full output;
the same log is saved on the USB drive as
`opencreator/backups/opencreator-installer.log`.

## Warnings

None of these warnings stops the installer on its own.

| Warning | Meaning |
| --- | --- |
| `Low space on /usr/data: ... MB free, 256 MB recommended` | Free some space, for example with [Clean up storage](restore-and-rollback.md#clean-up-storage). |
| `Only ... MB free on the printer (/usr/data). A new install needs 2 GB free: free up space first. Updates and config changes still work.` | A new install will be blocked until there's room. |
| `Low space on backup drive: ... MB free` | Use a bigger USB drive, or *Install without backup*. |
| `Backup destination missing` / `Backup destination is not writable` | Re-extract the release to a FAT32 drive that isn't write-protected. |
| `Previous ... install detected! This will be backed up and removed!` | Another custom firmware is on the printer. It's archived to the backup drive, then removed. |
| `Old Moonraker copies found in /usr/prog/moonraker! These will be backed up and removed!` | Leftover Moonraker copies are archived, then removed. |
| `Printer model not detected (expected Creator5 or Creator5Pro in /usr/prog/app_startup.sh)` | Installing is blocked. |
| `firmwareExe is back to stock, so OpenCreator is not running. Continuing will reinstall OpenCreator.` | See [Update available](walkthrough.md#update-available). |
| `HelixScreen on a ... MB printer: not recommended; it may run the printer out of memory.` | HelixScreen is being installed on a [256 MB printer](../installation-and-safety/256mb-printers.md) because you chose it after the warning, or an earlier install recorded it. |

## Errors

When something fails, the installer shows *Installation stopped* (or
*Restore stopped*, *Rollback stopped*, *Cleanup stopped*) with the error in
red, and runs no later steps. Messages that end in *nothing was changed* mean
you can fix the cause and start over.

| Error | What to do |
| --- | --- |
| `No internet connection. Connect the printer to Wi-Fi and try again; nothing was changed` | Join a Wi-Fi network from the installer, or use a cable. |
| `No Wi-Fi adapter found` / `Cannot start Wi-Fi` | Use a wired connection. |
| `Wi-Fi passwords are 8 to 63 characters` | Retype the password. |
| `Could not join <network>. Check the password and try again` | Wrong password, or the network is out of range. |
| `Joined <network> but there is no internet through it` | Use another network. |
| `unsupported or undetected printer model` | See [Supported kernel packages](safety.md#supported-kernel-packages) and the model check on that page. |
| `unsupported FlashForge kernel package ...` | Wait for an installer that supports your FlashForge firmware. |
| `the printer is missing: ...; nothing was changed` | A system tool the installer needs is missing from the printer. Ask on Discord. |
| `only ... MB free on /usr/data; a new install needs 2048 MB. Nothing was changed` | Free space first. |
| `backup destination missing: ...`, `backup destination is not writable`, `cannot create backup directory` | Check the USB drive. |
| `backup failed: the USB drive is full (... MB free; /... is ... MB before compression). Free up space on it ...` | The USB drive ran out of room. Delete older backups from its `opencreator/backups` folder, use a bigger drive, or *Install without backup*. Nothing half-written is left on it. |
| `backup failed: /...` | The drive failed while backing up. |
| `eMMC expansion failed; see the log. /usr/data was left as the log says` | *Expand* on the [Use the whole eMMC?](walkthrough.md#the-first-install) page stopped. OpenCreator itself is installed; read the log before you power cycle. |
| `Entware's package list can't be downloaded; ...` | Something blocks `bin.entware.net`: a captive portal or DNS filter. Try another network. |
| `Entware's server (bin.entware.net) didn't deliver opkg after 5 tries; ...` | Entware's server is busy. Run the installer again later. |
| `Entware packages still damaged after reinstalling: ...` | Run the installer again; if it repeats, send the log. |
| `failed: <step>.sh` | One install step failed. The lines above it in the log say why. |
| `no stock firmwareExe found on the printer; nothing was changed` | Quick rollback has nothing to restore. Use *Full rollback*. |
| `could not download ... ; nothing was changed`, `... failed its checksum; nothing was changed` | Full rollback couldn't fetch FlashForge's files. Check the internet and try again. |
| `/usr/data needs ... MB free for the stock files, ... MB free; nothing was changed` | Full rollback needs 128 MB free. Free space with [Clean up storage](restore-and-rollback.md#clean-up-storage). |
| `could not read the software version in ...; nothing was changed`, `the archive's ... ; nothing was changed` | The firmware archive isn't laid out as the installer expects. Use the stock-2.0 USB drive, and report it on Discord. |
| `could not install ... The old files were put back`, `could not replace ... The old files were put back` | Full rollback stopped while writing FlashForge's files and undid its changes. Run it again; if it repeats, send the log. |
| `... Not everything could be put back (...); the old files are in ...` | Full rollback stopped and couldn't undo all of it. Leave the printer on, run it again, and ask on Discord if it repeats. The old files are in that folder on the USB drive. |
| `A serial number is 4 to 32 letters, digits or dashes; nothing was changed` | [Serial number](tools.md#serial-number): retype it as on the printer's label. |
| `No writable backup drive for the old boot scripts; nothing was changed`, `No writable backup drive for the old device_config.conf; nothing was changed` | [Printer model](tools.md#printer-model) and [Serial number](tools.md#serial-number) copy the old files to the USB drive first. Check the drive. |
| `The USB drive isn't writable, so the logs weren't saved`, `could not save the logs; is the USB drive full?` | [Save logs to USB](tools.md#save-logs-to-usb) needs a writable drive with some free space. |
| `The current model could not be detected; nothing was changed`, `No boot script declares the model; nothing was changed` | `/usr/prog/app_startup.sh` has no `MACHINE=` line, so there's nothing to switch. |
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

The installer's log is on the USB drive, at
`opencreator/backups/opencreator-installer.log`, with a copy on the printer at
`/usr/data/logs/opencreator-installer.log`. The **Log** screen and the pages
shown when something stops say so too. Each run of the installer starts a new
log. The 20 runs before it are kept next to it: `opencreator-installer.1.log`
is the last one, `.2.log` the one before that. For help, send the log on the
[Discord](https://discord.gg/RsdkqDtfww). For problems after the install, see
[Asking for help](../installation-and-safety/troubleshooting.md#asking-for-help).
