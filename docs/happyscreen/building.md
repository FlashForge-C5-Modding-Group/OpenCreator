---
full_title: "Build, test and translate HappyScreen"
description: "Compiling HappyScreen, running it on a PC against a fake printer, and adding a language."
---

# Building and translating

The source is on [GitHub](https://github.com/FlashForge-C5-Modding-Group/HappyScreen). It is written in C++ with [LVGL](https://lvgl.io) 9.6.

```sh
git clone --recursive https://github.com/FlashForge-C5-Modding-Group/HappyScreen
cd HappyScreen
```

## Try it on your PC

You don't need a printer. A fake one heats, homes and prints real files, and has an AFC or Happy Hare
changer. You need Linux (WSL works), SDL2 and Python 3.

```sh
make -j GUPPY_SDL=true BUILD_DIR=build/sdl
./sim.sh
```

A window opens with the screen in it. Some things to try:

```sh
SIM_BACKEND=hh SIM_LANES=8 ./sim.sh    # Happy Hare with eight gates
SIM_BACKEND=none ./sim.sh              # no filament changer
SDL_RES=480x272 ./sim.sh               # another screen size
SDL_RES=480x800 ./sim.sh               # a screen that hangs upright
```

Everything happens in `/tmp/happy-sim-7125`, so deleting files or a factory reset never touch your PC. The
[simulator's page](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/docs/simulator.md) has all the options.

<div class="oc-shots" markdown>

[![480x272](../assets/images/happyscreen/small.png){  loading=lazy }](../assets/images/happyscreen/small.png)
[![480x800, upright](../assets/images/happyscreen/upright.png){  loading=lazy }](../assets/images/happyscreen/upright.png)

</div>

## Build it for your board

You need a GCC toolchain with C++17. For a static ARM build with
[Bootlin's toolchains](https://toolchains.bootlin.com):

```sh
make -j BUILD_DIR=build/arm64 GUPPY_CALIBRATE=true DEPS_KEY=arm64 \
     CROSS_COMPILE=/path/to/bin/aarch64-buildroot-linux-musl-
./release.sh happyscreen-arm64 build/arm64
```

| Option | What it does |
| --- | --- |
| `CROSS_COMPILE` | The toolchain's prefix |
| `BUILD_DIR` | Where the build goes. Use one for each processor |
| `GUPPY_CALIBRATE=true` | Asks for a touch calibration at the first start, for screens that need one |
| `GUPPY_SDL=true` | A window on a PC instead of a framebuffer |
| `INGENIC_SDK` | Ingenic's SDK, for the Creator 5 |

There is no option for the screen's size: one build fits them all.

## Run the tests

```sh
make test
python3 tools/check_languages.py
```

## Add or improve a language

Each language is one file in [`languages/`](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/tree/main/languages), with the English on the left:

```json
{
  "_language": "Français",
  "Back": "Retour",
  "Loading {}...": "Chargement de {}..."
}
```

1. Copy `it.json` to your language's code, or open the one you want to improve.
2. Translate the right side. Keep every `{}`, in the same order.
3. Run `python3 tools/check_languages.py`.
4. Open a pull request, or send us the file on [Discord](https://discord.gg/RsdkqDtfww).

Translations are part of the program, so everyone gets yours with the next HappyScreen
update, without updating OpenCreator.

Latin and Cyrillic letters are built in. Another alphabet needs a font first, see
[languages.md](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/docs/languages.md).

## More for developers

- [Theming](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/docs/theming.md): colours, sizes and how a page is built.
- [Filament changers](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/docs/mmu-backends.md): how to add one besides AFC and Happy Hare.
