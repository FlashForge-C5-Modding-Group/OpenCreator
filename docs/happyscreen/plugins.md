---
full_title: "HappyPlugins: add tiles, pages and games to HappyScreen"
description: "Write a touchscreen plugin once, in Lua and Python, and run it on every printer and board with HappyScreen: tiles, pages, graphs, games and apps that draw."
---

# HappyPlugins

A HappyPlugin adds its own tiles, pages, games and apps to HappyScreen. **You write it once, in Lua and Python, and it
runs on every printer and board that HappyScreen plugins run on.** There's nothing to compile, and no SDK.

Need more speed? [Native apps](#native) in C, C++ or any other compiled language run **inside** of HappyScreen too:
they draw on its pages and get your touches there, fast enough for games and smooth animations.

<div class="oc-shots" markdown>
![A plugin's page with a graph, a bar and buttons](../assets/images/happyscreen/plugin-chamber.png){ loading=lazy }
![A small game made as a plugin](../assets/images/happyscreen/plugin-bricks.png){ loading=lazy }
![A Benchy in front of a sunset, painted in the Python example app](../assets/images/happyscreen/plugin-paint.png){ loading=lazy }
</div>

- **Every plugin is a program of its own.** One that crashes, hangs or takes too much is stopped, and the
  screen and the print go on. It's started again, and stays off after three failures in 10 minutes.
- **Without plugins nothing extra runs.**

## Write once, run everywhere

A plugin is a folder with text files, and it's the same folder everywhere: a Creator 5 with a MIPS processor, a
Raspberry Pi with an ARM one, or your PC while you write it.

| Where HappyScreen runs | Lua | Python | Native, built for |
| --- | --- | --- | --- |
| FlashForge Creator 5 and 5 Pro | Yes | Yes | `mips` |
| Creality K1, with [your own build](building.md) | Yes | Yes | `mips` |
| [Raspberry Pi and other ARM boards](your-firmware.md) | Yes | Yes | `arm64` or `arm32` |
| [Anycubic Kobra with Rinkhals](rinkhals.md) | Yes | Yes | `arm32` |
| [The simulator on a PC](building.md#try-it-on-your-pc) | Yes | Yes | `x64` |
| The Android app | No | No | No |

- **Lua is built in.** It's there on every device in the table, always the same version.
- **Python is most likely there already,** because Klipper itself needs it. HappyScreen finds it, and brings the
  `happyapp` module along. A board that only runs the screen may need `python3` installed.
- **The screen's size takes care of itself.** Tiles and pages are HappyScreen's own, so they fit a small 480x272
  screen, an 800x480 one and one that hangs upright. An app is told how large its picture is.
- **So does the printer.** You ask for Klipper's objects by name, on any Klipper printer. A plugin for a chamber
  heater only makes sense where there is one, of course.
- **Native code is for when Python is too slow.** Only that has to be built for each processor, and
  [one plugin can carry all of them](#native).

!!! note "Tried on two of them so far"
    Plugins have run on a Creator 5 Pro and in the simulator on a PC. If you try one somewhere else, tell us how it
    went on [Discord](https://discord.gg/RsdkqDtfww).

!!! warning "Only install plugins you trust"
    The limits protect against mistakes, not against bad intentions. A plugin that you allow to send G-code can heat
    and move the printer, also during a print. Python and native apps aren't scanned, and can do anything on it.

## Use a plugin

You need HappyScreen 0.8.0 or newer.

On OpenCreator, go to **Settings**, **HappyPlugins** and tap **Browse**. It shows the official plugins, and the
unofficial ones on a screen of their own. Tap one, then **Install**. **Installed** updates and removes them.
HappyScreen before 0.9.4 has this as **Plugin Marketplace** in its macros, and
[Fluidd, Mainsail and SSH](../reference/plugins/using.md) work too. The screen finds a new plugin within a few
seconds, without a restart.

Without OpenCreator, put the plugin's folder into `plugins/`, next to the `happyscreen` program:

```text
happyscreen
plugins/
  hello/
    plugin.json
    main.lua
```

- **To turn it on,** go to **Settings**, **HappyPlugins**, and flip its switch. A plugin in the folder never runs by
  itself. First you see [what it can do](#what-a-plugin-may-do).
- **Its tile** is on the control page by itself (HappyScreen 0.10.2): swipe there.
- **To put its tile on a home page too,** edit the page and add it like any other widget.
- **To open, turn off or check a plugin,** go to **Settings**, **HappyPlugins**. It shows what each one uses and
  why one was stopped. Without OpenCreator the section is there once a plugin is.

![The list of plugins in Settings, with a switch for each](../assets/images/happyscreen/plugins.png){ .oc-shot loading=lazy }

### What a plugin may do

Before a plugin is turned on, HappyScreen looks through its Lua code and tells you what it uses:

| It uses | What that can do |
| --- | --- |
| Only its own tiles and pages | Nothing risky |
| G-code | Heat and move the printer. The commands in its code are listed |
| Moonraker | Start prints, delete files, switch the printer off. The methods in its code are listed |
| A Python or native app | Anything. HappyScreen doesn't scan these, and tells you so |

![The question before Paint is turned on: it runs a Python program that was not scanned](../assets/images/happyscreen/plugin-question.png){ .oc-shot loading=lazy }

- **It can't do more than you allowed.** If Lua code tries something you weren't asked about, it's stopped before it
  happens, and the plugin asks. So does an update that uses more than before.
- **Turning it off forgets your answer,** and so does removing the plugin.
- **The list shows kinds, not limits.** A plugin that may send G-code can send any command, not only the listed ones.

HappyScreen 0.8.0 doesn't ask yet, and runs every plugin in the folder.

### DOOM

<div class="oc-shots" markdown>

![DOOM's launcher with Continue and New game](../assets/images/happyscreen/plugin-doom.png){ loading=lazy }

![DOOM on the whole screen with its touch controls](../assets/images/happyscreen/plugin-doom-game.png){ loading=lazy }

</div>

Our own example of what a plugin can be. It needs HappyScreen 0.9.0 or newer. It's among the official
plugins under **Browse**, or over SSH:

```sh
oc-plugin install doom
```

It comes with the free game [Freedoom](https://freedoom.github.io/), downloads 25 MB for it, and plays on the
Creator 5's buzzer. **Continue** goes on where you left. A `.wad` of your own, such as `doom1.wad`, goes into the
plugin's folder. It doesn't run during a print, and closes when one starts.

## Write one

A plugin is a folder with two files. `plugin.json` says what it is:

```json
{
  "name": "Hello",
  "version": "1.0.0",
  "api": 1,
  "description": "The bed on a tile, and a page behind it"
}
```

`main.lua` says what's on the screen and what happens:

```lua
local page = ui.page {title = "Hello"}

-- Bound to the printer: the screen keeps these up to date by itself.
page:graph {
  span = 300,
  series = {{"heater_bed", "temperature", "%.1f°", name = "Bed", colour = "heat"}},
}

local count = storage.get("count", 0)
local label = page:text {text = "Tapped " .. count .. " times"}
page:button {
  text = "Tap me",
  on_tap = function()
    count = count + 1
    storage.set("count", count)
    label:set("text", "Tapped " .. count .. " times")
  end,
}

ui.tile {
  id = "bed", title = "Bed", icon = "bed", page = page,
  bind = {value = {"heater_bed", "temperature", "%.0f°"}},
}
```

Save a file and the plugin starts again with it, so you can write it on a running screen. What `print()` writes,
and every error with its line, goes to HappyScreen's log. Errors are also under the bell.

There are bigger ones in
[examples/plugins](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/tree/main/examples/plugins). You can
[try plugins on your PC](building.md#try-it-on-your-pc): start the simulator with
`HAPPY_PLUGINS_DIR=$PWD/examples/plugins ./sim.sh`.

### plugin.json

| Key | What it is |
| --- | --- |
| `name`, `version`, `description` | Shown in the settings |
| `api` | `2`, or `1` when it uses nothing marked (2) here. A HappyScreen that's too old for a plugin says so instead of starting it |
| `main` | The Lua file, `main.lua` without it |

The folder's name is the plugin's id: lowercase letters, digits, `-` and `_`.

### Let the screen do the work

Lua runs when something happens: a tap, a value, a timer. Drawing, moving, graphs and number formatting are
HappyScreen's own code. So use the first of these that fits:

1. **`bind`**, for showing a value of the printer. Your code doesn't run at all.
2. **`printer.watch`**, for doing something when a value changes.
3. **A stage with speeds and `animate`**, for things that move.
4. **`on_frame`**, only if nothing else works. It's off during a print.

Heavy work belongs in [an app](#python-and-native-apps), or in a Klipper or Moonraker part which the plugin calls
with `printer.call`.

| Limit | |
| --- | --- |
| One event | 100 ms of processor time, 1 s for the first run of `main.lua` |
| On average | 15 % of one core, 5 % during a print. Above that the plugin has to wait |
| Memory | 8 MB |
| Things on its tiles and pages | 400, and a stage's own on top |

## Tiles and pages

`ui.tile {...}` and `ui.page {...}` make them. Everything else goes on a page: `page:text {...}`,
`page:button {...}`. Each returns a thing with these functions:

| Function | What it does |
| --- | --- |
| `thing:set("text", "Hi")` or `thing:set {text = "Hi", colour = "dim"}` | Changes it |
| `thing:show()`, `thing:hide()`, `thing:remove()` | |
| `page:open()`, `page:close()` | |

| Thing | Properties | Events |
| --- | --- | --- |
| `ui.tile` | `id`, `title`, `icon`, `colour`, `page` it opens, `value`, `progress` (0 to 1), `lines` (`{{"Name", "5%"}, ...}`), `cols` and `rows` (1 or 2) | `on_tap` |
| `ui.page` | `title`, `full`: [the whole screen](#the-whole-screen) (2) | `on_open`, `on_close` |
| `text` | `text`, `size`, `align`, `colour` | |
| `button` | `text`, `colour`, `disabled` | `on_tap` |
| `switch` | `text`, `detail`, `value` | `on_change(self, on)` |
| `slider` | `text`, `min`, `max`, `value`, `format`, `colour` | `on_change(self, value)`, when it's let go |
| `bar` | `text`, `min`, `max`, `value`, `format`, `colour` | |
| `graph` | `series`, `span` in seconds, `height`, `min` and `max`, `push` | |
| `list` | `items` | `on_tap(self, row)` |
| `image` | `file` (a PNG in the plugin's folder), `height` | |
| `row` | Puts what's on it side by side: `row:button {...}` | |
| `column` | Puts it one below the other, for a column in a row (2) | |
| `stage` | See [Games and animations](#games-and-animations) | |
| `app` | See [Python and native apps](#python-and-native-apps) | |

- **Colours** are `"#22a699"` or a name from the user's theme: `accent`, `second`, `heat`, `text`, `dim`, `danger`,
  `warning`, `success`, `info`, `card`, `surface`, `page`.
- **Icons:** `plugin`, `bed`, `nozzle`, `heater`, `cooldown`, `fan`, `light`, `home`, `move`, `spool`, `print`, `pause`,
  `resume`, `cancel`, `layers`, `clock`, `hourglass`, `speed`, `flow`, `tune`, `console`, `switches`, `screen`, `info`,
  `refresh`, `egg`, `infinity`, `load`, `unload`, `power`, `sd`.
- `ui.width`, `ui.height` and `ui.tall` describe the screen. Pages scroll and fit any size by themselves.
- `ui.on_screen(fn)` calls `fn(state)` when the screen [turns off or on](#when-the-screen-turns-off).
- `ui.notify("text")` puts a message under the bell, `ui.notify("text", true)` an error.

### The whole screen

```lua
local page = ui.page {title = "Game", full = true}
```

A page with `full` has no header and no margins. All that's left of HappyScreen is a small × in the top left corner,
which closes it, so keep your own buttons away from there. It's meant for a [stage](#games-and-animations) or an
[app](#python-and-native-apps), which then get all of the screen. HappyScreen has had this since API 2.

### When the screen turns off

```lua
ui.on_screen(function(state)
  if state == "sleep" then
    printer.gcode("SET_LED LED=chamber_led WHITE=0")
  end
end)
```

`state` is `"screensaver"` when the screensaver comes on, `"sleep"` when the display turns off and `"awake"` when it's
back on. `ui.screen` is the state right now. Plugins keep running while the screen sleeps. This needs HappyScreen
0.10.4: if your plugin should also run on older ones, check `if ui.on_screen then` first.

### Bind a value

```lua
bind = {
  value = {"heater_bed", "temperature", "%.0f°"},
  progress = {"heater_bed", "temperature", of = "target"},
}
```

That's a Klipper object, its field and a format. `scale` and `offset` change the number, and `of` divides it by
another field. A field inside another one is written with a slash: `"homing_origin/2"` is the third of a list.
Any property can be bound, `hidden` and `disabled` too. A graph takes the same in each of its `series`, with `name`
and `colour`. Klipper's
[status reference](https://docs.kalico.gg/Status_Reference.html) lists the objects.

## The printer

| Function | What it does |
| --- | --- |
| `printer.watch(object, fields, fn, every)` | Calls `fn(values)` when one of the fields changes, at most every `every` seconds (0.5 without it). Returns something with `stop()` |
| `printer.gcode(text, fn)` | Runs G-code. `fn(result, error)` is optional and called when it's done |
| `printer.call(method, params, fn)` | Any [Moonraker method](https://moonraker.readthedocs.io/en/latest/external_api/introduction/), such as `server.files.list` |
| `printer.printing` | `true` during a print, paused ones included |

```lua
printer.watch("print_stats", "state", function(now)
  if now.state == "complete" then
    ui.notify("Done!")
  end
end)
```

## Timers, storage and more files

- `after(seconds, fn)` runs once and `every(seconds, fn)` again and again. Both return something with `stop()`.
- `storage.get(key, default)` and `storage.set(key, value)` keep numbers, text and tables over a restart.
- `require("name")` loads `name.lua` from the plugin's folder.
- Lua's `string`, `table`, `math` and `bit` are there, and `os` for the time. There are no files, programs or
  network: that's what `printer.call` and apps are for.

### Which Lua

It's [LuaJIT](https://luajit.org) 2.1, which compiles your code while it runs. It speaks Lua 5.1, with a good part of
the newer ones:

- **From 5.2:** `goto`, `__pairs`, `__ipairs` and `__len` on tables, `table.pack` and `table.unpack`, `rawlen`, `\z` and
  `\x41` in strings, and `bit32` next to LuaJIT's own `bit`. Not `_ENV`, and no `__gc` on tables.
- **From 5.3:** `table.move`, `coroutine.isyieldable` and `\u{20AC}` in strings. Not `//`, `&` and the other new
  operators, whole numbers as a type of their own, or the `utf8` library.

**There is no FFI.** LuaJIT's `ffi` library, which calls C code from Lua, is left out on purpose: one mistake with it
takes the plugin down. If you need C code, make a [native app](#native). It can draw, gets the touches and talks to
your Lua code.

HappyScreen 0.8.0 has only part of 5.2, and on MIPS printers such as the Creator 5 it gets `math.floor`, `%` and some
other sums wrong. Newer versions are right.

## Games and animations

A stage is an area with its own size, scaled to the screen. You put things on it and give them a speed. The
screen moves them, and tells the plugin what they hit.

```lua
local stage = page:stage {
  width = 320, height = 180, colour = "#10151e",
  hits = {{"ball", "wall", "bounce"}},
  on_hit = function(self, ball, wall) wall:hide() end,
}
stage:rect {x = 100, y = 40, w = 60, h = 10, group = "wall"}
stage:circle {x = 20, y = 90, r = 5, vx = 80, vy = -60, group = "ball", edge = "bounce", colour = "warning"}
```

| On a stage | Properties |
| --- | --- |
| `rect` | `x`, `y`, `w`, `h`, `radius` |
| `circle` | `x`, `y`, `r` |
| `text` | `x`, `y`, `text`, `size`, `align` |
| `image` | `x`, `y`, `w`, `h`, `file` |
| All of them | `colour`, `opacity` (0 to 1), `hidden`, `group`, `vx` and `vy` in units per second, `edge`, `follow` |

- **`edge`** says what happens at the stage's edge: `"bounce"`, `"wrap"` to the other side, `"leave"`, or it stops there.
- **`follow = "x"`**, `"y"` or `"xy"` makes it follow the finger.
- **`hits`** lists the groups that are checked against each other. With `"bounce"` the first bounces off the second.
- **`thing:animate({x = 10, opacity = 0}, 0.3)`** moves it there in that many seconds. `x`, `y`, `w`, `h` and `opacity`
  can be animated.
- **`fingers = 5`** follows that many fingers at once, up to 10, on a screen that can tell them apart (2).
- **Events:** `on_hit(self, a, b)`, `on_edge(self, thing, side)`, `on_touch(self, x, y, down, finger)`,
  `on_swipe(self, direction)` and `on_frame(self, seconds)`. In them, a thing's `x` and `y` are where it is now.

A stage runs at 30 frames per second, 15 during a print, and only while its page is open.

## Python and native apps

Lua can start another program from the plugin's folder. The two send each other messages, and the app can have an
area on a page where it draws. The touches there go straight to it.

```lua
local paint = page:app {
  run = "paint.py",
  width = 400, height = 200,
  on_message = function(self, value) print(value.answer) end,
}
paint:send {colour = "#e8590c"}
```

| Property | What it is |
| --- | --- |
| `run` | A file in the plugin's folder: a `.py`, or an executable one |
| `args` | A list of arguments. `paint:set("args", {...})` changes them for its next start (2) |
| `fingers` | How many fingers it wants to follow at once, 1 to 10. Each touch says which `finger` it is, from 0 (2) |
| `width`, `height` | The picture's size in pixels, scaled to the page. Without them it's as large as the page and nothing is scaled |
| `smooth` | `true` mixes the pixels when the Creator 5's graphics chip enlarges the picture, instead of repeating them (HappyScreen 0.9.1) |
| `palette` | `true` for a picture of 256 colours, one byte for each pixel (HappyScreen 0.9.3) |
| `share` | How much of the page's height it may take, 0.1 to 1 |
| `fps` | Frames per second at most, 1 to 60, 30 without it. 15 during a print |
| `background` | `true` starts it with the plugin and keeps it. Otherwise it runs while its page is open |
| `memory` | MB it may use, 32 without it |
| `on_message(self, value)` | It has sent something |
| `on_exit(self, why)` | It has ended by itself. `why` is `nil` when nothing was wrong |

`paint:send(value)` sends it anything JSON can hold, `paint:start()` and `paint:stop()` do what they say. For an app
that doesn't draw, write `app {run = "helper.py"}` without a page: that one starts with the plugin.

An app is limited like a plugin, and also stopped if it keeps using more than 40 % of a core while its page is
closed or something prints. When it fails, the reason is under the bell and in its area, and a tap starts it again.

### In Python

`import happyapp` works without installing anything: HappyScreen brings it.

```python
import happyapp

app = happyapp.connect()
for event in app:
    if event["e"] == "draw":        # the screen is ready for a picture
        app.rect(0, 0, app.width, app.height, 0x10151E)
        app.show()
    elif event["e"] == "touch":     # x and y in the picture, down is False when the finger leaves
        app.rect(event["x"] - 5, event["y"] - 5, 10, 10, 0xFF8800)
        app.show((event["x"] - 5, event["y"] - 5, 10, 10))
    elif event["e"] == "message":   # paint:send(...)
        app.send({"answer": 42})    # on_message
```

- **`app.pixels`** is the picture: 4 bytes for each pixel, which are blue, green, red and an unused one. Numpy and
  Pillow can use it, if the printer has them. It stays as it was, so an app only has to draw what changes.
- **With `palette = true`** each pixel is one byte, the number of a colour in `app.palette`: 256 of them, each
  `0xRRGGBB`. It's less to draw, and on a Creator 5 the graphics chip looks the colours up. HappyScreen before 0.9.3
  leaves it out: then `getattr(app, "palette", None)` is `None` and the pixels are as above.
- **`app.screen`** is `"awake"`, `"screensaver"` or `"sleep"`. When it changes, an event `"screen"` comes
  (HappyScreen 0.10.4).
- **`app.show()`** puts it on the screen, `app.show((x, y, w, h))` only that part.
- **`app.next(timeout)`** waits at most that many seconds and returns the next event or `None`, for an app that has
  something else to do.
- **`app.data`** is a folder for its files, kept over updates.
- The loop ends when the screen wants the app to. It then has a second to finish.

### Native

C and C++ apps need one file, [happyapp.h](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/adapters/happyapp.h).
It has the same functions, with an example at its top. `HAPPY_SCREEN` is the event for the screen turning off and on. With `palette = true` use `app.numbers` and `app.palette`. Other languages can speak the
[few lines of JSON](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/blob/main/docs/plugins.md) themselves.

A native app has to be built for each kind of printer, statically linked. `ui.arch` says which one is needed:

```lua
page:app {run = "game-" .. ui.arch}
```

| `ui.arch` | |
| --- | --- |
| `mips` | Creator 5, K1 |
| `arm64`, `arm32` | Raspberry Pi and other boards, Anycubic Kobra |
| `x64` | The simulator on a PC |

[plasma](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/tree/main/examples/plugins/plasma) is a native
example, and [paint](https://github.com/FlashForge-C5-Modding-Group/HappyScreen/tree/main/examples/plugins/paint) one
in Python. [DOOM](https://github.com/FlashForge-C5-Modding-Group/DOOM-C5) is a whole game: a launcher in Lua, and
the game itself as a native app on the whole screen.

## Share it

The [example plugin](https://github.com/FlashForge-C5-Modding-Group/OpenCreator-Plugin-Example) is ready to copy. It
has a page in Lua, together with a Klipper and a Moonraker part that the page uses.

To make it installable with `oc-plugin`, put the folder into a Git repository with an
[`opencreator-plugin.json`](../reference/plugins/writing.md) that points to it:

```json
{
  "id": "hello",
  "name": "Hello",
  "version": "1.0.0",
  "happyscreen": "happy"
}
```

```text
opencreator-plugin.json
happy/
  plugin.json
  main.lua
```

The same plugin can bring Klipper and Moonraker parts. To get it into the marketplace, see
[Plugin catalog](../reference/plugins/catalog.md).
