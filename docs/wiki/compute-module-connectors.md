# Compute module connectors and schematics

First Edition / 2026 · Digital collection 2026.12.22

## Choose the module before the carrier

Begin with the exact module revision. Check pin 1, connector name, side of the board and supply references in the manufacturer drawing. A similar outline does not guarantee carrier compatibility. The tables list 9,388 positions across two files. The module file covers 8,404 positions on 42 listings, including 48 key positions without contacts. The single-board computer (SBC) file covers 984 header and pad positions on 31 listings. Use the model and revision printed on your board. Contact indexes follow document numbering unless an underside or top view is identified. Unspecified positions remain unresolved.

[Module directory and revision notes](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/COMPUTE-MODULES.md) · [Module positions](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/compute-module-contacts.csv) · [SBC headers and pads](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-contacts.csv)

## Compare board specifications

Start with the processor and memory, then follow the linked manufacturer table or manual to check the exact board revision. The comparison covers 183 listings across five brands, including 56 Banana Pi, 58 FriendlyELEC, 48 Orange Pi, 16 Radxa and 5 Raspberry Pi. A specification summary leaves the manufacturer datasheet requirement open.

[Compare the boards](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.md) · [Printable comparison PDF](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.pdf)

## Find the underside test points on a Raspberry Pi

Start with the printed board revision. On the Zero 1.3, orient the camera connector to the left. On the 3 Model B and B+, put Ethernet at the lower left. On the 4 Model B, put Ethernet at the upper left. Match the PP or TP number beside each pad. The sheets cover 56 selected points across these four boards. Keep external drive signals off the test points.

[Raspberry Pi Zero](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero) · [Raspberry Pi 3 Model B](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-rpi3-b) · [Raspberry Pi 3 Model B+](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-3-model-b) · [Raspberry Pi 4 Model B](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-4-model-b)

## Read the Radxa carrier sockets

Use the socket view with the module removed. Match the IO board revision and locate the marked corner before rotating the board as shown. For example, CM3 V1.3 connector J69 mates with U33A on the V1.33 carrier. Check both sides of the connection. A carrier may route a contact marked NC on the module.

[Radxa CM3](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm3) · [Radxa CM3I](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm3i) · [Radxa CM4](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4) · [Radxa CM5](https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm5)

## Check a Banana Pi header against its circuit

On the R4 Pro, use the WPS end to locate pin 1. On the RV2, J3 starts below J5. Check any links marked DNI before using UART or JTAG. On the M8, check contact 18 against the circuit. Its net label reads HD-PIN17.

[Banana Pi BPI-R4 Pro](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-pro) · [Banana Pi BPI-RV2](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-rv2) · [Banana Pi BPI-M8](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m8)

## Identify the socket before connecting a module

On R4 Lite and OpenWrt One, find the clipped corner and check the GND and 5V0 labels. The AN position has no connection on the documented standard builds. For VP10, select the drawing for the encoder, control inputs and outputs, debug port or power and motor block. Each VP10 drawing looks into the connector on the board. The mating plug face reverses left and right.

[Banana Pi BPI-R4 Lite](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-lite) · [OpenWrt One](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-openwrt-one) · [Banana Pi BPI-VP10](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-vp10)

## Check the evidence and remaining gaps

Collection 2026.12.22 adds 26 drawings covering 1,511 positions. The 195 references include 183 board specification links and 12 assembly or circuit documents. The drawings were checked against published sources. Physical testing remains open. The audit still needs 62 SBC schematics and 254 SBC datasheets, plus 22 module schematics and 31 module datasheets.

[Drawing sources and orientation](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/header-orientation-2026.12.22.json) · [Document reviews](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.22.json) · [Coverage by board](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-module-coverage.csv)

## Read the BPI-CM6 carrier from underneath

Match the underside of the BPI-CM6 IO carrier to the V1.0 placement drawing. The left socket CN1 starts at 1 and the middle socket CN2 starts at 101, both in the upper left. The lower socket CN6 starts at 201 in the upper right. Turn the carrier 90° counterclockwise to match the CN6 sheet. Check boot straps 210, 212, 216 and 218 before connecting a peripheral. These three drawings show the sockets on the carrier.

[Banana Pi BPI-CM6](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm6)

## Turn a Raspberry Pi Zero over

Match the microSD end and the square pin 1 pad on J8. Switch to the solder-side view when probing the back. The two columns trade places. Reserve positions 27 and 28 for HAT identification. The Zero 2 W also has a separate drawing for underside test points.

[Raspberry Pi Zero](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero) · [Raspberry Pi Zero W](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-w) · [Raspberry Pi Zero 2 W](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-2-w)

## Identify the Orange Pi header

