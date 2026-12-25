---
full_title: "Creator 5 plugins"
description: "Plugins add Klipper modules, macros and Moonraker components to OpenCreator without changing its own files."
---

# Plugins

OpenCreator CFW can install plugins: add-ons that bring their own Klipper modules, macros and Moonraker
components without changing OpenCreator's own files. A plugin is a git repository with an
`opencreator-plugin.json` manifest. The [example plugin](https://github.com/FlashForge-C5-Modding-Group/OpenCreator-Plugin-Example)
shows each part and is the place to start when making one.

| Page | What it covers |
| --- | --- |
| [Using plugins](using.md) | Installing, updating, enabling, disabling and removing plugins; service control, logs and troubleshooting |
| [Plugin catalog](catalog.md) | Official and unofficial catalog entries, the update manager, and the installed-plugin and marketplace dialogs |
| [Writing a plugin](writing.md) | Manifest files, Klipper and Moonraker integration, startup programs, install scripts, compatibility, and tunnel/SBC behavior |

!!! warning "Plugins run with full access"
    A plugin's Klipper and Moonraker code runs inside Klipper and Moonraker, with the same access to the
    printer as they have. Only install plugins you trust. An attacker could gain access to your network
    via a malicious plugin.

Plugins are managed over SSH with `oc-plugin`; installed plugins can also be
inspected from the `OC_PLUGINS` macro or GrumpyScreen. Start with
[Using plugins](using.md) for the commands.
