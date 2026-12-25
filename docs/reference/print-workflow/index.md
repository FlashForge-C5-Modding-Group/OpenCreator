---
description: "What OpenCreator does on the Creator 5 when a print starts, changes tools, pauses, is cancelled or ends."
---

# Print workflow

The `C5_PRINT_START` macro prepares only the tools the job uses. These pages
describe the current config (`printer.creator5.cfg`); not every printer and
filament combination has been tested.

The slicer or print dispatcher supplies `TOOL=0..3`, `HOTEND`, and `BED`.
`TOOLS=0,3`, for example, identifies all tools used by a multi-tool job;
`TOOL` must be in that list. `HOTEND0` through `HOTEND3` can override the
shared hotend temperature for individual tools. The macro checks the physical
filament-presence input for **each used tool**. A missing tool's filament
cancels the job; unused tools are not required to be loaded.

| Page | What it covers |
| --- | --- |
| [Print start](print-start.md) | Automatic start-line construction, temperature and tool discovery, preparation order, safety checks and all `C5_PRINT_START` parameters |
| [Stop, cancel and pause](stop-and-cancel.md) | Normal cleanup, cancellation during preparation or printing, pause behavior and workflow error messages |
| [Notower](notower.md) | Purging into the bucket after tool changes instead of printing a prime tower |

The optional flow calibration, purging, purge lines and bed mesh are controlled
by switches or per-job parameters. See
[How to toggle features](../../cfw/toggle-features/index.md) and
[Printer features](../printer-features/index.md). For the slicer-side start,
layer-change and end G-code, see
[Slicer configuration](../../getting-started/slicer-config/index.md).
