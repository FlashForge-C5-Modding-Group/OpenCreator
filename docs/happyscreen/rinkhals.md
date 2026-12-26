---
full_title: "HappyScreen on an Anycubic Kobra with Rinkhals"
description: "Installing HappyScreen as a Rinkhals app on the Kobra S1, Kobra 3 and Kobra 2 Pro, and going back to Anycubic's screen."
---

# Anycubic Kobra (Rinkhals)

[Rinkhals](https://github.com/rinkhals-community/Rinkhals) is custom firmware for Anycubic's
Kobra printers. HappyScreen is an app for it that replaces Anycubic's screen.

!!! warning "Not tried on a real Kobra yet"
    It has only been run in an emulator, with the screen sizes and touch values Rinkhals itself uses. If you
    try it, tell us how it went on [Discord](https://discord.gg/RsdkqDtfww). You can always
    [go back](#go-back-to-anycubics-screen) from the Rinkhals web page.

## What you need

- Rinkhals, with **Klipper (vanilla)** or a **tunneled Klipper** app installed and enabled.
  HappyScreen doesn't run on Anycubic's own GoKlipper: while that runs the printer,
  Anycubic's screen stays.
- No other app that uses the screen, such as HelixScreen or KlipperScreen Viewer. Disable those first.

## Install

1. Download the file for your printer from the
   [latest release](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/releases/latest):

    | Printer | File |
    | --- | --- |
    | Kobra S1, S1 Max | `app-happyscreen-ks1.swu` |
    | Kobra 3, 3 V2, 2 Pro | `app-happyscreen-k2p-k3.swu` |
    | Kobra 3 Max | `app-happyscreen-k3m.swu` |

2. Rename it to `update.swu` and put it in a folder called `aGVscF9zb3Nf` on a FAT32 USB stick.
   On a Kobra 2 Pro the folder is called `update`.
3. Plug the stick into the printer. On a Kobra 2 Pro, also open **Settings**, **More settings**,
   **About Machine** and tap the arrow next to the firmware version. A long beep means it is installed.
   Three short beeps mean it isn't: the reason is in `rinkhals-app-install.log` on the stick.
4. Enable **HappyScreen** in the Rinkhals web page, `http://<printer-ip>:8090`, or on the printer
   under **Settings**, **Rinkhals**, **Apps**.

HappyScreen takes over about 10 seconds later and asks for the language and the printer. Leave the
address at `127.0.0.1` for Klipper (vanilla). For a tunneled Klipper, enter the address of the machine
it runs on, and add the printer to that Moonraker's
[`trusted_clients`](your-firmware.md#what-it-needs).

To update, install the new file the same way, then stop and start the app. Your settings stay.

## Go back to Anycubic's screen

- **For now:** run the `STOCK_SCREEN` macro. Start the app again to return, or restart the
  printer. The macro appears once Klipper has restarted after the first start of the app, and only with
  Klipper (vanilla).
- **For good:** disable the app in the Rinkhals web page.

Anycubic's screen also comes back by itself when GoKlipper takes over the printer, or when
HappyScreen exits three times in a row.

## Good to know

- Anycubic's Wi-Fi setup, its firmware updates and the Rinkhals menu are part of Anycubic's screen.
  Go back to it for those, or use the Rinkhals web page.
- There is no page for the ACE Pro yet. HappyScreen knows AFC and Happy Hare, and Klipper (vanilla) uses
  a driver of its own. Its macros work from the macro page and the console.
- The settings are in `/useremain/home/rinkhals/happyscreen/`, and the log is
  `/tmp/rinkhals/app-happyscreen.log`.
- If touches land beside your finger, run
  `echo '{}' > /useremain/home/rinkhals/happyscreen/calibration.json` over SSH, then stop and
  start the app. It then asks you to touch three points.
