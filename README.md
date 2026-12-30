<a href="https://valleytech-black-wire-guide.pages.dev/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/tour/black-wire.png"><img src="docs/tour/black-wire.gif" alt="The Black Wire Maker’s Technical Reference Guide, First Edition 2026, by Valleytech Solutions" width="100%"></picture></a>

<p align="center"><strong><a href="https://valleytech-black-wire-guide.pages.dev/">Open web guide</a>　·　<a href="https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest">Download desktop app</a>　·　<a href="https://github.com/valleytechsolutions/black-wire-pinouts">Browse pinouts</a>　·　<a href="https://valleytech-black-wire-guide.pages.dev/wiki/">Read the wiki</a></strong></p>

Use **The Black Wire Maker’s Technical Reference Guide** to find your board, read its pinout and trace a connection before you reach for a jumper. Open it in a browser or [install the desktop app](#install-the-desktop-app) and download the library for offline use.

## Find a pin on the CardputerZero

Search for **CardputerZero**, open the M5Stack record and zoom in on the 14-pin EXT socket. Match the viewing angle and PCB revision before counting pins. [Open this reference](https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputerzero)

<a href="https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputerzero"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/tour/search.png"><img src="docs/tour/search.gif" alt="Searching for CardputerZero, opening its GPIO reference, and enlarging the EXT connector to 150%." width="100%"></picture></a>

## Try a build

<table>
<tr>
<td width="50%" valign="top">
<a href="https://valleytech-black-wire-guide.pages.dev/?tab=planner&amp;host=pico-2-w&amp;module=bme280&amp;add=oled-091,adafruit-ds3231"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/tour/planner.png"><img src="docs/tour/planner.gif" alt="Four shared lines connect a Pico 2 W to a sensor, an OLED and a clock. Each line lights up in turn." width="100%"></picture></a>
<p><strong><a href="https://valleytech-black-wire-guide.pages.dev/?tab=planner&amp;host=pico-2-w&amp;module=bme280&amp;add=oled-091,adafruit-ds3231">Trace a shared I²C bus</a></strong><br>Select <strong>GP4 · SDA</strong> under Shared connections. Follow the data line to all three modules, then trace the clock on GP5.</p>
</td>
<td width="50%" valign="top">
<a href="https://valleytech-black-wire-guide.pages.dev/?tab=breadboard"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/tour/circuit.png"><img src="docs/tour/circuit.gif" alt="The breadboard simulator lights an LED and shows a voltage reading at D14." width="100%"></picture></a>
<p><strong><a href="https://valleytech-black-wire-guide.pages.dev/?tab=breadboard">Probe a simulated circuit</a></strong><br>Choose <strong>Load inserted LED</strong>, run the DC test and use <strong>Probe</strong> on D14 to see the simulated voltage.</p>
</td>
</tr>
</table>

[Open a four-module Pico project](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=bme280&add=oled-091,adafruit-ds3231,tel0157) · [Explore a six-module ESP32 project](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=cc1101-sma&add=ips-154,bme280,oled-091,adafruit-ds3231,tel0157) · [View still images](docs/tour/README.md)

These are planning tools. Check your exact hardware, available current and manufacturer documentation before powering a circuit. The wiring examples have not been bench tested.

## Install the desktop app

**Parrot OS on an Intel or AMD 64-bit laptop** — Use the [one-line install command](#parrot-os-one-line-install) to install the latest GitHub release and add **Black Wire Technical Reference Guide** to your desktop and Applications menu.

**Windows x64** — [Download and run Windows Setup](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/download/v0.20.1/Black-Wire-0.20.1-windows-x64-setup.exe), then open **Black Wire Technical Reference Guide** from the desktop or Start menu. Rerunning Setup restores a missing desktop shortcut. The installer is unsigned.

[Installer source](scripts/install-parrot.sh) · [Linux DEB, checksums and all release files](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest) · [Installation and offline use](docs/DOWNLOADS.md)

After installation, open **Updates & offline library** to download references or check for software updates. Windows x64 and Linux x64 packages are available. macOS has source build targets only. See the [download and verification guide](docs/DOWNLOADS.md).

## Parrot OS one-line install

On a 64-bit Intel or AMD laptop running Parrot OS, open a terminal as your normal desktop user and run this command.

```sh
bash -c 'setup=$(curl -fsSL https://raw.githubusercontent.com/valleytechsolutions/BWM-Technical-Reference-Guide/main/scripts/install-parrot.sh) && bash -c "$setup"'
```

## Explore the guide

**Web collection 2026.12.22** adds [Raspberry Pi underside pads, Radxa sockets and Banana Pi connectors](https://valleytech-black-wire-guide.pages.dev/wiki/compute-module-connectors/). Explore 26 new drawings covering 1,511 positions. [Compare 183 boards](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.md) or [open the printable PDF](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.pdf). The [desktop 0.20.1 installers](docs/RELEASE-0.20.1.md) include collection 2026.12.20.

[Compute module pin assignments and revision notes](https://valleytech-black-wire-guide.pages.dev/wiki/compute-module-connectors/) · [Board datasheets and schematic coverage](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/DOCUMENTATION.md)

<table>
<tr>
<td width="50%" valign="top">
<a href="https://valleytech-black-wire-guide.pages.dev/?tab=devices"><img src="docs/tour/devices.png" alt="Devices and IoT results for Cardputer, Flipper Zero and LILYGO devices." width="100%"></a>
<p><strong><a href="https://valleytech-black-wire-guide.pages.dev/?tab=devices">Devices &amp; IoT</a></strong><br>Browse handhelds and radios by manufacturer. Look for the coverage label on each card.</p>
</td>
<td width="50%" valign="top">
<a href="docs/wiki/power-desk.md"><img src="docs/tour/power.png" alt="Power Desk voltage chart with separate inputs, supply capacity and published results." width="100%"></a>
<p><strong><a href="docs/wiki/power-desk.md">Power Desk</a></strong><br>Compare input requirements with published measurements. Each reading keeps its source and test conditions.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://valleytech-black-wire-guide.pages.dev/?tab=planner&amp;host=esp-mosaico-v1-2&amp;h2=mosaico-camera-v1-4&amp;h1=mosaico-interaction&amp;header=h1"><img src="docs/tour/mosaico.png" alt="Rear header positions on ESP-Mosaico V1.2 with an Interaction module on H1 and a camera on H2." width="100%"></a>
<p><strong><a href="https://valleytech-black-wire-guide.pages.dev/?tab=planner&amp;host=esp-mosaico-v1-2&amp;h2=mosaico-camera-v1-4&amp;h1=mosaico-interaction&amp;header=h1">ESP-Mosaico headers</a></strong><br>Compare both sockets from the rear. Select a contact to locate it on the header.</p>
</td>
<td width="50%" valign="top">
<a href="https://valleytech-black-wire-guide.pages.dev/?tab=wiring&amp;guide=ethernet-t568"><img src="docs/tour/ethernet.png" alt="RJ45 T568A and T568B color assignments side by side." width="100%"></a>
<p><strong><a href="https://valleytech-black-wire-guide.pages.dev/?tab=wiring&amp;guide=ethernet-t568">Wiring &amp; protocols</a></strong><br>Compare T568A and T568B by contact number. The wiring desk also covers UART, SPI, CAN, JTAG and RFID.</p>
</td>
</tr>
</table>

**First Edition / 2026** · Web collection 2026.12.22 · 5,691 references · 2,468 pinout image entries · 1,058 maker listings. The [collection manifest](data/library-source.json) records the digital snapshot separately from the application version. The library includes partial references and shared diagrams. Use the [coverage report](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/PINOUT_COVERAGE.md) to see what still needs work.

<details>
<summary><strong>Wiring planner and expansion options</strong></summary>

## Wiring planner / 0.20.0

[Choose a board and module](https://valleytech-black-wire-guide.pages.dev/?tab=planner), then select **Add module** to combine up to six distinct modules on supported boards. Click a line to trace every branch. Follow the checklist, check peak current and save the complete diagram as an SVG.

Try a [Pico 2 W field station](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=bme280&add=oled-091,adafruit-ds3231,tel0157) or an [ESP32 with a radio, display and four more modules](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=cc1101-sma&add=ips-154,bme280,oled-091,adafruit-ds3231,tel0157).

**ESP-Mosaico** · Choose [CoreBoard V1.0](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-0&h2=mosaico-camera-v1-2) or [CoreBoard V1.2](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-2&h2=mosaico-camera-v1-4&h1=mosaico-interaction&header=h1). Assign each expansion separately. Cameras require H2. The Interaction module fits either socket. Six additional driver references show documented signals and leave unverified contacts unknown.

Search 226 conventional hosts and 115 modules alongside the two Mosaico revisions. **Compatible modules only** accounts for the rest of the project. Signals use 3.3 V. For the two Cardputer models, the only supported connection uses 5VOUT for the regulated Waveshare 14657 OLED supply. Check the linked manufacturer sources and your connector orientation before applying power. The plans have not been bench tested. [Read the wiring planner notes](docs/RELEASE-0.20.0.md).

</details>

<details>
<summary><strong>Breadboard controls, device editing and simulation limits</strong></summary>

## Breadboard & device maker

Open **Breadboard maker** in the sidebar, or choose **Add to breadboard** from a board or module reference. Place supplies, resistors, LEDs, diodes, capacitors, switches, push buttons, potentiometers, transistors and buzzers; click two terminals to wire them together. Each breadboard connects A–E and F–J separately in each column. Choose a mini (17-column, no rails), half (30-column) or full-size (63-column) board, split its power rails at the middle, and add up to four boards to one circuit. Drag component headers to arrange your circuit; placement alone does not connect a terminal.

**Insert parts directly:** select a part, choose **Insert into breadboard**, then choose its holes. Two-lead parts take any two holes; potentiometers, transistors, push buttons and packaged devices follow their footprint from pin 1, with a preview and **R** to rotate. The leads join the board’s electrical strips without extra jumpers. Drag inserted parts or use arrow keys to move by holes; **Move leads** chooses a different orientation, and **Lift from breadboard** returns the part to the workspace. Copper outlines identify occupied holes. **Load inserted LED** gives you a complete three-part circuit with four jumper wires; **Load transistor switch** lights an LED only while you hold a push button.

**Make your own devices:** the **Device maker** tab edits a custom or catalog device: paste terminal labels in pin order, assign roles (power, ground, GPIO, bus…), choose a breadboard package, and optionally enter its voltage range and current draw. The DC test then draws that current and flags supply voltage outside your range or overdriven inputs; the build guide flags reversed power and VCC–GND shorts. Save it to **My devices** to reuse it in any circuit, or export the library as JSON. Roles and limits are the values you enter, not inferred datasheets.

**Load LED example → Run DC test** starts a working circuit. Change resistor or supply values, toggle the switch, and use **Probe** to inspect node voltages. The test estimates steady DC currents and flags supply shorts, excessive LED current, reverse LED polarity and resistor dissipation above the example rating.

Catalog boards, sensors and displays are available as **wiring references**, showing their original reference artwork where available. Edit terminal labels and place contacts on that artwork; unplaced terminals retain a logical layout. Rotation and duplication preserve terminal identities, and attached wires follow components. They do not yet simulate firmware, GPIO, sensors or communication protocols. The DC model uses ideal connections and supplies plus simplified LEDs, diodes and transistors; capacitors are treated as fully charged. It does not certify a physical build.

Use **Projects** to keep up to 50 separate local circuits, reopen builds, save copies, and delete individual projects. New circuits, examples and imports preserve your existing builds. Version 1 and 2 circuit files upgrade automatically to version 3, which preserves inserted lead connections. The original legacy single-circuit save remains untouched. The breadboard's **Export / Import** controls use JSON files separately from the About-page bookmark/measurement backup. Editing supports undo/redo within the current project session. [Workbench instructions](docs/WORKBENCH.md#breadboard-maker).

**Shape the wiring:** double-click a wire to add a bend, drag bend handles, label a wire, or reconnect either endpoint. Select a connection to highlight its breadboard net. Pan, zoom, expanded workspace, connection lists and a parts list help with larger builds.

**Measure and build:** use **Multimeter** for two-lead DC voltage measurements and direct-path continuity checks. The **Build guide** groups your parts, flags shared holes and bypassed components, and saves a per-wire assembly checklist and notes. Download a self-contained HTML build sheet with a vector layout and exact terminal-to-terminal instructions; open it to print or save as PDF. Catalog devices remain wiring references, not simulated firmware.

**Try a complete adjustable build:** load the **dimmer example**, run the DC test, select the potentiometer and move **Wiper position**. Its two resistive track segments and the LED load are solved together, so the displayed current and LED brightness respond to the actual connections. This generic analog model does not run microcontroller firmware.

</details>

<details>
<summary><strong>Desktop packages and offline updates</strong></summary>

## Download and open

Use the [desktop installation instructions](#install-the-desktop-app) or [download the latest GitHub release](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest). For original images and PDFs without the application, use the [collection downloads](https://github.com/valleytechsolutions/black-wire-pinouts/releases/latest).

| Platform | Package |
|---|---|
| Windows x64 | Single setup EXE. Unsigned; operating-system reputation warnings remain possible. |
| Linux x64 | DEB for Ubuntu/Debian desktops. See release reports for tested environments. |
| macOS Intel / Apple Silicon | Source/build targets remain available; no new verified Mac binary is included. |

Install once, then use **Updates & offline library** for software updates and the complete offline collection. There are no separate library ZIP parts to place beside Windows setup. Bookmarks, measurements and downloaded references persist across updates. [Instructions, checksums and requirements](docs/DOWNLOADS.md).

</details>

## Two repositories, one field guide

- **[Black Wire pinouts](https://github.com/valleytechsolutions/black-wire-pinouts)** holds the original files, [board index](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/BROWSE.md), [pin sheets](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/PIN-SHEETS.md) and per-file attribution.
- **[This repository](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide)** holds the app, power profiles, workbench tools, documentation and packaging. The build imports a pinned snapshot of the collection.

[Valleytech store guide](https://valleytechsolutions.tech/pages/bwm-technical-reference-guide) · [Website integration](docs/WEBSITE.md) · [Build the app](docs/BUILDING.md) · [Workbench](docs/WORKBENCH.md) · [Contribute](CONTRIBUTING.md) · [Maintenance](docs/MAINTENANCE.md)

<details>
<summary><strong>More screenshots from the collection</strong></summary>

[Inland ESP32](docs/screenshots/inland-reference.png) · [Teensy 4.1](docs/screenshots/pinout-viewer.png) · [LattePanda IOTA](docs/screenshots/lattepanda-reference.png) · [NanoPi NEO](docs/screenshots/nanopi-reference.png) · [Light mode](docs/screenshots/light-mode.png) · [Desktop updates](docs/screenshots/desktop-updates.png)

</details>

## Release history

See [release 0.20.0](docs/RELEASE-0.20.0.md) for the ESP-Mosaico expansion planner or [browse all releases](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases) for downloads and change notes.

<details>
<summary><strong>Earlier board additions and application updates</strong></summary>

## Cardputer Zero and GPIO headers / 0.16.25

101 distinct physical pinout drawings cover 98 listings across 9 manufacturers. These include 25 new Ebyte models, first physical maps for 39 existing listings and offline drawings for 33 previously online-only entries.

The new tables cover 1,474 positions. We added 6 model datasheet links to existing listings and 23 to new radio listings. Of 4,118 listings, 1,176 still need a physical pinout and 3,401 need a board or module datasheet. Some drawings cover only one connector.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/cardputer-zero-and-gpio-headers/).

## GPIO headers and board pads / 0.16.24

56 distinct drawings cover 49 listings across 5 manufacturers. This update adds the first physical pinout to 45 listings and corrects orientation on four M5Stack sheets.

These sheets document 2,203 positions including 36 on corrected drawings. We linked 136 distinct manufacturer datasheets for 155 listings. Of 4,093 listings, 1,215 still need a physical pinout and 3,405 need a board or module datasheet. Some drawings cover only one connector.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/gpio-headers-and-board-pads/).

## Exposed pads and expansion headers / 0.16.23

52 distinct physical pinout drawings cover 44 listings from 4 manufacturers. This closes 40 gaps and adds reverse-side views to 4 listings with existing pinouts.

The sheets identify 1,402 positions across 65 tables, counting each listing separately. The update links 22 manufacturer PDFs across 25 listings, including Seeed Studio product sheets and the Arduino Nesso N1 document listed as a datasheet and titled User Manual. Check SKU and region for variants. Of 4,093 listings, 1,260 still need a physical reference and 3,560 need a board or module datasheet. Cable diagrams remain supplementary.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/exposed-pads-and-expansion-headers/).

## GPIO headers and signal functions / 0.16.22

48 distinct physical pinout drawings cover 52 listings from 4 manufacturers. Find M5Stack expansion buses, Seeeduino headers, Waveshare solder pads and Espressif development kits by model. Check the labels marked reserved, shared or open before wiring.

The sheets identify 1,668 positions across 87 tables, counting each listing separately. Of 4,093 listings, 1,300 still need a physical reference and 3,585 need a board or module datasheet. Cable diagrams remain supplementary.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/gpio-headers-and-signal-functions/).

## Pin functions and connector layouts / 0.16.21

Find the board first. Device pinouts now take priority over cable diagrams. This update adds 138 distinct physical pinout drawings across 97 listings from Seeed Studio, M5Stack and Waveshare. Each Black Wire sheet is available offline.

The new sheets label 4,490 positions in 165 tables, counting shared drawings on each listing. Eight model datasheets cover nine Seeed Studio and Guition listings. The guide now keeps 223 cable and four-pin drawings as supporting references. That change puts 284 board and linked module listings back in the research queue. Across 4,093 listings, 1,352 still need a physical map and 3,585 need a board or module datasheet.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/pin-functions-and-connector-layouts/).

## Board layouts and pin labels / 0.16.20

This update gives 287 existing listings their first physical connector map in the guide. The 267 distinct physical pinout drawings are original Black Wire vector sheets, available offline. Some listings share a drawing and some boards have several connectors.

The update adds 818 connector tables with 9,781 labeled positions across the listings. It also links 44 model datasheets covering 47 Seeed Studio and Guition listings. Manuals, component sheets and schematics are tracked separately. There are 1,146 listings awaiting a physical diagram and 3,594 awaiting a board or module datasheet.

Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers.

The maker gallery now shows a shared Black Wire drawing once when both a module and its linked board include identical copies. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/board-layouts-and-pin-labels/).

## Connector maps and board manuals / 0.16.19

This update adds connector diagrams to 363 existing listings. The 336 distinct physical pinout drawings include 229 original Black Wire sheets available offline and 107 drawings or manual pages at manufacturer sites. Some boards and maker parts share the same drawing.

Find 335 additional connector tables with 3,009 contact positions across the listings. The 18 new datasheet links cover Seeed Studio and Sipeed products. Manuals and schematics are listed separately. There are 1,433 listings awaiting a physical diagram and 3,641 awaiting a board or module datasheet. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/connector-maps-and-board-manuals/).

## C5 recovery and header maps / 0.16.18

This update adds physical connector maps to 70 existing listings and introduces the GLYPH S3 Lucid and GLYPH S3 Motor Driver. The 76 distinct physical pinout drawings include 42 original Black Wire diagrams available offline and 34 drawings hosted by manufacturers. Find 34 FriendlyELEC header maps, 25 WeAct Studio models and Seeed Studio module and carrier connections.

Use the 54 tables accompanying these maps to look up 1,478 contact positions. Check the connector and revision on each sheet. One header does not cover a whole board. The guide now identifies board or module datasheets for 434 of 4,093 listings, up 43. Manuals, product briefs and chip datasheets are listed separately. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/c5-recovery-and-header-maps/).

