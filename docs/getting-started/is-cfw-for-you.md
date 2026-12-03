# Is OpenCreator CFW for you?

OpenCreator CFW replaces FlashForge's software on the Creator 5 and Creator 5 Pro with Kalico, Moonraker
and a web UI. It's in public beta, so it suits some people more than others.

## You'll like CFW if you

<div class="grid cards" markdown>

-   :material-timer-sand-complete: **Want faster toolchanges**

    ---

    Up to 2x faster: about 6 seconds on stock, as little as 3 seconds on CFW.

-   :material-web: **Want a full web UI**

    ---

    Fluidd or Mainsail with Moonraker, straight from the mainstream projects. You don't need the
    touchscreen at all.

-   :material-tune-variant: **Like to tune and tinker**

    ---

    Kalico with MPC, corrected PID, input shaper graphs on the printer, per-tool Z offsets, toggles for purge, flow
    calibration, bed soak and more. See [CFW Features](../cfw/cfwfeatures.md).

-   :material-printer-3d: **Use OrcaSlicer**

    ---

    Print over the Moonraker agent, with material and colour synced from every tool like an AMS.

-   :material-shield-off: **Want FlashForge's services gone**

    ---

    OpenCreator replaces FlashForge's firmware program with its own launcher, so FlashForge's
    printer software, cloud included, doesn't run at all. See [Boot and services](../reference/architecture/boot-and-services.md).

-   :material-raspberry-pi: **Want to run a Raspberry Pi as host**

    ---

    Move Klipper onto an SBC for more power and cameras. See [OpenCreator for SBC](../cfw/rpi-klipper/index.md).

-   :material-quality-high: **Want better prints and camera quality**

    ---

    With features like better [VFA compensation](../reference/vfa-compensation/index.md) you can get cleaner prints, and with camera tweaks, you can have the best looking camera.

-   :material-fan-off: **Want a quieter printer**

    ---

    We adaptively scale fan noise to what your temperature actually is, making it quiet when it's cold, and loud when its hot.

-   :material-alert-circle-check: **Want AI detection**

    ---

    With our special hand-crafted model in collaboration with [Printer Buddy](https://github.com/printer-buddy/printer-buddy), we give you [Printer Buddy Lite](https://github.com/FlashForge-C5-Modding-Group/printer-buddy-lite)
    The best available local AI vision model for your Creator 5, running as a plugin to addon, with zero performance overhead.

-   :material-shopping: **Want an ever growing plugin list**

    ---

    [With a small command or two, you can download addons instantly compatible and available for your printer.](../reference/plugins/index.md)

-   :material-lifebuoy: **Want a printer that's hard to brick**

    ---

    On stock, a broken startup script means opening the printer to recover it. CFW boots even then, and a
    recovery script on a USB stick fixes it from outside. See [Early boot and recovery stick](../reference/early-boot.md).

-   :material-experiment: **Want to try it out with no questions asked**

    ---

    Rolling back takes a couple of buttons in the installer. *Full rollback* puts back FlashForge's
    firmware program, boot logo and MCU firmware; *Restore backup* puts back the copies made before
    you installed. See [Uninstalling OpenCreator](installation-and-safety/going-back-to-stock.md).

-   :material-save: **Want a firmware that updates according to user suggestions**

    ---

    Have a problem or want to add something, let us know! We're here to improve your printer according to your needs.

-   :material-rocket-launch-outline: **Want what's coming next**

    ---

    More is on the way, including more accurate pressure advance tuned to your filament, and better
    stall and skipped step detection on X, Y and Z (an early, off-by-default
    [motion guard](../reference/printer-features/sensors-and-safety.md#motion-guard) is already in), to even better VFA testing and compensation.

</div>

## CFW may not be for you yet if you

- **Rely on the stock touchscreen.** GrumpyScreen replaces it fully, with a new UI. HelixScreen is also offered, with
  limited support: it can cause "Timer too close" print stops. You can also run without a touchscreen UI.
- **Use FlashForge's app, cloud or FlashStudio.** These stop working, because FlashForge's printer software no longer runs.
  Use Fluidd or Mainsail, and OrcaSlicer with the [OpenCreator slicer setup](slicer-config/index.md).
- **Care about your warranty.** Installing mods may void it. You can clean up any traces but they still may figure it out.
- **Want official support.** You can't ask FlashForge for software support if you're on custom firmware.
- **Have zero prior experience with 3D printing.** You're expected to have at least a basic understanding of Klipper. We can help, but we aren't perfect.
- **Your main language is anything other than English.** Currently, multi-lingual support is basic and not automatic. In development!
- **Can't give the printer internet during the install.** Entware, Kalico, Moonraker and the web UIs are downloaded
  while installing.
- **Have little free storage.** A new install needs 2 GB free on `/usr/data`. The installer's
  [Clean up storage](installer/restore-and-rollback.md#clean-up-storage) can free space, but deletes print files, videos and logs.

## What changes compared to stock

| | On OpenCreator CFW |
| --- | --- |
| Firmware on the printer | OpenCreator's launcher replaces FlashForge's `firmwareExe` and starts Kalico, Moonraker and nginx |
| MCU boards | OpenCreator's firmware, flashed by the installer and kept current by updates |
| Web interface | Fluidd or Mainsail |
| Touchscreen | GrumpyScreen, HelixScreen or none, instead of FlashForge's UI |
| Slicer | OrcaSlicer over Moonraker, see [Slicer Configuration](slicer-config/index.md) |
| Updates | The web UI's update manager, and new installer releases |
| Root login | A root login over SSH and SFTP, see [Root login](installer/root-login.md) |
| Add-ons | [Plugins](../reference/plugins/index.md) with `oc-plugin` |

FlashForge's current firmware stays on the printer. Only the launcher is swapped, and the
stock one is kept, which is why going back is quick. More on the differences is
in [The difference with OpenCreator](../cfw/different/index.md).

## Things to check first

- Your FlashForge firmware is between 1.7.8 and 2.0.0. See
  [Supported FlashForge firmware](installation-and-safety/index.md#supported-flashforge-firmware).
  A newer FlashForge release needs a newer installer; until then the installer
  stops without changing anything.
- You have a FAT32 USB drive for the installer and its backup.
- You're happy to leave the printer powered on for the install, which often
  takes 30 minutes or more.
- You can use SSH, or are willing to learn. Some steps, such as changing the
  root password or switching touchscreen UIs with `oc-switchscreen`, are done over SSH.

## Not sure?

[OpenCreator Legacy](../legacy/index.md) keeps the mostly stock FlashForge experience, with creature comforts
like better camera views. If CFW sounds right, head to [Getting started](index.md), and ask in the
[Discord](https://discord.gg/RsdkqDtfww) if you have questions.
