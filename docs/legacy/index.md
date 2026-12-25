---
full_title: "OpenCreator Legacy: mods for stock Creator 5 firmware"
description: "OpenCreator Legacy adds mods and root access to the FlashForge Creator 5 while keeping its mostly stock software."
---

# OpenCreator Legacy

OpenCreator Legacy improves the Creator 5 while retaining its mostly stock
FlashForge software and control behavior. It is the path for adding selected
modifications without replacing the printer's entire control stack.

## Extend the stock experience

Legacy starts with the printer's existing FlashForge software. The
[Creator-5-Mods](https://github.com/FlashForge-C5-Modding-Group/Creator-5-Mods)
repository contains the guides and research, including root access, Loop
Script, and Mainsail. The companion
[Creator-5-Scripts](https://github.com/FlashForge-C5-Modding-Group/Creator-5-Scripts)
repository contains scripts intended to run on a rooted printer.

!!! warning "Legacy deprecation of support"
    Legacy no longer gets meaningful updates and will not get Discord support anymore, as CFW has been
    deemed stable enough to work on all printers. The legacy method still works and will gain version
    updates to continue to support newer versions of the FlashForge OS kernel package. 

| Legacy area | Approach |
| --- | --- |
| Base software | Keep the printer's mostly stock FlashForge software and control behavior. (Preserving firmwareExe) |
| Setup | Follow individual guides and install only the modifications you want. |
| Root access and scripts | Use the documented root and Loop Script paths for printer-side tweaks. |
| Toolchanging | Continue using the factory workflow, with any compatible modifications from the guides. |
| Web access | Add tools such as Mainsail alongside the stock software. |
| Updates and recovery | Check each modification's prerequisite instructions before applying it. |

## Moving from Legacy to CFW

You can run the [OpenCreator Installer](../getting-started/installer/index.md) on a printer that has Legacy mods. Legacy's
guide adds a line to `/usr/prog/app_startup.sh` that starts its LoopScript
(`/usr/prog/scripts/loop/loop.sh &`), and possibly its webcam start
(`sh /usr/prog/mjpg-streamer/start_webcam.sh` followed by `sleep 2`). The installer's last step
turns those lines off:

- Each line is replaced with a no-op (`: # OpenCreator: Legacy LoopScript disabled ...`), so `if`
  blocks around it stay valid.
- `app_startup.sh` also holds stock's USB update check, so the edited copy is only used if it has
  the same number of lines, passes a shell syntax check, and still has the USB update check and the
  `firmwareExe` start.
- The original is kept as `/usr/prog/app_startup.sh.opencreator-legacy` and in the installer's
  backup. `/usr/prog/scripts/` itself is left in place.

The CFW's own startup system is also called LoopScript, after the Legacy one it grew out of; see
[Boot and services](../reference/architecture/boot-and-services.md).

For the newer and supported separate replacement stack, see
[OpenCreator CFW](../cfw/index.md).
