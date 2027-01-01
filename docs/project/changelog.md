---
description: "Where to find every OpenCreator release for the FlashForge Creator 5 and 5 Pro, and how its version numbers work."
---

# Release history

GitHub has every release, with all of its changes:

| Releases | What they are |
| --- | --- |
| [opencreator-fs](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases) | The printer's configs, startup scripts and updater, as `0.2.x`. This is what updating **opencreator** gets you |
| [OpenCreator](https://github.com/FlashForge-C5-Modding-Group/OpenCreator/releases) | The installer for the USB drive |
| [HappyScreen](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/releases) | The touchscreen, with a version number of its own |

For the big picture, see [what's new in Beta 3](../beta-3.md),
and before that [in Beta 2](../beta-2.md).

## Changes without a number

Printers follow the newest commit, so a change can reach yours before it has a release
number. A push to opencreator-fs only makes a release when its newest commit has `-newver` or
`--newver` as its own word. Until then, its changes wait for the next one. The automation is
explained in [Project layout](../reference/project-layout.md#releases) and
[Contributing](contributing.md#commit-message-markers).

To see what your printer runs, use
[Which version you have](status-and-roadmap.md#which-version-you-have).
