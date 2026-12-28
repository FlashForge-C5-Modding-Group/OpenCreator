---
full_title: "HappyScreen home screen and printing"
description: "Arranging HappyScreen's home screen, printing files, following a print and the print history."
---

# Home screen and printing

## The home screen

The bar at the top shows the printer's name and state. The state has a colour:
green for ready, your accent colour while printing, amber when paused and red
when it isn't connected.

Swipe sideways for the next page. The usual pages are the overview, the
temperatures and the move pad.

<div class="oc-shots" markdown>

[![The overview](../assets/images/happyscreen/home.png){  loading=lazy }](../assets/images/happyscreen/home.png)
[![Temperatures with a graph](../assets/images/happyscreen/temperatures.png){  loading=lazy }](../assets/images/happyscreen/temperatures.png)
[![The move pad](../assets/images/happyscreen/move.png){  loading=lazy }](../assets/images/happyscreen/move.png)

</div>

### Arrange it your way

Hold any widget to change the page. Drag a widget to move it, drag the blue dot
to resize it, tap the cross to remove it, and tap an empty spot to add one.
**Done** saves it.

[![Editing the home screen: crosses to remove widgets and blue dots to resize them](../assets/images/happyscreen/home-edit.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/home-edit.png)

**Settings**, **Home** has the same, with the order of the sidebar's buttons and
a way back to the original home screen.

## Notifications

The bell at the top right of the home screen has an **orange dot** when something is
new. Tap it for the list:

- **Klipper's and Kalico's own warnings**, such as an old option in the config or a board
  that needs new firmware. They stay until they are fixed.
- **The last errors and warnings**, with a plain explanation where there is one. The bin
  clears these.

[![The notifications with two warnings of Kalico](../assets/images/happyscreen/notifications.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/notifications.png)

## Files

Files show their picture, material, print time and weight, and how the last print of
each one went. Sort them by date or name, or search. A [USB drive](../reference/printer-features/usb-drive.md)
gets its own tab.

<div class="oc-shots" markdown>

[![The file list with previews and marks for the last print](../assets/images/happyscreen/files.png){  loading=lazy }](../assets/images/happyscreen/files.png)
[![A file's details with Print and Delete](../assets/images/happyscreen/file.png){  loading=lazy }](../assets/images/happyscreen/file.png)

</div>

If the printer has several tools or lanes, a sheet shows which spool each tool will
use before the print starts, and warns about a wrong material or too little
filament.

## While it prints

The sidebar shows the progress on every page. The print page has the picture,
the time left, the layer, temperatures and speed.

<div class="oc-shots" markdown>

[![The home screen during a print](../assets/images/happyscreen/home-printing.png){  loading=lazy }](../assets/images/happyscreen/home-printing.png)
[![The print page](../assets/images/happyscreen/printing.png){  loading=lazy }](../assets/images/happyscreen/printing.png)

</div>

- **Fine Tune** changes speed, flow, Z offset and pressure advance.
- **Objects** skips a part that failed. Tap it on the picture of the bed.
- **Pause** and **Cancel** ask Klipper to run its own macros.

## Print history

**Settings**, **Prints**, **Print history** lists every print with its result, date,
time and filament. Filter it by finished or not finished, and tap a print for its
details or to print it again.

[![The print history with filters for all, finished and not finished](../assets/images/happyscreen/history.png){ .oc-shot loading=lazy }](../assets/images/happyscreen/history.png)
