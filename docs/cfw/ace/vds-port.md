---
full_title: "ACE 2 Pro on the Creator 5 Pro VDS port"
description: The right-hand socket pinout and how to wire an adapter for the passive Anycubic 4-to-6-pin cable.
---

# ACE 2 Pro on the VDS port

On the Creator 5 Pro, the socket under the right-hand spool holders
can run an ACE 2 Pro over RS-485. Use a short adapter between the printer
and the passive Anycubic 4-to-6-pin cable.

!!! warning "The Anycubic plug fits the printer but the pinout differs"
    Plugging it straight in puts ground on a data line. Unplug both units
    from power before connecting them. Check continuity with the cable
    disconnected at both ends.

<div class="ace-wiring">
  <svg class="ace-route" viewBox="0 0 720 197" aria-label="Creator 5 Pro VDS socket to crossover adapter to passive Anycubic cable to upper ACE 2 Pro socket">
    <text x="86" y="29">Creator 5 Pro</text>
    <text x="264" y="29">Crossover</text>
    <text x="264" y="59">adapter</text>
    <text x="453" y="29">Anycubic</text>
    <text x="453" y="59">cable</text>
    <text x="636" y="29">ACE 2 Pro</text>
    <path fill="var(--adapter)" d="M132 106H151V103H153V96H176V103H185V110H222V104H281V110H315V100H333V94H356V130H315V120H281V126H222V120H185V127H151V124H132Z"/>
    <path fill="var(--anycubic)" d="M356 94H375V102H395V110H451V120H395V128H356Z M465 110H528V99H539V92H563V99H567V101H588V129H567V131H528V120H465Z"/>
    <g class="ace-outline">
      <path d="M37 53H131V144H37Z M46 65H122V134H46Z M47 76H121 M56 76V91H69V76 M79 76V91H92V76 M102 76V91H115V76 M52 121H116 M60 122V133M108 122V133"/>
      <path d="M588 86Q588 62 610 62H674Q698 62 698 86V139H588Z M588 101H698 M610 101V64M632 101V62M654 101V62M676 101V64 M612 128H675"/>
      <path d="M132 106H151V124H132Z M151 103H185V127H151Z M185 110H222 M185 120H222 M222 104H281V126H222Z M281 110H315 M281 120H315 M315 100H356V130H315Z"/>
      <path d="M356 102H395V128H356Z M395 110H451 M395 120H451 M465 110H528 M465 120H528 M528 99H567V131H528Z M567 101H588V129H567Z M451 102c-12 9 12 17 0 26 M465 102c-12 9 12 17 0 26"/>
      <path d="M153 104V96H176V104 M333 100V94H375V102 M539 99V92H563V99 M141 132V149 M356 136V149 M578 136V149"/>
    </g>
    <text x="141" y="180">4-pin VDS</text>
    <text x="356" y="180">4-pin joint</text>
    <text x="578" y="180">6-pin host</text>
  </svg>
</div>

The ACE uses its own power supply. The adapter carries only GND, A+ and B−.

## Device sockets

Use the **upper** ACE socket. **Open** means leave the wire disconnected.

![Creator 5 Pro socket, contact side, latch up. Top row open and ground. Bottom row A+ and B−.](../../assets/images/ace/vds-port.svg){ width="330" }
![Upper ACE 2 Pro socket, contact side, latch left. Top row A+ and open. Middle row B− and ground. The bottom row is unused.](../../assets/images/ace/ace-socket.svg){ width="330" }

## Anycubic cable

