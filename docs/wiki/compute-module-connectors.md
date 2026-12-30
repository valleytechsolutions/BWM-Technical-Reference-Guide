# Compute module connectors and schematics

First Edition / 2026 · Digital collection 2026.12.19

## Choose the module before the carrier

Begin with the exact module revision. Check pin 1, connector name, side of the board and supply references in the manufacturer drawing. A similar outline does not guarantee carrier compatibility. The contact tables cover 8,104 positions across 41 listings, including 48 non-contact key positions. Use the model and revision printed on your board. Contact indexes follow document numbering unless an underside or top view is identified. Unspecified positions remain unresolved.

[Module directory and revision notes](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/COMPUTE-MODULES.md) · [Contact assignments](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/compute-module-contacts.csv)

## Land IDs and module edges

Look up LM7 by its full land ID. Page 15 explains why PCIe lane numbers in the pad workbook differ from the schematic. For AIM7 use the 260-position CON2 table for the module and the 40-pin drawing for the carrier. Leave HPD 96 and backup 235 unresolved until the electrical levels are confirmed.

[Banana Pi BPI-LM7](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-bpi-lm7) · [Banana Pi BPI-AIM7](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7) · [Banana Pi BPI-CM7s](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7s)

## Particle and Olimex

On the Particle M.2 modules, positions 24–31 form the notch. Leave the SIM contacts open. Check boot-sensitive pins on the M-SoM. Olimex AM3352-SOM Rev C shares UART0 with GPIO1. Check LCD boot straps before driving pins during reset.

[Particle B-SoM B504e](https://valleytech-black-wire-guide.pages.dev/?board=particle-b504e) · [Particle M-SoM M635e](https://valleytech-black-wire-guide.pages.dev/?board=particle-m635e) · [Particle E404X cellular module](https://valleytech-black-wire-guide.pages.dev/?board=particle-e404x) · [Particle P2 Wi-Fi module](https://valleytech-black-wire-guide.pages.dev/?board=particle-p2) · [Olimex AM3352-SOM](https://valleytech-black-wire-guide.pages.dev/?board=olimex-am3352-som)

## Board headers and edge pads

On LicheeRV Nano, hold USB-C down with components facing you. J1–J14 run down the left edge and J15–J28 down the right. On BPI-R4 Lite, leave CN1 pin 14 undriven at reset. On BPI-RV2, check which J3 links are populated. For Orange Pi, read the exact board name and connector ID first.

[Sipeed LicheeRV Nano](https://valleytech-black-wire-guide.pages.dev/?board=sipeed-licheerv-nano) · [Banana Pi BPI-R4 Lite](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-lite) · [Banana Pi BPI-RV2](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-rv2) · [Orange Pi 800](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-800) · [Orange Pi 4G- IoT](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4g-iot)

## LattePanda Mu and Mu Ultra

Face the gold edge down. On the front, pin 1 is leftmost and the odd numbers increase to the right. Flip the board left to right for the back view. The even numbers run from 260 at left to 2 at right. Match the notch and use the workbook for the exact processor and BIOS configuration.

[LattePanda Mu](https://valleytech-black-wire-guide.pages.dev/?board=lattepanda-mu) · [LattePanda Mu Ultra](https://valleytech-black-wire-guide.pages.dev/?board=lattepanda-mu-ultra)

## When the connector looks familiar

The AI2N edge has 260 contacts. Check the option links at 94 and 98. On the Mars CM V1.01, the Lite and eMMC versions differ at SD links on sheet 8. SOQuartz CM1 contact 20 depends on an optional resistor. Orange Pi CM4 has eleven withheld assignments. Leave unresolved contacts unused.

[Banana Pi BPI-AI2N](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-ai2n) · [Milk-V Mars CM Lite](https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-lite) · [Milk-V Mars CM eMMC](https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-emmc) · [PINE64 SOQuartz](https://valleytech-black-wire-guide.pages.dev/?board=pine64-soquartz) · [Orange Pi CM4](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-cm4)

## Module pads and mounting contacts

On Seeed’s STM32MP157C, positions 71–74 are grounded anchors on the 70-contact connectors. The M0S symbol numbers 25 perimeter pads plus the antenna and exposed pads. Select M1 or M1W explicitly. Confirm the connector face against the original drawing.

[Seeed Studio SOM STM32MP157C](https://valleytech-black-wire-guide.pages.dev/?board=source-board-b4dea0da76a7bbd456) · [Sipeed M0S module](https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m0s-module) · [Sipeed Maix M1 / M1W modules](https://valleytech-black-wire-guide.pages.dev/?board=sipeed-maix-m1-m1w)

## Seeed Studio reComputer RK3576 Module

Select the product sheet by memory and storage. The 200 module contacts are J56 and J58 in the V1.0 schematic, page 20. Compare them with J19 and J18 on page 12 of the separate carrier schematic. The development kit’s 40-pin header has its own map.

[Module, three SKUs](https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-recomputer-rk3576-module) · [Development kit](https://valleytech-black-wire-guide.pages.dev/?board=source-board-769f4e73d34427714a)

## Compare the connectors

For BPI-CM5 Pro V1.1 use the new sheets. The old charts disagree on CN1 pin 51 and CN2 HDMI routing. Radxa CM4 and CM5 have additional connector assignments. Orange Pi CM5 starts at 1 on each connector. Check the source before assuming two signals can share a pin.

[BIGTREETECH CB1](https://valleytech-black-wire-guide.pages.dev/?board=bigtreetech-cb1) · [BIGTREETECH CB2](https://valleytech-black-wire-guide.pages.dev/?board=bigtreetech-cb2) · [Banana Pi BPI-CM5 Pro](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm5-pro) · [Banana Pi BPI-CM7](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7) · [Milk-V Mars CM Lite](https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-lite) · [Orange Pi CM5](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-cm5) · [PINE64 SOQuartz](https://valleytech-black-wire-guide.pages.dev/?board=pine64-soquartz) · [Radxa CM4](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4) · [Radxa CM5](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm5) · [Raspberry Pi Compute Module 4](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-compute-module-4) · [Raspberry Pi Compute Module 4S](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-4s) · [Raspberry Pi Compute Module 5](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-5)

## Check the evidence

The audit counts board datasheets and board schematics separately. Manuals, chip documents and carrier diagrams have their own scope. Some schematics are reduced. Confirm the revision and limits in the original document. These references have not been electrically tested.

[Documentation audit](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/DOCUMENTATION.md) · [Sources and review notes](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.17.json) · [Document review and replacement links](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.18.json) · [SBC header and pad index](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-contacts.csv) · [Module and SBC document evidence](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.19.json)

[Read the public wiki](https://valleytech-black-wire-guide.pages.dev/wiki/compute-module-connectors/) · [Open the guide](https://valleytech-black-wire-guide.pages.dev/)