## ESP32-S31 and C5 pinouts / 0.16.17

This update adds 23 listings and revises 21 others across ten brands. The 44 distinct physical pinout drawings include 14 original Black Wire sheets available offline and 30 diagrams hosted by manufacturers. Browse WeAct Studio, ESP32-S31 and ESP32-C5 boards alongside 16 RAKwireless WisBlock modules.

Search 815 positions across 49 connector tables. The WeAct ESP32-S31-A V1.0 sheet covers H1, H2 and H3. Some sheets cover one connector only. Check the scope beside each drawing. The guide now lists board or module datasheets for 391 of 4,091 entries. The links panel puts model documentation first and identifies chip datasheets separately. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/esp32-s31-and-c5-pinouts/).

## Motor drivers, sensors and development boards / 0.16.16

This update adds 111 listings across five brands and 109 distinct physical pinout drawings. Browse 53 RAKwireless WisBlock modules, 31 Pololu boards and carriers, 12 Adafruit breakouts, eight George Robotics boards and seven Pycom boards. Nine Adafruit drawings are included for offline use. The other 100 drawings open at the source.

Use **Pin sheet** on supported Adafruit and Pololu modules to search 212 connector positions across 35 rows and headers. The Romi 32U4 has separate AVR and Raspberry Pi views. Some manufacturers supply the same drawing for two models. Verify the model and revision in the linked documentation. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/motor-drivers-sensors-and-development-boards/).

