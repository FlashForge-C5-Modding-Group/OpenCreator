---
full_title: "ACE 2 Pro on the Creator 5 Pro USB port"
description: Connect an ACE 2 Pro using a ready-made multiACE USB adapter or a DIY Waveshare adapter.
---

# ACE 2 Pro on the USB port

Use the **left USB-A port** on the Creator 5 Pro and the **upper six-pin
socket** on the ACE 2 Pro. The ACE uses its own power supply. This setup
leaves the right-hand [VDS port](vds-port.md) free.

Choose the adapter that matches your Anycubic cable:

- **K3 USB-to-RS485 cable** — use the [ready-made multiACE adapter](#ready-made-multiace-adapter). No wiring required.
- **Passive 4-to-6-pin cable** — build the [DIY Waveshare adapter](#diy-waveshare-adapter). This is the setup tested on the Creator 5 Pro.

## Ready-made multiACE adapter

<div class="ace-wiring">
  <svg class="ace-route" role="img" viewBox="0 0 720 286" aria-label="The multiACE USB adapter plugs into the left USB-A port. Its cable loops below the printer to the Anycubic K3 cable and the upper ACE 2 Pro socket.">
    <text x="288" y="30">Creator 5 Pro</text>
    <text x="94" y="30">multiACE</text>
    <text x="94" y="60">USB</text>
    <text x="460" y="135">Anycubic K3</text>
    <text x="460" y="165">cable</text>
    <text x="636" y="123">ACE 2 Pro</text>
    <g id="ace-usb-printer" class="ace-outline">
      <path transform="translate(177 -4)" d="M37 53H131V144H37Z M46 65H122V134H46Z M47 76H121 M56 76V91H69V76 M79 76V91H92V76 M102 76V91H115V76 M52 121H116 M60 122V133M108 122V133"/>
      <path d="M190 102H214V120H190Z M202 128V149"/>
    </g>
    <g class="ace-outline">
      <path fill="var(--adapter)" d="M168 99H190V123H168Z M102 93H168V129H102Z M76 102H102V120H76Z M83 102V120 M90 102V120 M97 102V120 M119 106H148 M119 116H148"/>
    </g>
    <g id="ace-usb-route" class="ace-outline">
      <path fill="var(--adapter)" d="M76 106H60Q20 106 20 146V180Q20 220 60 220H154V210H60Q30 210 30 180V146Q30 116 60 116H76Z M168 210H315V220H168Z"/>
      <path d="M154 202c-12 9 12 17 0 26 M168 202c-12 9 12 17 0 26"/>
      <path fill="var(--adapter)" d="M315 200H333V194H356V230H315Z"/>
      <path fill="var(--anycubic)" d="M356 194H375V202H395V228H356Z M395 210H451V220H395Z M465 210H528V220H465Z M528 199H539V192H563V199H567V231H528Z M567 201H588V229H567Z"/>
      <path d="M333 200H356M356 202H375 M451 202c-12 9 12 17 0 26 M465 202c-12 9 12 17 0 26 M356 236V249 M578 236V249"/>
      <path transform="translate(0 90)" d="M588 86Q588 62 610 62H674Q698 62 698 86V139H588Z M588 101H698 M610 101V64M632 101V62M654 101V62M676 101V64 M612 128H675"/>
    </g>
    <text x="202" y="179">USB-A</text>
    <text x="356" y="278">4-pin joint</text>
    <text x="578" y="278">6-pin host</text>
  </svg>
</div>


The [multiACE USB adapter](https://postapocalyptic-diy.com/shop/) connects
USB-A to a Molex Micro-Fit 3.0 (2×2) connector. The
[Anycubic ACE 2 Pro USB-to-RS485 signal cable](https://store.anycubic.com/products/usb-to-rs485-signal-cable)
(K3) provides the conversion and is sold separately.

The [multiACE cable guide](https://postapocalyptic-diy.com/ace-pro-1-2-cable-guide/)
specifies ACE 2 Pro firmware 1.1.31 or later.

With both devices off, plug the **four-pin end of the K3 cable** into the
multiACE adapter. Align the latch with the catch as shown below.

--8<-- "docs/_includes/ace-connectors.html"

<div class="ace-wiring">
  <div class="ace-view">Micro-Fit 3.0 · Contact sides · Latches up</div>
  <svg viewBox="0 0 720 266" role="img" aria-label="The multiACE socket on the left accepts the K3 plug on the right. The centre shows the joined connectors from the side.">
    <use xlink:href="#ace-angle-socket" class="ace-adapter" transform="translate(145 150) scale(-0.94 0.94)"/>
    <use xlink:href="#ace-angle-plug" class="ace-anycubic" transform="translate(565 150) scale(0.94)"/>
    <g class="ace-outline">
      <path fill="var(--adapter)" d="M239 124H279V114H298V98H327V89H351V98H360V158H298V142H279V132H239Z M289 114V142 M298 114V142"/>
      <path fill="var(--anycubic)" d="M360 98H422V114H441V124H481V132H441V142H422V158H360Z M422 114V142 M431 114V142 M327 89V79H407V98H388V89Z"/>
      <path d="M360 159V180"/>
    </g>
    <text x="360" y="209">Joined</text>
    <text x="132" y="252">multiACE socket</text>
    <text x="598" y="252">K3 plug</text>
  </svg>
</div>

Continue with [Connecting the ACE](#connecting-the-ace).

## DIY Waveshare adapter

<div class="ace-wiring">
  <svg class="ace-route" viewBox="0 0 720 286" aria-label="The Waveshare adapter plugs into the left USB-A port. Its cable loops below the printer to the passive Anycubic cable and the upper ACE 2 Pro socket.">
    <text x="260" y="30">Creator 5 Pro</text>
    <text x="106" y="30">USB to</text>
    <text x="106" y="60">RS-485</text>
    <text x="460" y="135">Anycubic</text>
    <text x="460" y="165">cable</text>
    <text x="636" y="123">ACE 2 Pro</text>
    <use class="ace-outline" xlink:href="#ace-usb-printer"/>
    <g class="ace-outline">
      <path fill="var(--adapter)" d="M96 90H190V132H96Z M76 96H96V126H76Z M76 106H96 M76 116H96 M110 102H121 M128 102H139 M146 102H157"/>
    </g>
    <use class="ace-outline" xlink:href="#ace-usb-route"/>
    <text x="202" y="179">USB-A</text>
    <text x="356" y="278">4-pin joint</text>
    <text x="578" y="278">6-pin host</text>
  </svg>
</div>

### Parts

- [Waveshare USB TO RS485 (B)](https://www.waveshare.com/usb-to-rs485-b.htm) (CH343G)
- A [four-wire extension](#four-wire-extension) with a 2×2 plug and socket
- The [passive Anycubic 4-to-6-pin cable](vds-port.md#anycubic-cable)

![Waveshare USB TO RS485 (B) with the USB plug on the left and GND, A+ and B− terminals on the right.](../../assets/images/ace/waveshare-b.png){ width="465" }

### Four-wire extension

Use a **four-wire Micro-Fit 3.0 extension** with a 2×2 plug and socket.
Tested with the QWORK WD46465
(1 m, ACE Pro / Kobra 3).

![Four-pin extension with the plug and ferrite bead on the left and the socket on the right.](../../assets/images/ace/four-pin-extension.png){ width="540" }

The extension should be wired straight through, pin for pin.

--8<-- "docs/_includes/ace-extension.html"

### Cutting the extension

Disconnect both devices from power and unplug the converter. Cut **only
the extension**, clear of the ferrite bead. Keep the **socket half** that
accepts the Anycubic plug.

<div class="ace-wiring">
  <svg class="ace-cut" viewBox="0 0 720 152" aria-label="Cut the four-pin extension between the moulded ends, away from the ferrite bead. Keep the socket half on the right.">
    <g class="ace-outline">
      <path fill="var(--shell)" d="M16 62H60V96H16Z M16 79H60 M60 52H132V106H60Z M69 52V42H110V52 M132 62H157V96H132Z M141 62V96 M149 62V96"/>
      <rect x="157" y="72" width="219" height="14" fill="var(--shell)"/>
      <rect x="376" y="72" width="156" height="14" fill="var(--adapter)"/>
      <path fill="var(--adapter)" d="M532 60H560V98H532Z M542 60V98M551 60V98 M560 50H702V108H560Z M641 50V108 M664 50V43H685V50"/>
      <rect x="197" y="57" width="82" height="44" rx="10" fill="var(--shell)"/>
      <path d="M376 42V115" stroke-dasharray="6 5" stroke-width="4"/>
    </g>
    <text x="376" y="29">Cut here</text>
    <text x="91" y="143">4-pin plug</text>
    <text x="547" y="143" class="ground">Keep the 4-pin socket</text>
  </svg>
</div>

![The QWORK extension cut into two halves with four wires exposed on each side.](../../assets/images/ace/cut-extension.jpg){ width="540" }

### Wiring the adapter

Strip a short section of the socket cable’s outer jacket. Use a multimeter
in continuity mode to label each wire by socket pin number. **Wire colours vary.**

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <g id="ace-waveshare" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" fill="var(--paper)">
      <path d="M12 154H88V246H12Z" fill="var(--shell)"/>
      <path d="M35 171H54V184H35Z M35 216H54V229H35Z"/>
      <rect x="83" y="94" width="238" height="212" rx="14"/>
      <path d="M96 105V294M203 105V294 M321 110H373V290H321Z M321 170H373M321 230H373" fill="var(--adapter)"/>
      <path d="M117 129H136V142H117Z M142 129H161V142H142Z M167 129H186V142H167Z" fill="var(--shell)"/>
      <g id="ace-screw" fill="var(--paper)">
        <circle cx="347" cy="140" r="16"/>
        <path d="M336 151L358 129"/>
      </g>
      <use xlink:href="#ace-screw" y="60"/>
      <use xlink:href="#ace-screw" y="120"/>
      <g fill="currentColor" stroke="none">
        <text x="149" y="201">USB</text>
        <text x="149" y="244">485</text>
        <text x="261" y="150" class="ground">GND</text>
        <text x="261" y="210" class="plus">A+</text>
        <text x="261" y="270" class="minus">B−</text>
      </g>
    </g>
  </defs>
</svg>

<div class="ace-wiring">
  <div class="ace-view">Waveshare terminals · Socket contact side · Latch up</div>
  <div class="ace-wide ace-usb" tabindex="0" role="region" aria-label="Adapter wiring, scroll horizontally on narrow screens">
    <svg viewBox="0 0 1280 407" aria-label="Waveshare GND to socket pin 2, A+ to 3, B− to 4. Insulate pin 1.">
      <use xlink:href="#ace-waveshare"/>
      <path d="M373 140H538Q571 140 600 181H650 M373 200H650 M373 260H538Q571 260 600 219H650 M650 237H620Q597 237 580 280L562 310H510" stroke="currentColor" stroke-width="4" fill="none"/>
      <path d="M510 310H530" stroke="currentColor" stroke-width="15"/>
      <path d="M683 188H769V214H683Z M787 188H873V214H787Z" fill="var(--adapter)"/>
      <path d="M683 188H769 M787 188H873 M683 214H769 M787 214H873 M769 179c-14 16 14 28 0 44 M787 179c-14 16 14 28 0 44" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M650 165H672L689 185V217L672 252H650Z M661 165V252 M868 176H930V226H868Z M878 176V226 M888 176V226 M898 176V226" fill="var(--adapter)" stroke="currentColor" stroke-width="3"/>
      <text x="477" y="128" class="ground">GND → 2</text>
      <text x="477" y="188" class="plus">A+ → 3</text>
      <text x="477" y="248" class="minus">B− → 4</text>
      <text x="435" y="320" class="unused">Cap 1</text>
      <text x="197" y="380">USB TO RS485 (B)</text>
      <g transform="translate(220 0)">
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
        <text x="820" y="380">4-pin socket</text>
      </g>
    </svg>
  </div>
</div>

With the USB plug on the left, connect the screw terminals from top to
bottom to **2 (GND), 3 (A+) and 4 (B−)**. Insulate the wire from **pin 1**
separately. Plug the passive Anycubic cable directly into this socket,
without the VDS crossover adapter.

![Waveshare screw terminals with three wires attached. The fourth wire still needs insulation.](../../assets/images/ace/waveshare-terminals.jpg){ width="540" }

### Checking the complete cable

Unplug the green terminal block from the converter. Check continuity from each screw
to the loose six-pin plug. Only **GND → 2**, **A+ → 4** and **B− → 5**
should conduct. Pin 1 must be isolated. Positions 3 and 6 are empty.

<div class="ace-wiring">
  <div class="ace-view">Complete cable · ACE plug contact side · Latch up</div>
  <div class="ace-wide ace-usb" tabindex="0" role="region" aria-label="Complete cable, scroll horizontally on narrow screens">
    <svg viewBox="0 0 1280 452" aria-label="Detached screw terminals to the six-pin ACE plug. GND to 2, A+ to 4, B− to 5.">
      <path d="M30 144H94V324H30Z M30 204H94 M30 264H94" fill="var(--adapter)" stroke="currentColor" stroke-width="3"/>
      <g stroke="currentColor" stroke-width="2.5">
        <use xlink:href="#ace-screw" x="-285" y="34"/>
        <use xlink:href="#ace-screw" x="-285" y="94"/>
        <use xlink:href="#ace-screw" x="-285" y="154"/>
      </g>
      <path d="M94 174H280Q318 174 336 218H364 M94 234H364 M94 294H280Q318 294 336 250H364 M364 263L337 289" fill="none" stroke="currentColor" stroke-width="4"/>
      <text x="192" y="162" class="ground">GND → 2</text>
      <text x="192" y="222" class="plus">A+ → 4</text>
      <text x="192" y="282" class="minus">B− → 5</text>
      <text x="184" y="425">Terminal block</text>
      <path d="M332 294L344 282" stroke="currentColor" stroke-width="12"/>
      <path d="M390 221H473V247H390Z M491 221H575V247H491Z" fill="var(--adapter)"/>
      <path d="M390 221H473 M491 221H575 M390 247H473 M491 247H575 M473 212c-14 16 14 28 0 44 M491 212c-14 16 14 28 0 44" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M681 221H775V247H681Z M793 221H888V247H793Z" fill="var(--anycubic)"/>
      <path d="M681 221H775 M793 221H888 M681 247H775 M793 247H888 M775 212c-14 16 14 28 0 44 M793 212c-14 16 14 28 0 44" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M364 207H390V275H364Z M562 216H580V252H562Z M580 210H636V258H580Z M570 216V252" fill="var(--adapter)" stroke="currentColor" stroke-width="3"/>
      <path d="M636 212H690V256H636Z M647 212V203H674V212 M690 216H706V252H690Z M698 216V252 M835 213H894V255H835Z M845 213V255 M855 213V255" fill="var(--anycubic)" stroke="currentColor" stroke-width="3"/>
      <path d="M636 258V281" stroke="currentColor" stroke-width="2"/>
      <text x="636" y="314">4-pin joint</text>
      <g transform="translate(320 0)">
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
      </g>
    </svg>
  </div>
</div>

After the continuity check, refit the Waveshare terminal block.

## Connecting the ACE

With both devices off, plug the USB-A end of your adapter into the
printer’s **left USB port**. Insert the six-pin plug into the **upper**
ACE socket with its latch on the **left**. Power on both devices.

![Six-pin plug viewed from the contact side with its latch up.](../../assets/images/ace/anycubic-six-pin.jpg){ width="302" }
![ACE 2 Pro host socket, contact side, latch recess on the left.](../../assets/images/ace/ace-socket.svg){ width="330" }

## Configuration

[Enable the ACE 2 Pro](index.md#turning-it-on) and set these options in
the existing `[AFC_ACE2 ACE_1]` section of `ace/ace-2-pro.cfg`.

```ini
serial_port: auto
baud_rate: 230400
```

If automatic detection fails or several CH34x devices are connected, set [`serial_port`](configuration.md#the-unit)
to the converter’s device path. Restart Klipper and run
[`AFC_ACE_STATUS UNIT=ACE_1`](commands.md) to check the four slots.

## Tested setup

The socket wiring was checked by continuity and the Waveshare adapter
communicated with an ACE 2 Pro on a Creator 5 Pro. The firmware versions
for that USB test were not recorded.

These settings follow OpenCreator 0.2.3-211
([opencreator-fs `ac8abe22` on branch `main`](https://github.com/FlashForge-C5-Modding-Group/opencreator-fs/commit/ac8abe221b1bb48d631df1a8af35bad3624dc586),
[Kalico `2f1af8af7` on branch `something`](https://github.com/FlashForge-C5-Modding-Group/kalico/commit/2f1af8af75d3b6c48a4331d8e199b9ac75222f37)).