On the Zero Plus and R1, point the Ethernet sockets down and locate the square pin 1 pad at the top left of the 26-pin header. The schematics call this CON4 and the wiki calls it CON3. On the Lite, look for CON3. On the 800, look into the rear panel with USB-C on the left. Pin 1 is at the upper left.

[Orange Pi Zero Plus](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero-plus) · [Orange Pi R1](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1) · [Orange Pi Lite](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-lite) · [Orange Pi 800](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-800)

## Check Orange Pi IoT supply rails

Use the sheet for the exact model. The 2G-IoT J23 drawing marks pin 1 as 2.8 V. Both 3G-IoT variants show VIO28_PMU on J2 pins 1 and 17. Check logic levels before powering a peripheral. On 4G-IoT, SDA2 and SCL2 share the HDMI path.

[Orange Pi 2G-IoT](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-2g-iot) · [Orange Pi 3G- IoT -A](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3g-iot-a) · [Orange Pi 3G- IoT -B](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3g-iot-b) · [Orange Pi 4G- IoT](https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4g-iot)

## Choose the matching source file

Collection 2026.12.21 adds 14 physical drawings and 32 document references. Check the M1S revision and the ODYSSEY X86J4125 part number before selecting a PDF. Jetson carrier drawings cover the named carrier. Distributor specification sheets are listed separately from manufacturer datasheets. The drawings were reviewed against source documents and have not been bench tested.

[Banana Pi BPI-M1S](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m1s) · [Seeed Studio ODYSSEY X86J4125](https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-x86j4125) · [Seeed Studio ODYSSEY STM32MP135D](https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-stm32mp135d) · [NVIDIA Jetson AGX Thor Developer Kit](https://valleytech-black-wire-guide.pages.dev/?board=nvidia-other-jetson-agx-thor-developer-kit) · [NVIDIA Jetson Orin Nano Developer Kit](https://valleytech-black-wire-guide.pages.dev/?board=nvidia-other-jetson-orin-nano-developer-kit)

## Find pin 1 on a Banana Pi

Hold the component side toward you. Turn the board until the expansion header is on the right. On these six sheets pin 1 is at the top of the inner column and pin 2 is beside it at the edge. Match the locator first. On the M2 Zero the microSD socket should be at the top. On the R64 the Ethernet ports should be at the top.

[Banana Pi BPI-M2 Zero](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-zero) · [Banana Pi BPI-R64](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r64) · [Banana Pi BPI-F3](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-f3) · [Banana Pi BPI-R3](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r3) · [Banana Pi BPI-R4](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4) · [Banana Pi BPI-M2C](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2c)

## Read the two faces of AIM7

Hold the gold edge at the bottom and match the key. CON2 on the ArmSoM AIM7 V1.2 runs from 1 to 259 in odd steps on the component side. Flip it left to right. The underside runs from 260 to 2 in even steps. The separate 40-pin drawing describes a carrier.

[Banana Pi BPI-AIM7](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7)

## Probe the Pi Zero 2 W underside

Hold the solder side toward you with the two header rows along the top. The 23 numbered points on this sheet are guide IDs. Read the pad name and the X and Y distances from the lower left. Internal supply pads are not general-purpose power inputs.

[Raspberry Pi Zero 2 W](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-2-w)

## Check the header and the circuit

The C200 V1.11 routes pin 26 to SPI0_CS1 despite the ADC label on the connector symbol. On Lichee Pi 4A carrier 51602 distinguish the top J2501 row from J2500 beneath it and check I/O levels. For the Duo Module 01 EVB check J7 pin 8 before reset. Longan Pi 3H uses USB-C at the top and pin 1 at the bottom of the inner column.

[Radxa C200](https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-c200) · [Sipeed Lichee Pi 4A](https://valleytech-black-wire-guide.pages.dev/?board=sipeed-lichee-pi-4a) · [Milk-V Duo Module 01 EVB](https://valleytech-black-wire-guide.pages.dev/?board=milk-v-other-sbc-duo-module-01-evb) · [Sipeed Longan Pi 3H](https://valleytech-black-wire-guide.pages.dev/?board=sipeed-longan-pi-3h)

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

[Documentation audit](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/DOCUMENTATION.md) · [Sources and review notes](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.17.json) · [Document review and replacement links](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.18.json) · [SBC header and pad index](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-contacts.csv) · [Module and SBC document evidence](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.19.json) · [SBC and module coverage by board](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-module-coverage.csv) · [Physical drawings and revision notes](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/COMPUTE-MODULES.md#physical-drawings) · [Board document reviews for 2026.12.20](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.20.json) · [Board document reviews for 2026.12.21](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.21.json)

[Read the public wiki](https://valleytech-black-wire-guide.pages.dev/wiki/compute-module-connectors/) · [Open the guide](https://valleytech-black-wire-guide.pages.dev/)
