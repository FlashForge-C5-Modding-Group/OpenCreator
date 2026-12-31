---
full_title: "Creator 5 custom firmware FAQ"
description: "Short answers about OpenCreator on the FlashForge Creator 5 and 5 Pro: supported firmware, installing, going back to stock, slicers and touchscreens."
---

# Frequently asked questions

Short answers to questions covered elsewhere in the documentation. Follow the
links for requirements, exact steps and limitations.

## Choosing and installing

### Which printers and stock firmware versions are supported?

The Creator 5 (PID 0028) and Creator 5 Pro (PID 0029), on FlashForge firmware
1.7.8 through 2.0.2. You do not need to update or downgrade stock firmware
first. A newer stock kernel needs installer support before it can proceed.
See [Supported FlashForge firmware](installation-and-safety/index.md#supported-flashforge-firmware).

### Should I choose SoC or tunneled mode?

Choose **On printer SoC** if you want Klipper, Moonraker and the web UI on the
printer without extra hardware. **Tunneled** forwards the printer's boards to
an SBC over USB; the SBC then runs Klipper and needs its own setup. See
[Choose a path](index.md#choose-a-path) and [OpenCreator for SBC](../cfw/rpi-klipper/index.md).

### Can I keep the stock FlashForge software instead?

Yes. OpenCreator Legacy keeps the mostly stock control stack and adds selected
modifications, but it no longer gets meaningful updates or Discord support.
See [OpenCreator Legacy](../legacy/index.md).

### What do I need for installation?

A compatible printer, a FAT32 USB drive, internet on the printer, at least
200 MB on the prog partition and 2 GB free on `/usr/data` for a new install.
An 8 GB or larger drive is recommended for the backup. See
[Requirements for printer](installation-and-safety/index.md#requirements-for-printer)
and [Requirements for USB](installation-and-safety/index.md#requirements-for-usb).

### How long does the installer take?

Often 30 minutes or more, and you can walk away while it runs. Entware, Python packages and MCU firmware are
installed in sequence, and a backup adds time. Do not power off while it runs.
The screens are shown in [Installing step by step](installer/walkthrough.md).

### Does installation erase FlashForge's firmware?

No. OpenCreator is installed beside the stock files on writable partitions.
It replaces the `firmwareExe` launcher last and keeps the stock launcher as
`/usr/data/opencreator/firmwareExe.stock` and in the backup. See
[What changes on the printer](installation-and-safety/what-changes.md).

### Do I keep my print hours?

Yes. The print time and filament that FlashForge's firmware counted are added to the totals in Fluidd, Mainsail and
HappyScreen, once. If you installed OpenCreator before this existed, update **opencreator** and restart the printer.

- FlashForge doesn't save how many prints there were, so the number of prints starts at 0, and the old prints aren't in the
  history.
- If you go back to stock for a while, only what you printed there is added when you return.
- With Klipper on an SBC, they come over once the two are [linked](../cfw/rpi-klipper/link.md).

### What if my printer already has Legacy mods?

The installer can disable Legacy's LoopScript and webcam startup lines without
deleting `/usr/prog/scripts/`. It keeps the original `app_startup.sh` and puts
a copy in the backup. See [Moving from Legacy to CFW](../legacy/index.md#moving-from-legacy-to-cfw).

## Everyday use

### Which web interface and touchscreen can I use?

Fluidd and Mainsail are both installed in SoC mode; your installer choice
controls which one the printer serves. For the screen, choose HappyScreen
(recommended), GrumpyScreen, HelixScreen or none. HelixScreen isn't the recommended option, full support for
it may not be possible, and it can contribute to
`Timer too close` stops. See [Touchscreen choice](installer/what-gets-installed.md#touchscreen-choice).

### Can I open the printer by name instead of its IP address?

Yes, at `http://opencreator.local/`, once you turn it on in `moonraker.conf`. See
[Local name](../reference/printer-features/local-name.md).

### Can I change the touchscreen later?

Yes. Use **Update Configs** in the installer, or `oc-switchscreen happy`,
`grumpy` or `helix` over SSH, or the `switchscreen` macro in Fluidd or Mainsail. `happy` downloads HappyScreen if you don't have it. Switching by command needs no reboot but is
refused during a running or paused print. See
[The wrong touchscreen starts](installation-and-safety/troubleshooting.md#the-wrong-touchscreen-starts).

### Do I lose my calibration when I switch between SoC and tunneled mode?

Not if the SBC and the printer are linked. The SBC then copies its settings and calibrations to the printer, and
a new SBC can take over the printer's with `OC_CONFIG_SYNC FROM=PRINTER`. See
[Keeping the settings the same](../cfw/rpi-klipper/link.md#keeping-the-settings-the-same).

### What is the SSH login?

The installer creates root user `opencreator` with default password
`FlashForge2026`, for both SSH and SFTP. Change it with `passwd opencreator`;
re-running the installer keeps your new password. See
[Root login and SSH](installer/root-login.md).

### Which slicer should I use?

The documented setup uses OrcaSlicer or Flash Studio with the Moonraker agent.
A cloud profile and an OrcaSlicer 2.5.0 send plugin are available. See
[Slicer Configuration](slicer-config/index.md).

### Do I need to write a `C5_PRINT_START` line?

Normally no. OpenCreator builds one from the temperatures, tools, materials and
other values in Orca's embedded config. If you add your own line, it replaces
the generated one and must include `TOOL`, `HOTEND` and `BED`. See
[What the printer reads from your file](slicer-config/index.md#what-the-printer-reads-from-your-file).

### Can I print without a prime tower?

Yes. Notower purges into a fitted bucket after tool changes on multi-tool
prints. Turn the slicer's prime tower off and set the purge amount with
`; poop=0.05` in start G-code, adjusting the grams as needed. See
[Notower](slicer-config/machine-gcode.md#notower).

### Why does my slicer Z offset have no effect?

OpenCreator measures nozzle Z automatically and ignores `G92 Z…` and
`SET_GCODE_OFFSET Z=…` in the file. Use baby stepping for first-layer
adjustments; the offset is saved per nozzle. See
[Slicer Configuration](slicer-config/index.md#what-the-printer-reads-from-your-file).

## Updates and recovery

### How do I update without losing my configs?

Update **opencreator** from Fluidd or Mainsail for smaller updates. The updater
merges new templates into your configs while keeping your edits, then updates
startup files, Kalico and MCU firmware when appropriate. Major updates use a
new installer release. See [Updating OpenCreator](installation-and-safety/updating.md).

### How do I go back to stock?

Run the installer and choose **Restore or rollback**. Quick rollback restores the
stock launcher without internet; full rollback installs FlashForge's whole
firmware (program, Klipper, boot logo and MCU firmware). See [Going back to stock](installation-and-safety/going-back-to-stock.md).

### What does Restore backup do differently?

It restores the files archived before installation, including the launcher,
Moonraker, configs, web UIs, nginx and boot logo. It does not roll back MCU
firmware and leaves Entware installed. See
[Restore and rollback](installer/restore-and-rollback.md#restore-and-rollback).

### What if OpenCreator will not boot?

The early boot hook can still start OpenCreator when `app_startup.sh` breaks,
and a USB recovery stick can run a repair script. `/tmp/early.log` records its
decisions. See [Early boot and recovery stick](../reference/early-boot.md).

### Where do I ask for help?

Ask on the [Discord](https://discord.gg/RsdkqDtfww). Attach the installer log
for install failures or a support zip for problems after installation. Start
with the [Troubleshooting hub](troubleshooting.md) and
[Collecting logs](troubleshooting.md#collecting-logs).