## December 14 hardware pinouts / 0.16.15

This update adds 114 listings and revises three across 11 brands. The 116 distinct physical pinout drawings cover boards, accessories and individual connectors. Five Adafruit layouts are available offline. Another 113 references open on their publishers’ sites, including a supporting locator for the Banana Pi M2 Zero.

Select **Pin sheet** on a supported listing to enlarge labels and find a connector or signal. The seven Adafruit listings include searchable labels for 68 positions. Check orientation against the drawing and use the manufacturer’s documentation for electrical limits. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/december-14-hardware-pinouts/).

## December 13 GPIO pinouts / 0.16.14

This update adds 45 listings and revises 91 across 11 brands. It includes 140 distinct physical pinout drawings and one supporting location diagram. The offline library gains 90 Black Wire connector maps and seven Adafruit drawings. Another 44 references open on their publishers’ sites.

Select **Pin sheet** on a supported listing to enlarge the labels or search by wire color, signal or connector. The guide also makes 595 existing board transcriptions readable outside the breadboard tool. An entry number shows reading order. Use the source drawing to find pin 1 and confirm orientation. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/december-13-gpio-pinouts/).

## December 12 board pinouts / 0.16.13

This update adds 172 listings across 10 brands and revises the REYAX RYLR998 entry. It includes 168 distinct physical pinout drawings and nine supporting connector references. The offline library gains 24 original files. Another 154 references open on publisher and documentation sites. Search for Photon 2, Muon or Tachyon to open a Particle drawing. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/december-12-board-pinouts/).

