# Early boot and recovery stick

FlashForge updates overwrite `/usr/prog/app_startup.sh` and `firmwareExe`, the two files that normally start OpenCreator. So OpenCreator also boots from a file their updates don't overwrite: `/usr/prog/module/driver.sh`. Stock's rootfs runs it at every boot, long before `app_startup.sh`. The same file runs a recovery script from a USB stick, so a printer whose startup is broken can still be fixed without opening it up.

## Safer than stock

On a stock printer the only way to recover without opening it up is a FlashForge update on a USB stick. That check lives in `app_startup.sh`, the same script mods edit and FlashForge updates overwrite. If that script breaks (a bad edit, a mod, a write cut off by a power loss), the USB check goes with it, and the printer needs Ingenic USB boot, which means opening the electronics bay.

| What breaks | Stock | OpenCreator |
| --- | --- | --- |
| `app_startup.sh` (bad edit, mod, half-written) | no USB recovery, no Wi-Fi; open the printer | `driver.sh` still boots OpenCreator with Wi-Fi and SSH, and still runs `runRecovery.sh` from a stick |
| a FlashForge update replaces `app_startup.sh` and `firmwareExe` | n/a | `driver.sh` isn't touched; stock boots, as you asked for |
| OpenCreator's `firmwareExe` is deleted | n/a | `driver.sh` leaves it to `app_startup.sh`, which puts FlashForge's `firmwareExe` back (stock screen and Wi-Fi) |
| `driver.sh` itself is broken | n/a | stock's S11 just carries on; `app_startup.sh` boots OpenCreator the old way |

Other details that help:

- `driver.sh` is started by stock's rootfs, which is read-only while the printer runs, so mods can't change that. A FlashForge update can ship a new rootfs (squashfs); one that drops the `driver.sh` call is unlikely, but then OpenCreator boots the old way through `app_startup.sh`.
- `driver.sh` and `firmwareExe` are written to a temporary file first and renamed into place, so a power loss never leaves half a file.
- A boot lock makes sure OpenCreator starts once, whichever of `driver.sh` and `app_startup.sh` gets there first.
- Klipper and the rest start straight away, with or without Wi-Fi; only setting the clock from the network waits for it.

## Boot order

```mermaid
flowchart TD
    A["rcS (read-only rootfs)"] --> B["S09: mount /usr/prog"]
    B --> C["S11: /usr/prog/module/driver.sh"]
    C --> D["mount /usr/data"]
    D --> E{"USB stick with runRecovery.sh?"}
    E -- yes --> F["run it, log to the stick"]
    E -- no --> K
    F --> K["writable root folders (OpenCreator kernel only)"]
    K --> G["start OpenCreator in the background"]
    C --> H["S21..S50: /usr/data, network, SSH"]
    H --> I["S99: app_startup.sh"]
    I --> J["firmwareExe: already started, stays alive"]
```

`driver.sh` starts OpenCreator once `app_startup.sh` has set up `/etc` (or after 60 s if it never does). It loads the Wi-Fi, touch and coprocessor modules first, the same ones `app_startup.sh` loads. When `app_startup.sh` later starts `firmwareExe`, that copy sees OpenCreator is already running and only stays alive. If `app_startup.sh` is broken, or a FlashForge update replaced it, OpenCreator still boots.

`driver.sh` leaves the boot to `app_startup.sh` when:

| Condition | Why |
| --- | --- |
| `firmwareExe` is FlashForge's original program | stock was flashed or you rolled back |
| a FlashForge update (`Creator5*.tgz` or `runFirmwareExe.sh`) is on a USB stick | stock flashes it first |
| a control-board update is pending | stock updates the boards first |
| `firmwareExe` is an older OpenCreator one without the boot lock | it would start OpenCreator twice |

`firmwareExe` starts Wi-Fi and then Klipper and the rest straight away; it doesn't wait for a network. The clock is restored from the last saved time at once and set from the network whenever that answers, and Wi-Fi keeps being retried in the background.

## Writable root folders and swap (OpenCreator kernel)

The printer's root file system is read-only. With OpenCreator's own kernel (not FlashForge's), `/bin`, `/sbin`, `/lib`, `/usr/bin`, `/usr/sbin` and `/usr/lib` get a writable layer: changes are kept in `/usr/data/overlay`, and deleting that folder puts stock back. A `runRecovery.sh` can turn the layers off with `touch /usr/data/overlay/disable`. The same kernel also gets compressed swap in RAM (zram, half the RAM) at every boot.

## Recovery stick

Put a `runRecovery.sh` in the root of a USB stick (FAT32, exFAT or ext4), plug it in and power the printer on. `driver.sh` runs it as root at every boot while the stick is in:

- before network, SSH and `app_startup.sh`, and even if `/usr/data` won't mount;
- from the stick's folder, with `$RECOVERY_DIR` set to it, so it can use files next to it;
- its output is added to `runRecovery.log` on the stick.

OpenCreator then boots as usual. Take the stick out when you're done, or make the script safe to run twice.

A script that saves the boot logs to the stick:

```sh
#!/bin/sh
OUT="$RECOVERY_DIR/recovery-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$OUT"
dmesg > "$OUT/dmesg.txt"
cp /tmp/*.log "$OUT/" 2>/dev/null
cp /usr/prog/app_startup.sh* "$OUT/" 2>/dev/null
tail -n 2000 /usr/data/opencreator/klipper/logs/printer.log > "$OUT/printer.log" 2>/dev/null
sync
```

!!! warning
    The script runs as root with nothing in its way. Only use scripts you trust, and keep in mind that anyone with physical access can do the same.

FlashForge `.tgz` updates on a stick still install through stock's `app_startup.sh` as before.

## Files

| File on the printer | What | Installed by |
| --- | --- | --- |
| `/usr/prog/module/driver.sh` | the early boot hook stock runs at S11 | the installer, then the updater from `opencreator-fs` `firmware/driver.sh`; removed again by a rollback to stock |
| `/usr/prog/PROGRAM/software/firmwareExe` | OpenCreator's launcher (Wi-Fi, then the startup scripts) | the installer and the updater |
| `/usr/data/opencreator/firmware/` | the copies of both they install from | the installer and the updater |

| Log | What |
| --- | --- |
| `/tmp/early.log` | `driver.sh`: USB stick, and whether it started OpenCreator |
| `/tmp/opencreator.log` | `firmwareExe` and the startup scripts |
| `runRecovery.log` (on the stick) | the recovery script's output |

Technical details: [CREATOR5_EARLY_BOOT.md](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/blob/main/config-docs/CREATOR5_EARLY_BOOT.md) in opencreator-fs.
