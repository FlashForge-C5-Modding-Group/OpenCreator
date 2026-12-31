---
full_title: "Creator 5 troubleshooting"
description: "Find the fix for a problem on a FlashForge Creator 5 or 5 Pro with OpenCreator by its symptom or exact error message."
---

# Troubleshooting

Use the symptom or exact message to find the relevant guide. Installer problems
and problems after installation have different logs; [Collecting logs](#collecting-logs)
explains what to attach when asking for help.

## Installing and starting

| Symptom | Short answer | Full guide |
| --- | --- | --- |
| The installer stops with a red error | Open **Log**, fix the cause in the message, then run it again when it says nothing was changed. | [Installer errors](installer/messages.md#errors) |
| A new install is blocked for lack of space | A new install needs 2 GB free on `/usr/data`; updates and setup changes don't. Clean up storage deletes print files, videos and logs, so check its list first. | [Clean up storage](installer/restore-and-rollback.md#clean-up-storage) |
| The installer cannot reach the internet | Join Wi-Fi from its network list or use a cable. Captive portals and DNS filters can block Entware even when other sites work. | [Installation troubleshooting](installation-and-safety/troubleshooting.md#the-installer-stops) |
| Entware is reported broken | This is normally repaired rather than fatal: the installer uses system tools until it reinstalls Entware or its damaged packages. | [Entware repairs](installer/what-gets-installed.md#entware-repairs) |
| The printer does not start OpenCreator | `/tmp/early.log` records whether the early boot hook found stock firmware, a recovery stick or a missing data partition. | [Early boot troubleshooting](../reference/early-boot.md#troubleshooting) |
| Startup is broken and SSH is unavailable | A recovery stick can run `runRecovery.sh` and copy the early boot logs to the drive without network access. | [Recovery stick](../reference/early-boot.md#recovery-stick) |

## Motion, docking and printing

| Symptom | Short answer | Full guide |
| --- | --- | --- |
| `Missing dock confirmation ...; motion blocked` | Just after a Klipper restart this can clear within a few minutes; wait and retry `G28`. If it remains, check that each head is fully docked and its sensor reads correctly. | [Printer won't move after a restart](installation-and-safety/troubleshooting.md#the-printer-wont-move-after-a-restart) |
| `Multiple heads appear attached` or `Conflicting dock/grab sensors` | Do not move the printer until the heads and docks physically match the sensor readings. | [Common messages](../cfw/support.md#common-messages) |
| A print cancels because a tool has no filament | Every tool used by the sliced file must have filament loaded; check the tool-to-filament mapping as well as the physical spool. | [Print workflow troubleshooting](../reference/print-workflow/stop-and-cancel.md#troubleshooting) |
| `build plate not detected` | Fit the plate. If the check misreads, print start accepts `BUILDPLATE_CHECK=0`. | [Print workflow troubleshooting](../reference/print-workflow/stop-and-cancel.md#troubleshooting) |
| `Automatic nozzle Z is not applied` | Nozzle Z measurement did not run or failed for the attached tool. Read the earlier console message for the cause before attempting low-Z motion. | [Print workflow troubleshooting](../reference/print-workflow/stop-and-cancel.md#troubleshooting) |
| A purge line is skipped | `No purge line for T…` affects only the named tool; the print continues. | [Print workflow troubleshooting](../reference/print-workflow/stop-and-cancel.md#troubleshooting) |
| The Pro refuses to heat the chamber with a door open | Close the doors or turn the chamber heater off. | [Print workflow troubleshooting](../reference/print-workflow/stop-and-cancel.md#troubleshooting) |

## Slicer and uploads

| Symptom | Short answer | Full guide |
| --- | --- | --- |
| `No hotend temperature found in G-code header` | Keep Orca's config block in the file, or provide the requested `C5_PRINT_START` values yourself. | [Slicer troubleshooting](slicer-config/troubleshooting.md) |
| No slicer time estimate | Clear the profile's File header G-code and upload the file again. | [File header G-code](slicer-config/machine-gcode.md#file-header-g-code) |
| A 3MF is refused or prints the wrong plate | It must contain sliced G-code, and only its first sliced plate is used. Export plates separately. | [Slicer troubleshooting](slicer-config/troubleshooting.md) |
| No adaptive mesh or object-side purge line | Turn on **Label objects** and **Exclude objects** in the print profile. | [Print profile](slicer-config/settings.md#print-profile) |
| A slicer Z offset does nothing | OpenCreator measures nozzle Z and ignores `G92 Z…` and `SET_GCODE_OFFSET Z=…` in the file. Use baby stepping instead. | [What the printer reads](slicer-config/index.md#what-the-printer-reads-from-your-file) |

## Updates, configs and add-ons

| Symptom | Short answer | Full guide |
| --- | --- | --- |
| A `<file>.conflict` appears after an update | The update and your edits changed the same lines. Resolve the marked conflict rather than deleting your config. | [Resolving a conflict](../cfw/configs-guide/updates.md#resolving-a-conflict) |
| A plugin stops the printer or Klipper from working | Disable it with `oc-plugin disable <id>` to test whether it is the cause, then check its error against the plugin table. | [Plugin troubleshooting](../reference/plugins/using.md#troubleshooting) |
| `Klippy already has a module called ...` | The plugin uses a module name already present in Kalico; the plugin must rename it. | [Plugin troubleshooting](../reference/plugins/using.md#troubleshooting) |
| Klipper does not restart after a plugin change | If Moonraker did not answer, restart Klipper yourself from Fluidd or Mainsail once no print is running. | [Plugin troubleshooting](../reference/plugins/using.md#troubleshooting) |

## Touchscreen and SBC

| Symptom | Short answer | Full guide |
| --- | --- | --- |
| The wrong touchscreen starts, or both seem to start | Check `"touchscreen"` in `install.json` and use the `switchscreen` macro, or `oc-switchscreen happy`, `grumpy` or `helix` over SSH; apart from HappyScreen, only an installed screen can be selected. | [The wrong touchscreen starts](installation-and-safety/troubleshooting.md#the-wrong-touchscreen-starts) |
| HappyScreen or GrumpyScreen cannot reach Klipper in tunneled mode | Set `host` under `[moonraker]` in `happyscreen.cfg` or `grumpyscreen.cfg` to the SBC address. HelixScreen asks for the SBC's Moonraker address in its setup wizard. | [Installation complete](installer/walkthrough.md#the-first-install) |
| `OC_CONFIG_SYNC` is missing, or nothing is copied to the printer | It needs a [link](../cfw/rpi-klipper/link.md#linking-them), and Klipper on the SBC has to have been ready once. Restart Klipper after that for the macro to show up. Nothing is copied during a print. | [Keeping the settings the same](../cfw/rpi-klipper/link.md#keeping-the-settings-the-same) |
| `switchscreen` says `not linked with the printer yet` | On an SBC, the two have to be linked first. They do that by themselves, a few minutes after both are on. | [Linking them](../cfw/rpi-klipper/link.md#linking-them) |
| The SBC tunnel reports missing git | Entware is missing or broken on the printer; run the installer again so it can repair the tunnel prerequisites. | [SBC installation](../cfw/rpi-klipper/printer-setup.md#installation-on-the-printer) |

## Collecting logs

For an installer problem, attach `opencreator/backups/opencreator-installer.log`
from the USB drive. For a problem after installation, make a support zip before
rebooting so the logs in `/tmp` are not lost. Tap **Settings**, **Tools**, **Support ZIP**
in HappyScreen, or run this over SSH:

```sh
sh /usr/data/opencreator/startup/commands/support-zip.sh
```

The zip is written to the config folder and removes URLs, passwords, tokens,
secrets and keys from the configs it includes. See
[Asking for help](installation-and-safety/troubleshooting.md#asking-for-help)
for its full contents, then attach it on the
[Discord](https://discord.gg/RsdkqDtfww).
