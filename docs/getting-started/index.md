---
full_title: "Install custom firmware on the Creator 5 and 5 Pro"
description: "How to install custom firmware on a FlashForge Creator 5 or 5 Pro: what you need, the download and the steps."
---

# Getting started

[OpenCreator CFW](../cfw/index.md) replaces FlashForge's software with Klipper, a web UI and a
new touchscreen. It installs from a USB drive, on the printer's own screen, and you can
[go back to stock](installation-and-safety/going-back-to-stock.md).

[Download the latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest){ .md-button .md-button--primary }

Then follow the [steps to install it](installation-and-safety/index.md#steps-to-install-opencreator).

It's in public beta: see [what's new in Beta 3](../beta-3.md). Not sure if it's for you? Read
[Is OpenCreator CFW for you?](is-cfw-for-you.md) or the [Frequently asked questions](faq.md).

Join our [Discord](https://discord.gg/RsdkqDtfww) for support and to report problems with the beta.

## Choose a path

| | On the printer | Tunneled to an SBC |
| --- | --- | --- |
| Runs the printer | Kalico on the printer's own SoC | Kalico on your SBC; the printer only forwards its boards |
| Web UI | Fluidd or Mainsail | Fluidd on the SBC (the SBC installer sets it up) |
| Touchscreen | HappyScreen, GrumpyScreen, HelixScreen or none | HappyScreen, GrumpyScreen, HelixScreen or none, pointed at the SBC |
| Install | [OpenCreator Installer](installer/index.md) | Installer, then the SBC installer from [OpenCreator for SBC](../cfw/rpi-klipper/index.md) |
| Extra hardware | None | An SBC with USB gadget mode, such as a Pi Zero 2 W or a Pi 4/5 on its USB-C port |

If you're not sure, choose *On printer SoC* in the installer. You can switch later with
the installer's *Update Configs*, without reinstalling.

If you'd rather keep FlashForge's software, [OpenCreator Legacy](../legacy/index.md) has a few
mods for it, but it no longer gets meaningful updates.

## Before installing on a printer

- [x] Read [Status and roadmap](../project/status-and-roadmap.md)
- [x] Read [Installation and safety](installation-and-safety/index.md)
- [x] Know how to [revert to stock firmware](installation-and-safety/going-back-to-stock.md)
- [x] Have a USB drive that meets the [requirements](installation-and-safety/index.md#requirements-for-usb)
- [x] Check that your FlashForge firmware is [supported](installation-and-safety/index.md#supported-flashforge-firmware) (1.7.8 to 2.0.2)
- [x] Have 2 GB free on the printer's `/usr/data` for a new install, and internet on the printer
- [x] Join the [Discord](https://discord.gg/RsdkqDtfww) for support

## Installing CFW in short

1. Extract the [latest release](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases/latest)
   to the root of a FAT32 USB drive.
2. Plug it in and reboot the printer. The installer starts on the touchscreen.
3. Choose where Klipper runs, the web UI and the touchscreen, then
   *Back up and install*. It takes 30 minutes or more and you can walk away,
   but leave the printer on and the drive plugged in. On a printer with 64 GB of
   storage, it might ask at the end whether to use all of it.
4. Unplug the drive, then turn the printer off and on with its power switch.

The full steps, with every page of the installer, are in
[Steps to install OpenCreator](installation-and-safety/index.md#steps-to-install-opencreator)
and on the [OpenCreator Installer](installer/index.md) page.

## After the first boot

1. Open the printer's IP address in your browser. You get Fluidd or Mainsail,
   whichever you chose. You can also give it
   [a name](../reference/printer-features/local-name.md), so you don't need the address.
2. Work through the [first-time setup](../reference/printer-features/first-time-setup.md) dialog.
3. Change the default password of the [root login](installer/root-login.md)
   with `passwd opencreator` over SSH.
4. Set up your slicer with [Slicer Configuration](slicer-config/index.md).
5. Learn which features you can switch on and off in
   [How to toggle features](../cfw/toggle-features/index.md), and how to keep your own
   settings across updates in [Making the configs yours](../cfw/configs-guide/index.md).

Right after a Klipper restart, moves can be refused with
`Missing dock confirmation for ...; motion blocked` for a while. See
[The printer won't move after a restart](installation-and-safety/troubleshooting.md#the-printer-wont-move-after-a-restart).
For other symptoms, start with the [Troubleshooting hub](troubleshooting.md).

## Keeping it up to date

Smaller updates come through the web UI's software update section; bigger
ones through a new installer release. See
[Updating OpenCreator](installation-and-safety/updating.md).
To add features, see [Plugins](../reference/plugins/index.md).

## Getting help

Ask on the [Discord](https://discord.gg/RsdkqDtfww). For a problem on the
printer, attach a support zip: see
[Asking for help](installation-and-safety/troubleshooting.md#asking-for-help). For an
installer problem, attach `opencreator-installer.log` from the USB drive.

## Contributing

If you are contributing to CFW, start with [Project layout](../reference/project-layout.md),
[Architecture](../reference/architecture/index.md) and [Contributing](../project/contributing.md). The
printer configuration lives in `opencreator-fs/fs/usr/data/config`, while the
Creator 5 Klipper modules and MCU code live in `kalico`. The detailed
toolchanger development notes are in `CREATOR5_TOOLCHANGER.md` in
opencreator-fs's `config-docs/` folder, next to notes on the screens, the
updater, early boot and the other Creator 5 features.
