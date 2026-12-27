---
full_title: "Print from a USB drive on the Creator 5"
description: "Plug a USB drive into a Creator 5 with OpenCreator and print from it: supported formats, where the files show up, and when you can pull it out."
---

# USB drive

Plug a USB drive into the printer and its files show up by themselves, a few seconds
later:

- **HappyScreen:** a **USB** tab on the Print page
- **Fluidd and Mainsail:** a folder called `usb` with your G-code files

Start a print from there like any other. The printer copies the file to its own storage
first, so **you can pull the drive out once the print has started**.

## Which drives work

| Format | |
| --- | --- |
| FAT32, exFAT | Yes |
| NTFS | Yes, but the printer can't save anything on it |
| ext2, ext3, ext4 | Yes |

Export the file as plain `.gcode`. A `.gcode.3mf` on the drive can't be printed; upload it
through Fluidd or Mainsail instead.

With more than one drive plugged in, only the first is shown.

## Good to know

- **Copies** are in the `from_usb` folder. It only holds your current print and the one
  before it, so your drive doesn't fill up the printer. To keep a file for good, copy it
  to another folder.
- **Pictures** of the newest 30 files are made when you plug the drive in. They're saved
  on the drive in a hidden folder, `.thumbs`.
- **Uploading to the drive** works too, in the `usb` folder. Wait until the upload is done
  before you pull the drive out.
- **A folder of your own called `usb`** keeps the drive from being shown. Rename it, then
  plug the drive in again.
- **Installer drive:** don't leave the OpenCreator Installer's drive in when you restart the
  printer, or the installer starts.

## Turn it off

Add this to `moonraker.conf`, or change the section if it's already there, then restart
Moonraker:

```ini
[opencreator_usb]
enabled: False
```

With [OpenCreator for SBC](../../cfw/rpi-klipper/index.md), Klipper's files are on the SBC, so a
drive in the printer isn't shown.