Use the passive 4-to-6-pin cable shown under
[Kobra S1 Max in Anycubic’s guide](https://wiki.anycubic.com/en/fdm-3d-printer/ace-2-pro/compatibility-guide-for-other-models#kobra-s1-max).

<div class="ace-photos" markdown="1">

![Passive Anycubic 4-to-6-pin signal cable with both ends visible.](../../assets/images/ace/anycubic-passive-cable.png)
{: .ace-overview }

![Original Anycubic cable. Four-pin plug on the left and six-pin plug on the right, contact sides facing you, latches up.](../../assets/images/ace/anycubic-plugs.jpg)

![Six-pin ACE plug, contact side, latch up. Both cavities on the right are empty.](../../assets/images/ace/anycubic-six-pin.jpg)

</div>

Signal names are inferred from the ACE 2 Pro socket. VCC is unconfirmed.

--8<-- "docs/_includes/ace-connectors.html"

<div class="ace-wiring">
  <div class="ace-view">Passive cable · Contact side · Latches up</div>
  <div class="ace-wide" tabindex="0" role="region" aria-label="Passive cable, scroll horizontally on narrow screens">
    <svg viewBox="0 0 960 440" aria-label="Passive cable, contact side, latches up">
      <use xlink:href="#ace-cord" class="ace-anycubic" x="120"/><use xlink:href="#ace-cord" class="ace-anycubic" transform="translate(840 0) scale(-1 1)"/>
      <use xlink:href="#ace-angle-plug" class="ace-anycubic" transform="translate(220 234) scale(1 1)"/>
      <g class="plus"><path d="M190.1 202.0L148 177H124"/><text x="66" y="186">A+</text></g>
      <g class="minus"><path d="M249.9 206.1V76L234 60H124"/><text x="66" y="69">B−</text></g>
      <g class="supply"><path d="M190.1 261.9L148 286H124"/><text x="66" y="295">VCC</text></g>
      <g class="ground"><path d="M249.9 266.0V345L234 361H124"/><text x="66" y="370">GND</text></g>
      <g class="ace-pins">
        <text class="plus" x="190.1" y="212.0">3</text>
        <text class="minus" x="249.9" y="216.1">4</text>
        <text class="supply" x="190.1" y="271.9">1</text>
        <text class="ground" x="249.9" y="276.0">2</text>
      </g>
      <text x="220" y="425">4-pin plug</text>
      <use xlink:href="#ace-angle-six" class="ace-anycubic" transform="translate(700 234) scale(-1 1)"/>
      <g class="plus"><path d="M640.1 208.2V78L656 62H834"/><text x="895" y="71">A+</text></g>
      <g class="minus"><path d="M700.0 204.1V140L716 124H834"/><text x="895" y="133">B−</text></g>
      <g class="unused"><path d="M759.9 199.9L812 185H834"/><text x="895" y="194">Empty</text></g>
      <g class="supply"><path d="M640.1 268.1V352L656 368H834"/><text x="895" y="377">VCC</text></g>
      <g class="ground"><path d="M700.0 263.9V300L716 316H834"/><text x="895" y="325">GND</text></g>
      <g class="unused"><path d="M759.9 259.8L812 257H834"/><text x="895" y="266">Empty</text></g>
      <g class="ace-pins">
        <text class="plus" x="640.1" y="218.2">4</text>
        <text class="minus" x="700.0" y="214.1">5</text>
        <text class="unused" x="759.9" y="209.9">6</text>
        <text class="supply" x="640.1" y="278.1">1</text>
        <text class="ground" x="700.0" y="273.9">2</text>
        <text class="unused" x="759.9" y="269.8">3</text>
      </g>
      <text x="700" y="425">6-pin plug</text>
    </svg>
  </div>
</div>

## DIY adapter

### Choosing the extension

Use a **4-pin Micro-Fit 3.0 extension** with a 2×2 plug and socket.
Tested with the QWORK WD46465
(1 m, ACE Pro / Kobra 3).

![Four-pin extension with the plug and ferrite bead on the left and the socket on the right.](../../assets/images/ace/four-pin-extension.png){ width="540" }

The extension should be wired straight through, pin for pin.

--8<-- "docs/_includes/ace-extension.html"

### Cutting and labelling the wires

The adapter needs three crossover connections from plug to socket
(3 → 2, 1 → 4, 2 → 3). Cut **only the extension**.

1. Disconnect both ends and cut between the connectors, clear of the ferrite bead.
2. Remove a short section of each outer jacket and strip the four wires on each half.

<div class="ace-wiring">
  <svg class="ace-cut" viewBox="0 0 720 152" aria-label="Cut the four-pin extension between the moulded ends, away from the ferrite bead">
    <g class="ace-outline">
      <path fill="var(--adapter)" d="M16 62H60V96H16Z M16 79H60 M60 52H132V106H60Z M69 52V42H110V52 M132 62H157V96H132Z M141 62V96 M149 62V96"/>
      <rect x="157" y="72" width="375" height="14" fill="var(--adapter)"/>
      <path fill="var(--adapter)" d="M532 60H560V98H532Z M542 60V98M551 60V98 M560 50H702V108H560Z M641 50V108 M664 50V43H685V50"/>
      <rect x="197" y="57" width="82" height="44" rx="10" fill="var(--shell)"/>
      <path d="M376 42V115" stroke-dasharray="6 5" stroke-width="4"/>
    </g>
    <text x="376" y="29">Cut here</text>
    <text x="91" y="143">4-pin plug</text>
    <text x="617" y="143">4-pin socket</text>
  </svg>
</div>

![The QWORK extension cut into two halves with four wires exposed on each side.](../../assets/images/ace/cut-extension.jpg){ width="540" }

Use a multimeter in continuity mode to match each wire to its pin.
Label each end by pin number. **Wire colours vary.**

### Joining the wires

Slide the heat-shrink tubing on first. From the plug to the socket, join
**3 → 2** (GND), **1 → 4** (B−) and **2 → 3** (A+).
**Cap plug pin 4 and socket pin 1 separately.** Insulate each splice and
fit a larger sleeve over the joint for strain relief.

<div class="ace-wiring">
  <div class="ace-view">Crossover adapter · Contact side · Latches up</div>
  <div class="ace-wide" tabindex="0" role="region" aria-label="Adapter wiring, scroll horizontally on narrow screens">
    <svg viewBox="0 0 1060 407" aria-label="Printer plug to adapter socket. Connect 3 to 2 for ground, 1 to 4 for B− and 2 to 3 for A+. Cap plug pin 4 and socket pin 1 individually.">
      <path d="M312 169H373V225H312Z M748 169H687V225H748Z" fill="var(--adapter)" stroke="currentColor" stroke-width="3"/>
      <path id="ace-fan" d="M373 180C408 180 384 91 434 91H530 M373 191Q400 191 419 162H530 M373 203Q400 203 419 233H530 M373 214C408 214 384 304 434 304H457" fill="none" stroke="currentColor" stroke-width="4"/>
      <use xlink:href="#ace-fan" transform="translate(1060 0) scale(-1 1)"/>
      <path d="M451 304H466 M594 304H609" stroke="currentColor" stroke-width="16"/>
      <text x="440" y="80">3</text><text x="530" y="80" class="ground">GND</text><text x="620" y="80">2</text>
      <text x="440" y="151">1</text><text x="530" y="151" class="minus">B−</text><text x="620" y="151">4</text>
      <text x="440" y="222">2</text><text x="530" y="222" class="plus">A+</text><text x="620" y="222">3</text>
      <text x="440" y="289">4</text><text x="530" y="313" class="unused">Open</text><text x="620" y="289">1</text>
      <use xlink:href="#ace-angle-plug" class="ace-adapter" transform="translate(240 201) scale(0.88 0.88)"/>
      <g class="ground"><path d="M213.6 172.8L180 151H131"/><text x="70" y="160">GND</text></g>
      <g class="unused"><path d="M266.4 176.5V48L250 32H131"/><text x="70" y="41">Open</text></g>
      <g class="minus"><path d="M213.6 225.5L180 243H131"/><text x="70" y="252">B−</text></g>
      <g class="plus"><path d="M266.4 229.2V294L250 310H131"/><text x="70" y="319">A+</text></g>
      <g class="ace-pins">
        <text class="ground" x="213.6" y="182.8">3</text>
        <text class="unused" x="266.4" y="186.5">4</text>
        <text class="minus" x="213.6" y="235.5">1</text>
        <text class="plus" x="266.4" y="239.2">2</text>
      </g>
      <use xlink:href="#ace-angle-socket" class="ace-adapter" transform="translate(820 201) scale(-0.88 0.88)"/>
      <g class="minus"><path d="M793.6 176.5V68L810 52H929"/><text x="990" y="61">B−</text></g>
      <g class="plus"><path d="M846.4 172.8L880 151H929"/><text x="990" y="160">A+</text></g>
      <g class="ground"><path d="M793.6 229.2V294L810 310H929"/><text x="990" y="319">GND</text></g>
      <g class="unused"><path d="M846.4 225.5L880 243H929"/><text x="990" y="252">Open</text></g>
      <g class="ace-pins">
        <text class="minus" x="793.6" y="186.5">4</text>
        <text class="plus" x="846.4" y="182.8">3</text>
        <text class="ground" x="793.6" y="239.2">2</text>
        <text class="unused" x="846.4" y="235.5">1</text>
      </g>
      <text x="240" y="380">Printer plug</text>
      <text x="820" y="380">Adapter socket</text>
    </svg>
  </div>
</div>

### Checking the complete cable

Connect the Anycubic cable to the adapter with both devices disconnected.
From the printer plug to the ACE plug, only **3 → 2** (GND), **1 → 5** (B−)
and **2 → 4** (A+) should have continuity.
Check for shorts and make sure both **Open** contacts are isolated.

<div class="ace-wiring">
  <div class="ace-view">Complete cable · Contact side · Latches up</div>
  <div class="ace-wide" tabindex="0" role="region" aria-label="Complete cable, scroll horizontally on narrow screens">
    <svg viewBox="0 -56 960 496" aria-label="Crossover adapter on the left joined to the passive Anycubic cable on the right. Contact side, latches up.">
      <text x="240" y="-16">Crossover adapter</text>
      <text x="720" y="-16">Passive Anycubic cable</text>
      <use xlink:href="#ace-cord" class="ace-adapter" x="120"/>
      <use xlink:href="#ace-cord" class="ace-anycubic" transform="translate(840 0) scale(-1 1)"/>
      <path d="M422 20H466V12H480V56H422Z" fill="var(--adapter)"/>
      <path d="M480 12H496V20H538V56H480Z" fill="var(--anycubic)"/>
      <path d="M422 20H538V56H422Z M480 20V56 M466 20V12H496V20 M431 24V52 M529 24V52 M480 56V66" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <text x="480" y="97">4-pin joint</text>
      <use xlink:href="#ace-angle-plug" class="ace-adapter" transform="translate(220 234)"/>
      <g class="ground"><path d="M190.1 202.0L148 177H124"/><text x="66" y="186">GND</text></g>
      <g class="unused"><path d="M249.9 206.1V76L234 60H124"/><text x="66" y="69">Open</text></g>
      <g class="minus"><path d="M190.1 261.9L148 286H124"/><text x="66" y="295">B−</text></g>
      <g class="plus"><path d="M249.9 266.0V345L234 361H124"/><text x="66" y="370">A+</text></g>
      <g class="ace-pins">
        <text class="ground" x="190.1" y="212.0">3</text>
        <text class="unused" x="249.9" y="216.1">4</text>
        <text class="minus" x="190.1" y="271.9">1</text>
        <text class="plus" x="249.9" y="276.0">2</text>
      </g>
      <text x="220" y="425">4-pin printer plug</text>
      <use xlink:href="#ace-angle-six" class="ace-anycubic" transform="translate(700 234) scale(-1 1)"/>
      <g class="plus"><path d="M640.1 208.2V78L656 62H834"/><text x="895" y="71">A+</text></g>
      <g class="minus"><path d="M700.0 204.1V140L716 124H834"/><text x="895" y="133">B−</text></g>
      <g class="unused"><path d="M759.9 199.9L812 185H834"/><text x="895" y="194">Empty</text></g>
      <g class="unused"><path d="M640.1 268.1V352L656 368H834"/><text x="895" y="377">Open</text></g>
      <g class="ground"><path d="M700.0 263.9V300L716 316H834"/><text x="895" y="325">GND</text></g>
      <g class="unused"><path d="M759.9 259.8L812 257H834"/><text x="895" y="266">Empty</text></g>
      <g class="ace-pins">
        <text class="plus" x="640.1" y="218.2">4</text>
        <text class="minus" x="700.0" y="214.1">5</text>
        <text class="unused" x="759.9" y="209.9">6</text>
        <text class="unused" x="640.1" y="278.1">1</text>
        <text class="ground" x="700.0" y="273.9">2</text>
        <text class="unused" x="759.9" y="269.8">3</text>
      </g>
      <text x="700" y="425">6-pin ACE plug</text>
    </svg>
  </div>
</div>

## Configuration

The [FlashForge VDS dryer](../../reference/printer-features/other-features.md#filament-dryer-vds)
uses the same port. Leave its include disabled, then
[turn on the ACE 2 Pro](index.md#turning-it-on) and restart Klipper.

With `serial_port: auto`, as shipped, Klipper looks on USB first. If the ACE 2 Pro
isn't there, it asks for one on this port. `AFC.log` then says
`ACE2 autodetect: /dev/ttyS3 (VDS port)`.

- **Nothing found:** set [`serial_port`](configuration.md#the-unit) to
  `/dev/ttyS3` in `ace/ace-2-pro.cfg`. Older versions of Klipper always need this.
- **The port isn't asked** while the VDS dryer is turned on, or when Klipper runs on
  an SBC.
- **With another ACE 2 Pro on USB,** this one is numbered after it: `ace_index: 2`.
  See [Several ACEs](several.md).

## Tested setup

Tested on a Creator 5 Pro running OpenCreator 0.2.3-211
([opencreator-fs `ac8abe22` on branch `main`](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/commit/ac8abe221b1bb48d631df1a8af35bad3624dc586),
[Kalico `2f1af8af7` on branch `something`](https://github.com/FlashForge-C5-Modding-Group/kalico/commit/2f1af8af75d3b6c48a4331d8e199b9ac75222f37))
with ACE 2 Pro firmware V1.1.31.

At 230400 baud, the ACE responded to discovery and returned 10 status
replies with valid checksums. Moonraker reported temperature and humidity
after a restart. This test covered communication only.
