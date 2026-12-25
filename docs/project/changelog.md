---
description: "Every OpenCreator release for the FlashForge Creator 5 and 5 Pro, with the changes in each."
---

# Release history

OpenCreator's `opencreator-fs` repository creates numbered `0.1.x` releases
from pushes to `main`. A push whose newest commit has `-nover` or `--nover` as
its own word does not create a release; those changes are included in the next
release's notes. The release automation and commit markers are explained in
[Project layout](../reference/project-layout.md#releases) and
[Contributing](contributing.md#commit-message-markers).

The table below records the release tags and their tagged commit subjects.
Dates are the GitHub release publication dates. The linked release notes are
the authoritative list of every commit included in each version.

| Release | Published | Tagged change |
| --- | --- | --- |
| [0.1.7](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.7) | 2026-12-03 | Start only the touchscreen selected in `install.json`, so an update cannot re-enable the other screen |
| [0.1.6](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.6) | 2026-12-02 | Put `VFA_MOTORS` and `VFA_MOTORS_GRAPH` in Fluidd's Calibrations category |
| [0.1.5](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.5) | 2026-12-02 | Hide the removed VFA macros in Fluidd |
| [0.1.4](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.4) | 2026-12-02 | Heat tools two at a time during resume |
| [0.1.3](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.3) | 2026-12-02 | Restore VFA + Graphs and add newly shipped macros to their Fluidd category |
| [0.1.2](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.2) | 2026-12-01 | Increase the mainboard serial baud rate |
| [0.1.1](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.1) | 2026-12-01 | Update mainboard firmware for 460800-baud serial (Kalico `d949eb53f`) |
| [0.1.0](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/releases/tag/0.1.0) | 2026-12-01 | First public-beta numbered release, with first-time setup |

These are opencreator-fs releases, not version numbers for Kalico, the
installer, or every other OpenCreator repository. To identify the components
on a printer, use [Which version you have](status-and-roadmap.md#which-version-you-have).
