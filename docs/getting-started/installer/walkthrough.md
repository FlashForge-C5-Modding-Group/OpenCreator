---
full_title: "Install custom firmware on the Creator 5, step by step"
description: "Every page of the OpenCreator Installer in order, as you see it on the Creator 5's touchscreen, from the first install to updates."
---

# Installing step by step

This page goes through every page of the [OpenCreator Installer](index.md) in
order, as you see them on the printer's touchscreen. The short version of the
whole install is in
[Steps to install OpenCreator](../installation-and-safety/index.md#steps-to-install-opencreator).

## The first install

1. **Welcome.** Choose the language, English or French, and tap **Get started** to check the printer. The language is
   remembered on the USB drive.

    [![Your Creator 5, unlocked: Get started, English and Français](../../assets/images/installer/welcome.png){ .oc-shot loading=lazy }](../../assets/images/installer/welcome.png)

2. **Checking.** The installer reads the printer model and FlashForge kernel
   package. Everything is installed next to the stock software on the
   writable partitions. The bottom of the screen shows the
   installer version, the MCU firmware on the drive (and what the boards last
   got, if OpenCreator flashed them before), the kernel package and the build
   date.

    [![Installer checking the printer, with the OpenCreator logo](../../assets/images/installer/check.png){ .oc-shot loading=lazy }](../../assets/images/installer/check.png)

    Warnings found here (low space, a missing backup folder, other custom
    firmware or old Moonraker copies that will be backed up and removed) are
    shown on the next page. See [Warnings](messages.md#warnings).

3. **Where should Klipper run?** *On printer SoC* installs everything on the
   printer. *Tunneled* turns the printer's board into a bridge for an SBC.
   Both work on every supported FlashForge firmware version.

    [![Where should Klipper run? On printer SoC or Tunneled, a card for each](../../assets/images/installer/mode.png){ .oc-shot loading=lazy }](../../assets/images/installer/mode.png)

    Choosing *Tunneled* first shows **Tunneled mode: read this first**: you must
    have read [OpenCreator for SBC](../../cfw/rpi-klipper/index.md) and have an SBC with USB
    gadget mode, such as a Pi Zero 2 W or a Pi 4/5 on its USB-C port, or the
    printer won't work. **I understand** unlocks after 15 seconds. The warning
    is skipped when the printer is already tunneled.

4. **Web interface** (SoC only): Fluidd or Mainsail; *Back* returns to the
   previous page. Both are installed; the
   one you pick is the one the printer's web page shows.

    [![Choose web interface: Fluidd or Mainsail](../../assets/images/installer/web.png){ .oc-shot loading=lazy }](../../assets/images/installer/web.png)

5. **Touchscreen**: *HappyScreen* (recommended), *GrumpyScreen*, *HelixScreen* or
   *None*, and *Back* to the previous page.
   HelixScreen is not the recommended option, and full support for it may not
   be possible. It's installed from its newest release, betas included. On a
   [256 MB printer](../installation-and-safety/256mb-printers.md) in SoC mode
   (tunneled, Klipper runs on the SBC, so the RAM isn't a concern) its card
   says *Not advised*, and a warning page says it may use up
   to 60 MB more than GrumpyScreen during memory-heavy tasks, can freeze the
   printer and stop prints when memory runs out, may leave no room for plugins,
   and that you may get no support from OpenCreator for it; *Install anyway*
   unlocks after 5 seconds. See
   [Touchscreen choice](what-gets-installed.md#touchscreen-choice).

    [![Install touchscreen UI? page](../../assets/images/installer/touch.png){ .oc-shot loading=lazy }](../../assets/images/installer/touch.png)

6. **Ready to install** shows the printer, mode, web UI and touchscreen you
   chose. *Back up and install* starts; *Install without backup* skips the
   backup (faster when re-running). If the model wasn't detected, installing
   is blocked here. If a new install doesn't have 2 GB free on `/usr/data`,
   this page says *Not enough free space* and offers **Check again** and
   [Clean up storage](restore-and-rollback.md#clean-up-storage) instead.

    [![Ready to install: printer, mode, web UI and touchscreen summary](../../assets/images/installer/ready.png){ .oc-shot loading=lazy }](../../assets/images/installer/ready.png)

7. **Installing** shows each step live with its number (*Step 3 of 11*), a ring
   for the progress, elapsed time and a rotating tip. It often takes 30 minutes or
   more: Entware, the Python packages and the MCU firmware are installed one after
   another. You can walk away, but don't power off. What each step does is in
   [What gets installed](what-gets-installed.md).

    [![Installing, with the progress ring, the current step and the elapsed time](../../assets/images/installer/installing.png){ .oc-shot loading=lazy }](../../assets/images/installer/installing.png)

8. **Use the whole eMMC?** Only on a printer with a bigger eMMC than
   FlashForge's 8 GB (the 64 GB in some units, 256 MB or 512 MB of RAM; see [hardware variants](../installation-and-safety/256mb-printers.md)),
   where the rest is still unallocated. *Expand* grows `/usr/data` onto all of
   it; your files stay and nothing else on the eMMC moves. It unlocks after a
   short countdown. **Only expand with a reliable source of power:** losing
   power while the partition table and filesystem are written will brick the
   printer. *Skip* goes straight on, and OpenCreator works the same without it.
   If the printer's kernel won't take the new size right away, the rest
   finishes on its own at the next start (`startup/scripts/00-emmc-resize.sh`,
   which removes itself). This page also appears after *Update Configs*.

    [![Use the whole eMMC? with the power warning, Skip and Expand](../../assets/images/installer/emmc.png){ .oc-shot loading=lazy }](../../assets/images/installer/emmc.png)

9. **Installation complete**: unplug the USB drive, then turn the printer off
   and on with its power switch. There's no reboot button.
   On a tunneled printer, HappyScreen and GrumpyScreen find your SBC by themselves, a few
   minutes after both are on; see [Link the SBC and the printer](../../cfw/rpi-klipper/link.md). HelixScreen's setup
   wizard asks for the SBC's Moonraker address (port 7125) on its first start.

    [![Installation complete](../../assets/images/installer/done.png){ .oc-shot loading=lazy }](../../assets/images/installer/done.png)

If a step fails, the installer shows *Installation stopped* instead. See
[Installer messages](messages.md#errors).

## Other start pages

### Already installed

If the printer already has OpenCreator from the same installer version, the
installer opens on **OpenCreator is up to date**:

[![OpenCreator is up to date: Update again, Update Configs and Recovery](../../assets/images/installer/installed.png){ .oc-shot loading=lazy }](../../assets/images/installer/installed.png)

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
- **Restore or rollback** opens one page with *Restore backup* (when there's a
  backup) and the rollbacks to stock. It's on every start page once there's a
  backup or the model is known. See
  [Restore, rollback and clean-up](restore-and-rollback.md).
- **Tools** has System information, Serial number, Printer model and Clean up
  storage. It's on every start page. See [Tools](tools.md).

### Update available

With an older OpenCreator installed, it opens on **Update available**, which
updates in place with the setup shown. Your configs and files are kept.

- **Update** is the recommended one. OpenCreator files you changed are kept
  aside in `/usr/data/opencreator/no-backup` on the printer.
- **Back up first** copies everything to the USB drive before the update. It
  isn't needed, and takes much longer.
- **Change setup** asks where Klipper runs, the web interface and the
  touchscreen again.

[![Update available: 0.2.3 to Public Beta 0.3.0, with the setup that's kept](../../assets/images/installer/update.png){ .oc-shot loading=lazy }](../../assets/images/installer/update.png)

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

[![No internet connection: a list of Wi-Fi networks with their signal strength](../../assets/images/installer/offline.png){ .oc-shot loading=lazy }](../../assets/images/installer/offline.png)

### Unsupported FlashForge firmware

On a kernel package the installer doesn't know, it opens on
*Unsupported FlashForge firmware* and stops without changing anything; only
[Tools](tools.md) is offered. The packages it knows are listed in
[Supported kernel packages](safety.md#supported-kernel-packages).