## December 7 board pinouts / 0.16.12

21 new listings and 13 updated listings have references from 15 maker brands. The update includes 35 distinct physical pinout drawings. 30 references open at the original publisher or a documentation host. Six Seeed Studio drawings already in the offline library now identify the exposed pads on their matching XIAO display assemblies. The CoreP4X manual opens at its M5-Bus figure on PDF page 13. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/december-7-board-pinouts/).

## Recovered manufacturer pinouts / 0.16.11

43 new listings and 58 updated listings have references from 31 maker brands. The update includes 99 distinct physical pinout drawings. There are 15 original files available through the offline library. Additional references open at the manufacturer or its documentation host. Bundled PDF references with a page number open at the diagram. [Browse the update](https://valleytech-black-wire-guide.pages.dev/wiki/recovered-manufacturer-pinouts/).

## December GPIO references / 0.16.10

The December 3 scan added 17 listings and updated one existing listing. The entries include 16 distinct physical pinout drawings. 6 references are available offline and 12 open at their publishers. [Read the guide update](https://valleytech-black-wire-guide.pages.dev/wiki/december-gpio-references/).

## Wireless-Tag reference diagrams / 0.16.9

Collection 2026.11.5 adds 114 listings and expands 2 existing listings. The Wireless-Tag register links 83 distinct original files with physical pinouts and 28 supporting reference files across 62 board or device listings and 54 maker parts. [Open the model and revision register](https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.11.5/docs/EXPANSION-2026.11.5.md) · [Find the matching connector drawing](https://valleytech-black-wire-guide.pages.dev/wiki/wireless-tag-board-and-module-references/)

## November 29 board and module pinouts / 0.16.8

Collection **2026.11.4** adds 12 boards and 9 maker modules with **24 physical pinout diagrams** from six manufacturers. The three Wireless-Tag WT9932 TINY header maps are available offline. The other 21 drawings open at their publishers. The guide covers the two WeAct STM32G473 board shapes, the M5Stack Unit EncoderMotor Driver’s front and rear connector views, and the exact Adafruit breakout revisions. [Model and revision guide](docs/wiki/november-29-board-and-module-pinouts.md) · [Desktop release notes](docs/RELEASE-0.16.8.md)

## November 26 Tindie pinouts / 0.16.6

Collection **2026.11.3** adds 24 pinouts across 22 seller listings. Four originals are available offline and 20 open on the seller’s or designer’s site. Choose the matching HiiBot IoTs2 revision or Tall Dog carrier layout before using its drawing. [Model and revision guide](docs/wiki/tindie-pinouts-november-2026.md) · [Desktop release notes](docs/RELEASE-0.16.6.md)

## November 25 GPIO references / 0.16.5

Collection **2026.11.2** adds 40 board, device and module listings, identifies the earlier Seeed XIAO rear pads, and makes manufacturer-hosted GPIO diagrams searchable. [Revision and model guide](docs/wiki/november-25-gpio-pinouts.md) · [Validated Windows and Linux downloads](docs/RELEASE-0.16.5.md).

## November 3 update / desktop 0.16.4

**15 new listings, 3 updated listings and 33 references, including 9 physical pinout images.** Includes the November 7 **Cerberus by 463n7.io** physical-header pinout. Collection **2026.11.1** covers the reviewed November additions and documentation recovery. Windows setup and Linux DEB passed the native install/update matrix. [Release and validation](docs/RELEASE-0.16.4.md) · [What changed](docs/wiki/november-3-hardware-update.md) · [Downloads](docs/DOWNLOADS.md). First Edition / 2026 remains unchanged.

## October 30 update / desktop 0.16.3

**13 new listings · one board updated · 39 references · five physical pinout images.** ESP32-S31, Metro Hydra, Waveshare, M5Stack and LattePanda references are now in collection **2026.10.6**. The normal desktop release also includes the preceding 2026.10.5 additions. Windows setup and Linux DEB packages passed native installation and in-app update checks. [Release and validation](docs/RELEASE-0.16.3.md). [What changed](docs/wiki/october-30-hardware-update.md) · [Validated desktop downloads](docs/DOWNLOADS.md). First Edition / 2026 stays unchanged.

## October brand sweep / collection 2026.10.5

**16 board/device records · 16 maker records · 72 references · nine physical-pinout images.** Original maps and supporting documents retain separate scope labels. [What changed and what still needs review](docs/wiki/october-brand-sweep.md). These additions first shipped in browser version 0.16.2 and are now included in desktop 0.16.3. First Edition / 2026 is unchanged.

## Documentation recovery / 0.16.1

**Collection 2026.10.4:** 571 references added across 416 existing Waveshare, M5Stack and NodeMCU listings. Official manuals, schematics, physical maps and component datasheets retain separate scope labels. Large Nesso N1 images have efficient screen previews with originals preserved. [What changed and what is still missing](docs/wiki/vendor-documentation-recovery.md) · [Release validation](docs/RELEASE-0.16.1.md).

## C5 references and project support / 0.16.0

**Collection 2026.10.3:** 3 new records, 6 enriched records and 11 added references. The existing Waveshare C5 Pico and MINI-KIT pinouts were rechecked against current manufacturer files. The app adds a small, optional [Patreon support link](https://www.patreon.com/valleytechsolutions) in the sidebar and footer, with no third-party widget. [Reference review](docs/wiki/waveshare-c5-and-support.md) · [Release validation and platform status](docs/RELEASE-0.16.0.md). First Edition / 2026 remains unchanged.

## Vendor references / collection 2026.10.2

**10 new records · 124 enriched records · 232 added references · 159 sourced external pin-purpose rows.** Seeed, M5Stack, Waveshare, Arduino, Adafruit, DFRobot and Renesas are included, with discovery through DigiKey and Mouser. Fourteen added images are physical pinout references; schematics, function sheets and component labels keep their separate roles. [Coverage and remaining gaps](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/EXPANSION-2026.10.2.md) · [Read in the guide](docs/wiki/vendor-reference-update.md). First Edition / 2026 is unchanged. App 0.15.1 fixed overlapping reference-header actions on narrow screens; that fix is retained in 0.16.0.

## High Boy schematic / collection 2026.10.1

The guide now includes the user-supplied **High Boy V2_03 schematic dated September 29, 2026**, preserved as an eight-page PDF. The historical REV 2.2 MVP / ESP32-S3 labels remain separate. [Open the updated schematic](https://valleytech-black-wire-guide.pages.dev/?board=high-code-gpio-device-high-boy-production-version) · [Revision and source notes](docs/wiki/highboy-schematic.md).

This is a content update within First Edition / 2026. Existing desktop installers retain their bundled catalogs; no new installer is distributed for this update.

## New in 0.15.0

- **Breadboard maker:** combine catalog devices and basic components on mini, half or full-size breadboards (up to four per circuit, with optional split rails), connect terminals with wires, and insert parts directly into breadboard holes.
- **Device maker:** define your own modules and chips with terminal roles, a SIP/DIP/dual-row breadboard package and an optional power profile, then save them to **My devices** for reuse.
- **DC testing and measurements:** run LED, dimmer and transistor-switch examples with diodes, capacitors, push buttons, NPN/PNP transistors and active buzzers, change switches and potentiometers, inspect connected contacts, and measure voltage or continuity with the multimeter.
- **Save and assemble:** keep multiple local projects, undo edits, import/export circuit files, and download a printable build guide with lead positions, wiring checks and assembly checklists.
- [Breadboard instructions](docs/WORKBENCH.md#breadboard-maker) · [Release notes and validation status](docs/RELEASE-0.15.0.md). These features are retained in 0.16.0. See the current release notes for native package validation.

## Previous update / 0.14.0

- **One Windows installer**, plus Linux DEB packages. No separate library ZIP parts beside Windows setup.
- **Updates inside Black Wire:** check, download, then restart when ready. Saved boards, measurements and downloaded references survive updates.
- **A persistent offline library:** search and previews are included; original files download on demand or through Download offline library, with checksum verification and retry.
- [Installation and offline setup](docs/DOWNLOADS.md) · [Release notes and native validation](docs/RELEASE-0.14.0.md).

Windows packages remain unsigned. Users of 0.13 or earlier need this installer once to gain the updater. Download all originals inside the app before relying on complete offline access. No new verified macOS package is claimed.

![Desktop application updates and persistent offline library](docs/screenshots/desktop-updates.png)

## Previous update / 0.13.0

- Pinch, drag, double-tap, trackpad and keyboard controls for images and PDF pages, alongside the existing zoom buttons.
- 34 additional board/module records, 12 enriched records and 104 reference attachments across RAKwireless, Heltec, Elecrow, Seeed, H4M Pro, ESP32-MDK, Hat Labs, LOLIN and REYAX.
- Exact model/revision notes, 164 sourced pin-function rows and explicit documentation gaps. [Release notes and platform status](docs/RELEASE-0.13.0.md).

## Previous update / 0.12.0

Fifteen original connection guides cover RJ45 and telephone connectors, serial buses, debug interfaces and RFID/NFC, with SVG diagrams and matching wiki pages. [Wiring release notes](docs/RELEASE-0.12.0.md).

## Previous update / 0.11.0

- **HaleHound and Elechouse references:** 32 new listings, 106 reference attachments and 36 source-linked pin-purpose rows. Exact variants, original PDFs and unresolved source conflicts remain visible. [Coverage details](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/EXPANSION-2026.09.11.md).

- **A Black Wire brand theme:** red and black with a light royal-gold undertone across the app, the reference wiki, the 404 page and the share card. Red marks where you are, primary actions and pinout availability; gold carries labels, links and focus. Reference images and PDFs keep their original colors.
- **Reference-first pages:** each section opens with a plain title, a factual description and the collection figures instead of slogans and artwork. A wire underline, a faint Black Wire mark and a **BWM Reference** label identify every page.
- [Release notes](docs/RELEASE-0.11.0.md).

## Previous update / 0.10.0

- 67 Inland records with exact SKU/revision distinctions, original images and visible gaps.
- All 50 DFRobot MCU-category SKUs reviewed; additional TI, Microchip and Silicon Labs GPIO references.
- Independent offline-library ZIP parts, all checked before an existing Windows installation is changed.
- [Release notes and limitations](docs/RELEASE-0.10.0.md) · [Inland coverage](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/inland-coverage.json).

## Previous update / 0.9.0

- Faster repeated searches, correct chip/display-size matching and improved Unicode-dash handling.
- ESP-Mosaico, P4X, ELM11 Feather, Atum A3 Nano and CycloMod references, with exact scope and pre-release notes.
- Source-link availability shown beside documents; malformed imports, duplicate measurement IDs and a corrupt source image corrected.
- Diagrams open in view; expandable documentation and visible pre-release notes work on mobile too.
- [Audit results, performance measurements and remaining limits](docs/RELEASE-0.9.0.md).

![ESP-Mosaico connector reference in the refined viewer](docs/screenshots/mosaico-reference.png)

## Previous update / 0.8.0

- **Jetson, NanoPi and I/O boards:** 75 added listings, eight previously empty records populated, 114 new references and 15 physical pinout-image entries.
- **Documentation on every listing:** separate board datasheet, original website and visual-reference status. Manuals, schematics and chip datasheets retain their own labels. Missing documents remain explicit.
- **Better model search:** `RAK-13002` finds `RAK13002`; numeric suffixes still distinguish different models.
- **I/O & expansion browsing** and a new documentation wiki guide. [Release details and limits](docs/RELEASE-0.8.0.md).

![NanoPi NEO original pinout and linked manufacturer documentation](docs/screenshots/nanopi-reference.png)

## Previous update / 0.7.0

- **More manufacturer references:** 107 additional board/device listings, 229 reference entries and 15 linked maker records, including Adafruit, SparkFun, FPGA boards, H4M, LattePanda and Milk-V Mars.
- **SBC and FPGA shortcuts:** browse single-board computers together, then filter ARM, x86 or RISC-V. Mixed-architecture boards appear under either matching architecture.
- **Specifications close to the diagram:** visible links to manufacturer hardware documentation, with dedicated specs distinguished from general sources.
- **A new SBC wiki guide** and corrected model identities. [Release details and limits](docs/RELEASE-0.7.0.md).

![LattePanda IOTA GPIO reference with hardware documentation links](docs/screenshots/lattepanda-reference.png)

## Previous update / 0.6.1

- PDF touch scrolling, intrinsic page rotation, direct page selection and retry after a failed load. High zoom uses a bounded canvas allocation.
- Zoomed, rotated images keep all corners reachable; malformed saved measurements cannot crash the workbench or overwrite saved data.
- Two newly tracked SparkFun ESP32 models and eight source reference entries in collection **2026.09.6**. [Verification and remaining limits](docs/RELEASE-0.6.1.md).

## Introduced in 0.6.0

- **Dark mode by default:** warm charcoal, gold highlights and the official red Black Wire logo. Light mode uses a warm paper palette; your choice persists locally.
- **A redesigned workbench:** a circuit-inspired opening panel, consistent controls and readable dark viewers, tables and power tools. Reference images keep their original colors.
- **A public reference wiki:** eight practical guides and catalog directories for every current board and maker listing. The wiki works without JavaScript; directory filtering is an optional enhancement.
- **Better discovery:** useful titles and descriptions, canonical links, social previews and a sitemap. GitHub wiki pages and issue templates make corrections and contributions easier.
- **Useful edge-case fixes:** saved theme synchronization across tabs, a clear fallback when storage is blocked, and direct links to undocumented board records.

The current collection is **2026.09.13**: 2,703 board/device listings and 575 maker listings, including families and shared records. A physical source is not an independently approved all-pin reference. [Coverage audit](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/PINOUT_COVERAGE.md).

</details>

## Attribution and project status

Original board artwork belongs to its credited authors/manufacturers. This application does not claim ownership or grant new permissions over those references. See the collection's [per-asset ledger](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/attributions.csv) before reuse. **Original app code: [MIT](LICENSE)** — reuse and modify, including commercially, while retaining the copyright and permission notice. **Original guide material: CC BY 4.0** — reuse with attribution, a license link and a note of changes. See [license scope](LICENSING.md), [creator credit](NOTICE.md) and [privacy](PRIVACY.md). These licenses do not relicense manufacturer diagrams.

First Edition is a growing digital collection for a lasting maker reference. The public wiki is available; annual print editions are a future project, with separate completeness, rights and print-quality reviews.

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="public/brand/black-wire-red.png"><img src="docs/brand/black-wire.png" alt="Black Wire" width="54"></picture>　<img src="docs/brand/valleytech.png" alt="Valleytech Solutions" width="43"></p>

<p align="center">Created and curated by <strong>—your pal kal</strong> · <a href="https://www.youtube.com/@valleytechsolutions">@valleytechsolutions</a> · <a href="https://www.patreon.com/valleytechsolutions">Support the project</a></p>

Black Wire and Valleytech logos belong to their creator. Manufacturer names and trademarks identify the referenced hardware. Their appearance does not imply endorsement.
