---
description: Installing tunnel mode on the printer, updating its bridge with oc-tunneled, and returning to SoC mode.
---

# Set up and update the printer

The printer side runs the USB serial bridge and, if selected, its local
touchscreen. Klipper, Moonraker and the web UI run on the SBC instead.

## Installation on the printer

1. Make sure the printer is on any FlashForge firmware, then plug in the
   [OpenCreator Installer](../../getting-started/installer/index.md) media as outlined on the [installation page](../../getting-started/installation-and-safety/index.md).
2. Click to use "Tunneled". A warning asks you to read this page and have an SBC with USB
   gadget mode ready; **I understand** unlocks after 15 seconds. Then choose the touchscreen:
   HappyScreen (recommended), GrumpyScreen, HelixScreen or none.
3. Wait for installation to finish. The printer needs internet: it installs Entware, LoopScript,
   a hard-float Python (which `oc-tunneled` and `oc-plugin` run on) and the socat bridge
   ([details](../../getting-started/installer/what-gets-installed.md)). No Klipper, Moonraker or web UI is installed on
   the printer in this mode.
4. Restart your printer.
5. HappyScreen and GrumpyScreen find the SBC by themselves once it's [set up](sbc-setup.md) and the two are
   [linked](link.md). HelixScreen's setup wizard asks for the SBC's address. See
   [Touchscreen and plugins](touchscreen.md).

### What the tunnel step does

1. Downloads opencreator-tunnel and copies its `printer-socat` folder (`c5_socat.py` and
   `identify_monitor.c`) to `/usr/prog/c5-tunnel-socat`.
2. Checks `c5_socat.py` with the printer's Python 3.8 and builds `identify_monitor` with
   Entware's gcc.
3. Makes `/usr/data/opencreator/tunneled/tunneled.sh` executable. That's the switch: from the
   next boot, `firmwareExe` runs it instead of the normal startup, so the printer only runs the
   bridge and its touchscreen. What it starts is on
   [Boot and services](../../reference/architecture/boot-and-services.md#tunneled-printers).

Some of FlashForge's kernels have no usb-serial, which the bridge needs. OpenCreator's own drivers
for it, in `/usr/data/opencreator/startup/usb-modules`, are loaded there at startup and updated with OpenCreator.

Continue with [Set up the SBC](sbc-setup.md).

## Updating the printer side

[Linked](link.md#updating-both), the printer updates itself after every update of **opencreator-updater** on the SBC. To
update OpenCreator on the printer by hand (the bridge's startup scripts, the launcher, GrumpyScreen's files), SSH
into the printer and run:

```sh
oc-tunneled
```

It pulls the latest opencreator-fs and puts the new files in place. They're used from the
next reboot. New firmware for the printer's boards is [flashed at the next
power-on](#board-firmware). Klipper's config isn't touched. On a printer that hasn't
rebooted since the update that added the command, run
`sh /usr/data/opencreator/tunneled/oc-tunneled` instead.

What `oc-tunneled` does, in order:

1. If the clock still says 1970 (the printer has no clock battery), starts setting it from the
   network and waits up to 60 s, since git refuses HTTPS certificates until then.
2. Pulls opencreator-fs in `/usr/data/opencreator/opencreator-fs` (local changes there are
   overwritten) and prints the old and new commit.
3. Pulls opencreator-tunnel into `/usr/data/opencreator/opencreator-tunnel` and updates the socat
   bridge in `/usr/prog/c5-tunnel-socat` when it changed: `c5_socat.py` only if it passes a
   Python 3.8 check, `identify_monitor` only if it builds. The running bridge isn't restarted,
   since nothing on the printer can tell whether the SBC is printing; reboot the printer to run
   the new one.
4. Runs the OpenCreator updater for OpenCreator's own folders.
5. Queues new firmware for the boards that need it.
6. Updates HappyScreen to its latest release, if it's installed. Your settings are kept, and the
   screen restarts by itself. The update manager on your SBC can't do this.

A new `oc-tunneled` and updater arrive through step 4, so a change to them only takes effect
from the run after. If your printer had `oc-tunneled` before it could update the board
firmware or HappyScreen, run it twice the first time.

### Board firmware

When `oc-tunneled` says firmware is staged:

1. Update Klipper on the SBC too, so it matches the boards.
2. When nothing is printing, **switch the printer off and on**. A reboot isn't enough, since
   the boards keep running and can't be flashed then.
3. Wait a few minutes. The printer flashes its boards first, then starts the tunnel.

Only boards with new firmware are flashed. If one fails, the printer tries again at the next
two power-ons, and running `oc-tunneled` again queues it again. The log is
`/usr/data/logs/oc-mcu-flash-pending.log`. To leave the firmware alone, run
`oc-tunneled --no-mcu`.

If it doesn't work, or the printer has no network, use a USB drive instead: download
`MCU-Update-Creator5-Tunneled.zip` or `MCU-Update-Creator5Pro-Tunneled.zip` for your model from the
[latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest).

| Message | What to do |
| --- | --- |
| `oc-tunneled: run it as root` | log in as root |
| `oc-tunneled: git not found (Entware)` | Entware is missing or broken; run the installer again |
| `the clock still says ...; check the network, or set it with date -s` | the printer has no network; fix Wi-Fi, or set the date by hand |
| `fetch failed (no network?)` | the printer can't reach GitHub |
| `this printer isn't in tunnel mode; its own updater already does this every minute` | a SoC install; nothing to do |
| `the new c5_socat.py fails the Python 3.8 check; the bridge is left as it is` | the old bridge keeps running; try again after the next opencreator-tunnel update |
| `identify_monitor didn't build; the old one is kept` | same as above |
| `MCU firmware: ... still waiting to be flashed` | switch the printer off and on |
| `MCU firmware: the last flash failed, ...; queueing it again` | switch the printer off and on; if it keeps failing, use the USB package |
| `MCU firmware: the installer's is waiting for a power-on` | switch the printer off and on, then run `oc-tunneled` again |
| `MCU firmware: ... doesn't match SHA256SUMS; not flashing` | a damaged download; run `oc-tunneled` again |

## Going back to SoC mode

If the printer ran OpenCreator in SoC mode before, run `switchhost host=printer` on the SBC. It
[moves Klipper](link.md#moving-klipper) with its settings, without the installer.

Otherwise, installing in SoC mode over a tunneled printer makes `tunneled.sh`
non-executable, which switches the printer back to running Klipper itself.
Use the [OpenCreator Installer](../../getting-started/installer/index.md) for
the new installation.

A config from an earlier SoC install is kept and used again. If the two are
[linked](link.md#keeping-the-settings-the-same), it already has the SBC's
settings and calibrations. Run `OC_CONFIG_SYNC TO=PRINTER` on the SBC first to
copy the latest ones. A printer that never ran Klipper itself has no config to
copy to.
