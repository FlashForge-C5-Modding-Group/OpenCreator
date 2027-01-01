---
full_title: "Cartographer eddy probe on the Creator 5"
description: "Scan the Creator 5's bed with a Cartographer V4 eddy current probe: fast, dense bed meshes with the official OpenCreator plugin."
---

# Cartographer bed scanning

With the [Cartographer plugin](https://github.com/FlashForge-C5-Modding-Group/opencreator-cartographer),
a Cartographer V4 can scan the bed for you. It's an eddy current scanner: it
moves over the plate without touching it and measures all the way, instead of
stopping to tap every point. Bed meshes get much faster and have more points, 20 x 20
instead of the stock 10 x 10.

It's an optional add-on. Without one, the printer's own probe makes the mesh.

## What you need

- A **Cartographer V4** with USB and the Standard connector, and its USB cable.
- The [printed mount](https://www.printables.com/model/1992352-cartographer-mount-for-creator-5),
  in a high-temperature filament such as ABS. Not PETG, which can soften.
- Klipper running on the printer itself. It isn't available for [SBC setups](../../cfw/rpi-klipper/index.md) yet.
- The printer's USB port, which the Cartographer stays plugged into.

## Set it up

1. **Mount it.** Follow the [mount guide](https://github.com/FlashForge-C5-Modding-Group/opencreator-cartographer/blob/main/MOUNT.md),
   which has photos of every step. Check the clearance as it describes before you calibrate tool offsets.
2. **Install the plugin** over SSH, or from the [plugin catalog](../plugins/using.md) on the screen or in the web UI:

    ```sh
    oc-plugin install cartographer
    ```

3. **Calibrate it.** With the build plate on, run this in the web UI's console:

    ```
    CARTOGRAPHER_SCAN_CALIBRATE
    ```

    It works by itself, even though it says it's manual: don't move Z or press Accept.
4. Run `SAVE_CONFIG` once it says the scan model has been saved.

The [install guide](https://github.com/FlashForge-C5-Modding-Group/opencreator-cartographer/blob/main/INSTALL.md)
also explains how to switch the Cartographer to its Lite firmware. It's recommended, because scans then use
less of the printer's processor.

## Use it

There's nothing else to change. `BED_MESH_CALIBRATE` and the mesh at print start use the Cartographer from now on,
adaptive meshes included. To use the printer's own probe for once, run `BED_MESH_CALIBRATE PROBE=probe`.

- **Homing doesn't change.** The printer's own probe still homes Z and measures the tool offsets.
- **The edges are still tapped.** The Cartographer can't read right at the edge of the bed, so the printer's own probe
  adds a few taps there. You can [turn that off](https://github.com/FlashForge-C5-Modding-Group/opencreator-cartographer#settings).
- **Calibrate it again** after moving either probe, or after updating the Cartographer's firmware.
- **Touch isn't supported:** the Cartographer sits too high for it on this mount.

Settings, problems, and how to update or remove it are in the
[plugin's README](https://github.com/FlashForge-C5-Modding-Group/opencreator-cartographer#readme). Update it with
`oc-plugin update cartographer`, not with the button in Fluidd or Mainsail.
