// Original guide text. Evidence links supplement model-specific references.
export const articles = [
 {
  "slug": "compute-module-connectors",
  "title": "Compute module connectors and schematics",
  "description": "First Edition / 2026 · Digital collection 2026.12.22",
  "sections": [
    {
      "heading": "Choose the module before the carrier",
      "text": "Begin with the exact module revision. Check pin 1, connector name, side of the board and supply references in the manufacturer drawing. A similar outline does not guarantee carrier compatibility. The tables list 9,388 positions across two files. The module file covers 8,404 positions on 42 listings, including 48 key positions without contacts. The single-board computer (SBC) file covers 984 header and pad positions on 31 listings. Use the model and revision printed on your board. Contact indexes follow document numbering unless an underside or top view is identified. Unspecified positions remain unresolved.",
      "links": [
        [
          "Module directory and revision notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/COMPUTE-MODULES.md"
        ],
        [
          "Module positions",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/compute-module-contacts.csv"
        ],
        [
          "SBC headers and pads",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-contacts.csv"
        ]
      ]
    },
    {
      "heading": "Compare board specifications",
      "text": "Start with the processor and memory, then follow the linked manufacturer table or manual to check the exact board revision. The comparison covers 183 listings across five brands, including 56 Banana Pi, 58 FriendlyELEC, 48 Orange Pi, 16 Radxa and 5 Raspberry Pi. A specification summary leaves the manufacturer datasheet requirement open.",
      "links": [
        [
          "Compare the boards",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.md"
        ],
        [
          "Printable comparison PDF",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/BOARD-SPECIFICATIONS.pdf"
        ]
      ]
    },
    {
      "heading": "Find the underside test points on a Raspberry Pi",
      "text": "Start with the printed board revision. On the Zero 1.3, orient the camera connector to the left. On the 3 Model B and B+, put Ethernet at the lower left. On the 4 Model B, put Ethernet at the upper left. Match the PP or TP number beside each pad. The sheets cover 56 selected points across these four boards. Keep external drive signals off the test points.",
      "links": [
        [
          "Raspberry Pi Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero"
        ],
        [
          "Raspberry Pi 3 Model B",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-rpi3-b"
        ],
        [
          "Raspberry Pi 3 Model B+",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-3-model-b"
        ],
        [
          "Raspberry Pi 4 Model B",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-4-model-b"
        ]
      ]
    },
    {
      "heading": "Read the Radxa carrier sockets",
      "text": "Use the socket view with the module removed. Match the IO board revision and locate the marked corner before rotating the board as shown. For example, CM3 V1.3 connector J69 mates with U33A on the V1.33 carrier. Check both sides of the connection. A carrier may route a contact marked NC on the module.",
      "links": [
        [
          "Radxa CM3",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm3"
        ],
        [
          "Radxa CM3I",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm3i"
        ],
        [
          "Radxa CM4",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4"
        ],
        [
          "Radxa CM5",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm5"
        ]
      ]
    },
    {
      "heading": "Check a Banana Pi header against its circuit",
      "text": "On the R4 Pro, use the WPS end to locate pin 1. On the RV2, J3 starts below J5. Check any links marked DNI before using UART or JTAG. On the M8, check contact 18 against the circuit. Its net label reads HD-PIN17.",
      "links": [
        [
          "Banana Pi BPI-R4 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-pro"
        ],
        [
          "Banana Pi BPI-RV2",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-rv2"
        ],
        [
          "Banana Pi BPI-M8",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m8"
        ]
      ]
    },
    {
      "heading": "Identify the socket before connecting a module",
      "text": "On R4 Lite and OpenWrt One, find the clipped corner and check the GND and 5V0 labels. The AN position has no connection on the documented standard builds. For VP10, select the drawing for the encoder, control inputs and outputs, debug port or power and motor block. Each VP10 drawing looks into the connector on the board. The mating plug face reverses left and right.",
      "links": [
        [
          "Banana Pi BPI-R4 Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-lite"
        ],
        [
          "OpenWrt One",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-openwrt-one"
        ],
        [
          "Banana Pi BPI-VP10",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-vp10"
        ]
      ]
    },
    {
      "heading": "Check the evidence and remaining gaps",
      "text": "Collection 2026.12.22 adds 26 drawings covering 1,511 positions. The 195 references include 183 board specification links and 12 assembly or circuit documents. The drawings were checked against published sources. Physical testing remains open. The audit still needs 62 SBC schematics and 254 SBC datasheets, plus 22 module schematics and 31 module datasheets.",
      "links": [
        [
          "Drawing sources and orientation",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/header-orientation-2026.12.22.json"
        ],
        [
          "Document reviews",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.22.json"
        ],
        [
          "Coverage by board",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-module-coverage.csv"
        ]
      ]
    },
    {
      "heading": "Read the BPI-CM6 carrier from underneath",
      "text": "Match the underside of the BPI-CM6 IO carrier to the V1.0 placement drawing. The left socket CN1 starts at 1 and the middle socket CN2 starts at 101, both in the upper left. The lower socket CN6 starts at 201 in the upper right. Turn the carrier 90° counterclockwise to match the CN6 sheet. Check boot straps 210, 212, 216 and 218 before connecting a peripheral. These three drawings show the sockets on the carrier.",
      "links": [
        [
          "Banana Pi BPI-CM6",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm6"
        ]
      ]
    },
    {
      "heading": "Turn a Raspberry Pi Zero over",
      "text": "Match the microSD end and the square pin 1 pad on J8. Switch to the solder-side view when probing the back. The two columns trade places. Reserve positions 27 and 28 for HAT identification. The Zero 2 W also has a separate drawing for underside test points.",
      "links": [
        [
          "Raspberry Pi Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero"
        ],
        [
          "Raspberry Pi Zero W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-w"
        ],
        [
          "Raspberry Pi Zero 2 W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-2-w"
        ]
      ]
    },
    {
      "heading": "Identify the Orange Pi header",
      "text": "On the Zero Plus and R1, point the Ethernet sockets down and locate the square pin 1 pad at the top left of the 26-pin header. The schematics call this CON4 and the wiki calls it CON3. On the Lite, look for CON3. On the 800, look into the rear panel with USB-C on the left. Pin 1 is at the upper left.",
      "links": [
        [
          "Orange Pi Zero Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero-plus"
        ],
        [
          "Orange Pi R1",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1"
        ],
        [
          "Orange Pi Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-lite"
        ],
        [
          "Orange Pi 800",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-800"
        ]
      ]
    },
    {
      "heading": "Check Orange Pi IoT supply rails",
      "text": "Use the sheet for the exact model. The 2G-IoT J23 drawing marks pin 1 as 2.8 V. Both 3G-IoT variants show VIO28_PMU on J2 pins 1 and 17. Check logic levels before powering a peripheral. On 4G-IoT, SDA2 and SCL2 share the HDMI path.",
      "links": [
        [
          "Orange Pi 2G-IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-2g-iot"
        ],
        [
          "Orange Pi 3G- IoT -A",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3g-iot-a"
        ],
        [
          "Orange Pi 3G- IoT -B",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3g-iot-b"
        ],
        [
          "Orange Pi 4G- IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4g-iot"
        ]
      ]
    },
    {
      "heading": "Choose the matching source file",
      "text": "Collection 2026.12.21 adds 14 physical drawings and 32 document references. Check the M1S revision and the ODYSSEY X86J4125 part number before selecting a PDF. Jetson carrier drawings cover the named carrier. Distributor specification sheets are listed separately from manufacturer datasheets. The drawings were reviewed against source documents and have not been bench tested.",
      "links": [
        [
          "Banana Pi BPI-M1S",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m1s"
        ],
        [
          "Seeed Studio ODYSSEY X86J4125",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-x86j4125"
        ],
        [
          "Seeed Studio ODYSSEY STM32MP135D",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-stm32mp135d"
        ],
        [
          "NVIDIA Jetson AGX Thor Developer Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=nvidia-other-jetson-agx-thor-developer-kit"
        ],
        [
          "NVIDIA Jetson Orin Nano Developer Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=nvidia-other-jetson-orin-nano-developer-kit"
        ]
      ]
    },
    {
      "heading": "Find pin 1 on a Banana Pi",
      "text": "Hold the component side toward you. Turn the board until the expansion header is on the right. On these six sheets pin 1 is at the top of the inner column and pin 2 is beside it at the edge. Match the locator first. On the M2 Zero the microSD socket should be at the top. On the R64 the Ethernet ports should be at the top.",
      "links": [
        [
          "Banana Pi BPI-M2 Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-zero"
        ],
        [
          "Banana Pi BPI-R64",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r64"
        ],
        [
          "Banana Pi BPI-F3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-f3"
        ],
        [
          "Banana Pi BPI-R3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r3"
        ],
        [
          "Banana Pi BPI-R4",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4"
        ],
        [
          "Banana Pi BPI-M2C",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2c"
        ]
      ]
    },
    {
      "heading": "Read the two faces of AIM7",
      "text": "Hold the gold edge at the bottom and match the key. CON2 on the ArmSoM AIM7 V1.2 runs from 1 to 259 in odd steps on the component side. Flip it left to right. The underside runs from 260 to 2 in even steps. The separate 40-pin drawing describes a carrier.",
      "links": [
        [
          "Banana Pi BPI-AIM7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7"
        ]
      ]
    },
    {
      "heading": "Probe the Pi Zero 2 W underside",
      "text": "Hold the solder side toward you with the two header rows along the top. The 23 numbered points on this sheet are guide IDs. Read the pad name and the X and Y distances from the lower left. Internal supply pads are not general-purpose power inputs.",
      "links": [
        [
          "Raspberry Pi Zero 2 W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-2-w"
        ]
      ]
    },
    {
      "heading": "Check the header and the circuit",
      "text": "The C200 V1.11 routes pin 26 to SPI0_CS1 despite the ADC label on the connector symbol. On Lichee Pi 4A carrier 51602 distinguish the top J2501 row from J2500 beneath it and check I/O levels. For the Duo Module 01 EVB check J7 pin 8 before reset. Longan Pi 3H uses USB-C at the top and pin 1 at the bottom of the inner column.",
      "links": [
        [
          "Radxa C200",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-c200"
        ],
        [
          "Sipeed Lichee Pi 4A",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-lichee-pi-4a"
        ],
        [
          "Milk-V Duo Module 01 EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-other-sbc-duo-module-01-evb"
        ],
        [
          "Sipeed Longan Pi 3H",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-longan-pi-3h"
        ]
      ]
    },
    {
      "heading": "Land IDs and module edges",
      "text": "Look up LM7 by its full land ID. Page 15 explains why PCIe lane numbers in the pad workbook differ from the schematic. For AIM7 use the 260-position CON2 table for the module and the 40-pin drawing for the carrier. Leave HPD 96 and backup 235 unresolved until the electrical levels are confirmed.",
      "links": [
        [
          "Banana Pi BPI-LM7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-bpi-lm7"
        ],
        [
          "Banana Pi BPI-AIM7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7"
        ],
        [
          "Banana Pi BPI-CM7s",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7s"
        ]
      ]
    },
    {
      "heading": "Particle and Olimex",
      "text": "On the Particle M.2 modules, positions 24–31 form the notch. Leave the SIM contacts open. Check boot-sensitive pins on the M-SoM. Olimex AM3352-SOM Rev C shares UART0 with GPIO1. Check LCD boot straps before driving pins during reset.",
      "links": [
        [
          "Particle B-SoM B504e",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b504e"
        ],
        [
          "Particle M-SoM M635e",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-m635e"
        ],
        [
          "Particle E404X cellular module",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-e404x"
        ],
        [
          "Particle P2 Wi-Fi module",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-p2"
        ],
        [
          "Olimex AM3352-SOM",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-am3352-som"
        ]
      ]
    },
    {
      "heading": "Board headers and edge pads",
      "text": "On LicheeRV Nano, hold USB-C down with components facing you. J1–J14 run down the left edge and J15–J28 down the right. On BPI-R4 Lite, leave CN1 pin 14 undriven at reset. On BPI-RV2, check which J3 links are populated. For Orange Pi, read the exact board name and connector ID first.",
      "links": [
        [
          "Sipeed LicheeRV Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-licheerv-nano"
        ],
        [
          "Banana Pi BPI-R4 Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r4-lite"
        ],
        [
          "Banana Pi BPI-RV2",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-rv2"
        ],
        [
          "Orange Pi 800",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-800"
        ],
        [
          "Orange Pi 4G- IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4g-iot"
        ]
      ]
    },
    {
      "heading": "LattePanda Mu and Mu Ultra",
      "text": "Face the gold edge down. On the front, pin 1 is leftmost and the odd numbers increase to the right. Flip the board left to right for the back view. The even numbers run from 260 at left to 2 at right. Match the notch and use the workbook for the exact processor and BIOS configuration.",
      "links": [
        [
          "LattePanda Mu",
          "https://valleytech-black-wire-guide.pages.dev/?board=lattepanda-mu"
        ],
        [
          "LattePanda Mu Ultra",
          "https://valleytech-black-wire-guide.pages.dev/?board=lattepanda-mu-ultra"
        ]
      ]
    },
    {
      "heading": "When the connector looks familiar",
      "text": "The AI2N edge has 260 contacts. Check the option links at 94 and 98. On the Mars CM V1.01, the Lite and eMMC versions differ at SD links on sheet 8. SOQuartz CM1 contact 20 depends on an optional resistor. Orange Pi CM4 has eleven withheld assignments. Leave unresolved contacts unused.",
      "links": [
        [
          "Banana Pi BPI-AI2N",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-ai2n"
        ],
        [
          "Milk-V Mars CM Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-lite"
        ],
        [
          "Milk-V Mars CM eMMC",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-emmc"
        ],
        [
          "PINE64 SOQuartz",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-soquartz"
        ],
        [
          "Orange Pi CM4",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-cm4"
        ]
      ]
    },
    {
      "heading": "Module pads and mounting contacts",
      "text": "On Seeed’s STM32MP157C, positions 71–74 are grounded anchors on the 70-contact connectors. The M0S symbol numbers 25 perimeter pads plus the antenna and exposed pads. Select M1 or M1W explicitly. Confirm the connector face against the original drawing.",
      "links": [
        [
          "Seeed Studio SOM STM32MP157C",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b4dea0da76a7bbd456"
        ],
        [
          "Sipeed M0S module",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m0s-module"
        ],
        [
          "Sipeed Maix M1 / M1W modules",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-maix-m1-m1w"
        ]
      ]
    },
    {
      "heading": "Seeed Studio reComputer RK3576 Module",
      "text": "Select the product sheet by memory and storage. The 200 module contacts are J56 and J58 in the V1.0 schematic, page 20. Compare them with J19 and J18 on page 12 of the separate carrier schematic. The development kit’s 40-pin header has its own map.",
      "links": [
        [
          "Module, three SKUs",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-recomputer-rk3576-module"
        ],
        [
          "Development kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-769f4e73d34427714a"
        ]
      ]
    },
    {
      "heading": "Compare the connectors",
      "text": "For BPI-CM5 Pro V1.1 use the new sheets. The old charts disagree on CN1 pin 51 and CN2 HDMI routing. Radxa CM4 and CM5 have additional connector assignments. Orange Pi CM5 starts at 1 on each connector. Check the source before assuming two signals can share a pin.",
      "links": [
        [
          "BIGTREETECH CB1",
          "https://valleytech-black-wire-guide.pages.dev/?board=bigtreetech-cb1"
        ],
        [
          "BIGTREETECH CB2",
          "https://valleytech-black-wire-guide.pages.dev/?board=bigtreetech-cb2"
        ],
        [
          "Banana Pi BPI-CM5 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm5-pro"
        ],
        [
          "Banana Pi BPI-CM7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7"
        ],
        [
          "Milk-V Mars CM Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-mars-cm-lite"
        ],
        [
          "Orange Pi CM5",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-cm5"
        ],
        [
          "PINE64 SOQuartz",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-soquartz"
        ],
        [
          "Radxa CM4",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4"
        ],
        [
          "Radxa CM5",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm5"
        ],
        [
          "Raspberry Pi Compute Module 4",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-compute-module-4"
        ],
        [
          "Raspberry Pi Compute Module 4S",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-4s"
        ],
        [
          "Raspberry Pi Compute Module 5",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-5"
        ]
      ]
    },
    {
      "heading": "Check the evidence",
      "text": "The audit counts board datasheets and board schematics separately. Manuals, chip documents and carrier diagrams have their own scope. Some schematics are reduced. Confirm the revision and limits in the original document. These references have not been electrically tested.",
      "links": [
        [
          "Documentation audit",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/DOCUMENTATION.md"
        ],
        [
          "Sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.17.json"
        ],
        [
          "Document review and replacement links",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.18.json"
        ],
        [
          "SBC header and pad index",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-contacts.csv"
        ],
        [
          "Module and SBC document evidence",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.19.json"
        ],
        [
          "SBC and module coverage by board",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/sbc-module-coverage.csv"
        ],
        [
          "Physical drawings and revision notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/COMPUTE-MODULES.md#physical-drawings"
        ],
        [
          "Board document reviews for 2026.12.20",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.20.json"
        ],
        [
          "Board document reviews for 2026.12.21",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/module-documentation-2026.12.21.json"
        ]
      ]
    }
  ]
},
 {
  "slug": "cardputer-zero-and-gpio-headers",
  "title": "Cardputer Zero and GPIO headers",
  "description": "First Edition / 2026 · Digital collection 2026.12.16",
  "sections": [
    {
      "heading": "View a diagram in the guide",
      "text": "Both Adafruit QT Py ESP32-S3 memory variants now show the shared Adafruit sheet by DJDevon3. The guide also finds exact matches for 70 more listings in the existing library. For diagrams outside the library, choose View in guide. The viewer looks for a personal copy first. For supported hosts it then requests the original and verifies the file against the reviewed SHA-256. If the host blocks previews, select a permitted copy with Choose original file. Use Keep a personal copy offline to save it on this device. Clearing browser data can remove personal copies."
    },
    {
      "heading": "Read the connector labels",
      "text": "101 distinct physical pinout drawings cover 98 listings across 9 manufacturers. These include 25 new Ebyte models, first physical maps for 39 existing listings and offline drawings for 33 previously online-only entries. The new tables cover 1,474 positions. We added 6 model datasheet links to existing listings and 23 to new radio listings. Of 4,118 listings, 1,176 still need a physical pinout and 3,401 need a board or module datasheet. Some drawings cover only one connector.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.16/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.16/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.16/docs/EXPANSION-2026.12.16.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "On CardputerZero, look into the EXT socket with microSD on the right. The PinMap and JP3 schematic use different numbers for the same contacts. Keep 5VIN and switched 5VOUT separate. On the Cap CC1101, check the G5 and G6 labels against your revision and leave EXT 2 open. For Ebyte radios, match the exact suffix and the pin 1 mark before wiring.",
      "links": [
        [
          "See drawings and documentation",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.16/docs/EXPANSION-2026.12.16.md"
        ]
      ]
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "Adafruit QT Py ESP32-S3 4MB Flash/2MB PSRAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-qt-py-esp32-s3-4mb-flash-2mb-psram"
        ],
        [
          "Adafruit QT Py ESP32-S3 8MB Flash No PSRAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-qt-py-esp32-s3-8mb-flash-no-psram"
        ],
        [
          "Fruit Jam Touch Deck Rev A · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-fruit-jam-touch-deck-rev-a"
        ],
        [
          "MAX31856 Universal Thermocouple Amplifier Breakout · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-max31856-3263"
        ],
        [
          "MCP2222 Breakout · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-mcp2222-breakout-6559"
        ],
        [
          "SGP40 Air Quality Sensor Breakout · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sgp40-4829"
        ],
        [
          "SGP41 Multi-Pixel Gas Sensor Breakout · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sgp41-6455"
        ],
        [
          "VCNL4040 Proximity Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-vcnl4040-breakout"
        ],
        [
          "VL53L5CX Time-of-Flight Distance 8x8 Pixel Camera · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-vl53l5cx-6503"
        ]
      ]
    },
    {
      "heading": "Ebyte",
      "links": [
        [
          "E01-2G4M01S1B · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m01s1b"
        ],
        [
          "E01-2G4M13S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m13s"
        ],
        [
          "E01-2G4M20S1B · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m20s1b"
        ],
        [
          "E01-2G4M27D · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m27d"
        ],
        [
          "E01-2G4M27S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m27s"
        ],
        [
          "E01-2G4M27SX · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-2g4m27sx"
        ],
        [
          "E01-ML01D · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01d"
        ],
        [
          "E01-ML01DP4 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01dp4"
        ],
        [
          "E01-ML01DP5 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01dp5"
        ],
        [
          "E01-ML01IPX · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01ipx"
        ],
        [
          "E01-ML01S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01s"
        ],
        [
          "E01-ML01SP2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01sp2"
        ],
        [
          "E01-ML01SP4 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e01-ml01sp4"
        ],
        [
          "E07-400M10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-400m10s"
        ],
        [
          "E07-400MBL-01 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-400mbl-01"
        ],
        [
          "E07-400MM10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-400mm10s"
        ],
        [
          "E07-400T10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-400t10s"
        ],
        [
          "E07-433M20S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-433m20s"
        ],
        [
          "E07-868MS10 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-868ms10"
        ],
        [
          "E07-900M10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-900m10s"
        ],
        [
          "E07-900MBL-01 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-900mbl-01"
        ],
        [
          "E07-900MM10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-900mm10s"
        ],
        [
          "E07-900T10S · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-900t10s"
        ],
        [
          "E07-M1101D-SMA · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-m1101d-sma"
        ],
        [
          "E07-M1101D-TH · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=ebyte-e07-m1101d-th"
        ]
      ]
    },
    {
      "heading": "Elechouse",
      "links": [
        [
          "915MHz CC1101 Wireless Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elechouse-cc1101-915mhz"
        ]
      ]
    },
    {
      "heading": "Elecrow",
      "links": [
        [
          "nRF24L01+ PA + LNA Wireless Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-nrf24l01-pa-lna"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "AI Pyramid · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b5d19cbbec5a5c8ee7"
        ],
        [
          "AI Pyramid-Pro · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-ai-pyramid-pro"
        ],
        [
          "ATOM Matrix ESP32 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-atom-matrix-esp32"
        ],
        [
          "Atom JoyStick v1.1 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e79956a4c0b01a40b6"
        ],
        [
          "Atom Printer · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-atom-printer"
        ],
        [
          "AtomS3R-Ext · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-atoms3r-ext"
        ],
        [
          "AtomS3U · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-atoms3u"
        ],
        [
          "Atomic Stepmotor Base · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06fe25e5fc818123d1"
        ],
        [
          "Base LAN PoE v1.2 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-595c083ddc9277addb"
        ],
        [
          "Base26 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-78096def53a41357fa"
        ],
        [
          "Cap CC1101",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c9149fec7e585fb545"
        ],
        [
          "Capsule · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-capsule"
        ],
        [
          "CardputerZero",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputerzero"
        ],
        [
          "CoreMatrix · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-corematrix-c158"
        ],
        [
          "Demo Board-SHT30 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1be2470e4282a1d527"
        ],
        [
          "Dial - Smart Rotary Knob with Touch Screen",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-dial-smart-rotary-knob-with-touch-screen"
        ],
        [
          "Dial v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2e468ee183dfdf8945"
        ],
        [
          "DinMeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-78312b711a6be4a8c3"
        ],
        [
          "DinMeter v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-dinmeter-v1-1"
        ],
        [
          "ESP32 Basic Core IoT · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-esp32-basic-core-iot"
        ],
        [
          "Faces Bottom3 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b565ce3b072df52f79"
        ],
        [
          "Faces Calculator · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-calculator"
        ],
        [
          "Faces Calculator · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-faces-calculator"
        ],
        [
          "Faces Gamepad · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-gamepad"
        ],
        [
          "Faces Gamepad · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-faces-gamepad"
        ],
        [
          "Faces Joystick · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-joystick"
        ],
        [
          "Faces QWERTY · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-qwerty"
        ],
        [
          "Hat 8Servos · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-hat-8servos"
        ],
        [
          "Hat 8Servos · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-hat-8servos"
        ],
        [
          "Hat CBack Driver · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ee823cc0c739cc68a9"
        ],
        [
          "Hat NCIR · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3dd88ccd022a68d8c4"
        ],
        [
          "IoT Base Thermal Online CatM · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4387171815548b2ff4"
        ],
        [
          "LLM-8850 Card · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-df22717fc35261a7fc"
        ],
        [
          "LLM-8850 Kit · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7636669ce880cc63ca"
        ],
        [
          "M5Stack Din Meter w/ M5StampS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-din-meter-w-m5stamps3"
        ],
        [
          "M5Stamp S3 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stamp-s3"
        ],
        [
          "Module 4EncoderMotor · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-6e3dc9690edea8068a"
        ],
        [
          "Module COMMU · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-83e8ae5da6a0f34206"
        ],
        [
          "Module DCMotor · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-dcmotor"
        ],
        [
          "Module DCMotor · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-dcmotor"
        ],
        [
          "Module ExtPort For Core2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c560ffe2964a48351a"
        ],
        [
          "Module ExtPort For Core2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-c560ffe2964a48351a"
        ],
        [
          "Module GPS v2.0 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-gps-v2-0"
        ],
        [
          "Module GPS v2.0 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-gps-v2-0"
        ],
        [
          "Module GPS v2.1 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-44364c1110885a327e"
        ],
        [
          "Module Gateway H2 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-c6c79d67f42fa85245"
        ],
        [
          "Module Gateway H2 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c6c79d67f42fa85245"
        ],
        [
          "Module GoPlus · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-goplus"
        ],
        [
          "Module HMI · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-05507662d78ca9da33"
        ],
        [
          "Module LLM · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-llm"
        ],
        [
          "Module Plus · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-plus"
        ],
        [
          "Module13.2 LoRa-1262 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module13-2-lora-1262"
        ],
        [
          "Module13.2 PwrCAN · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module13-2-pwrcan"
        ],
        [
          "Module13.2 QRCode · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b9e9cca64dddf0e6aa"
        ],
        [
          "Module13.2 RCA · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-428d05b083fd4de67e"
        ],
        [
          "PaperColor · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-dcfd0558f06c475600"
        ],
        [
          "PaperS3 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7a09d81ba79e06acb2"
        ],
        [
          "StackChan",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4cc4250cd910efda18"
        ],
        [
          "StackChan Body",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5ecba9322a25331bc8"
        ],
        [
          "StackChan Core",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-stackchan-core"
        ],
        [
          "StamPLC AC · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-caaf0accdd6bf81861"
        ],
        [
          "StamPLC IO · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a59b6e38adee032109"
        ],
        [
          "Stamp ISP · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-252d28a0c9ecfb3277"
        ],
        [
          "Stamp LoRa-1262 I · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-lora-1262-i"
        ],
        [
          "Stamp LoRa-1262 I · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-stamp-lora-1262-i"
        ],
        [
          "Stamp LoRa-1262 IF · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-lora-1262-if"
        ],
        [
          "Stamp LoRa-1262 IF · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-stamp-lora-1262-if"
        ],
        [
          "Stamp LoRa-1262 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-lora-1262"
        ],
        [
          "Stamp LoRa-1262 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-stamp-lora-1262"
        ],
        [
          "Stamp PWR485 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-530769f84cc4ce6441"
        ],
        [
          "Stamp UWB F · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-uwb-f"
        ],
        [
          "Stamp UWB F · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-stamp-uwb-f"
        ],
        [
          "Stamp UWB · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-uwb"
        ],
        [
          "Stamp-AddOn C6 For P4 · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-stamp-addon-c6-for-p4"
        ],
        [
          "Stamp-C3 Mate · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-c3-mate"
        ],
        [
          "Stamp-C3U · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-c3u"
        ],
        [
          "Stamp-C5 DIP · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-c5-dip"
        ],
        [
          "Stamp-P4 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-p4"
        ],
        [
          "Stamp-S3 Mini DIP · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-s018-dip"
        ],
        [
          "Stamp-S3 Mini · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-s018"
        ],
        [
          "Stamp-S3 PIN1.27 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-s3-pin1-27"
        ],
        [
          "Stamp-S3 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-s3"
        ],
        [
          "Stamp-S3Bat DIP · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-stamp-s3bat-dip"
        ],
        [
          "StampFly · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5e4088c95cfe8d7990"
        ],
        [
          "Unit 4EncoderMotor Driver (U233) · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=m5stack-unit-4encodermotor-driver-u233"
        ],
        [
          "Unit 8Servos · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-aac83aba13e5a6ef0c"
        ],
        [
          "Unit 8Servos2-Chain · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-1236d859c33d2398ca"
        ],
        [
          "Unit 8Servos2-Chain · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1236d859c33d2398ca"
        ],
        [
          "Unit EncoderMotor Driver · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=m5stack-unit-encodermotor-driver-u232"
        ],
        [
          "Unit PoE CAM-W · Maker parts · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-f995d7ef19a31f3d9a"
        ],
        [
          "Xiaozhi Card Kit · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-xiaozhi-card-kit"
        ]
      ]
    },
    {
      "heading": "Pololu",
      "links": [
        [
          "ACS711KEXLT-31AB-T Current Sensor Carrier -31A to +31A · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2453-acs711kexlt-31ab-t"
        ],
        [
          "Carrier for Sharp/Socle GP2Y0A60SZLF Analog Distance Sensor, 3V · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2477-gp2y0a60szlf"
        ],
        [
          "Carrier for Sharp/Socle GP2Y0A60SZLF Analog Distance Sensor, 5V · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2475-gp2y0a60szlf"
        ],
        [
          "DRV8256E Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4038-drv8256e"
        ],
        [
          "DRV8256P Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4039-drv8256p"
        ],
        [
          "DRV8874 Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4035-drv8874"
        ],
        [
          "DRV8876 (QFN) Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4037-drv8876"
        ],
        [
          "DRV8876 Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4036-drv8876"
        ],
        [
          "MP6550 Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4733-mp6550"
        ],
        [
          "TB67H453FNG Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4971-tb67h453fng"
        ],
        [
          "TB67H453FTG (QFN) Single Brushed DC Motor Driver Carrier · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4972-tb67h453ftg"
        ],
        [
          "VL53L0X Time-of-Flight Distance Sensor Carrier with Voltage Regulator, 200cm Max · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2490-vl53l0x"
        ],
        [
          "VL6180X Time-of-Flight Distance Sensor Carrier with Voltage Regulator, 60cm max · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2489-vl6180x"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "A205E Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-898e4bd259b43937dd"
        ],
        [
          "A205E Mini PC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4b43a23fae89f9579e"
        ],
        [
          "BeagleBone Blue",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b98860e81260dea498"
        ],
        [
          "BeagleBone Green Eco",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1b9fbe6e6c74c97b22"
        ],
        [
          "IoT Button",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-da3e9881423f9b6dad"
        ],
        [
          "Jetson Mate",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-25890607e136c2f767"
        ],
        [
          "Robotics J601 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f4f10eb1386711951c"
        ],
        [
          "Wio Tracker L1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f5c6549cf76f5e412"
        ],
        [
          "Wio Tracker L1 E-Ink",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-976577678dfc4cebe8"
        ],
        [
          "reComputer Industrial J2011",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d07c7d9d8c8a3d8f38"
        ],
        [
          "reComputer RK3576 Module Dev Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-769f4e73d34427714a"
        ],
        [
          "reComputer RK3576-20",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4eeb492918be405a72"
        ],
        [
          "reComputer RK3576-30",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fd10e45093cc77bb26"
        ],
        [
          "reComputer Robotics J601",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-93aed86ced57dd734c"
        ],
        [
          "reServer J501",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7de6fd7504825d6327"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "2.13inch e-Paper HAT (C) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-9c3c662ef20d"
        ],
        [
          "4.3inch e-Paper UART Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-ca6ff85d88cc"
        ],
        [
          "Core4337",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core4337"
        ],
        [
          "DC5-36-TO-DC3V3-5 buck module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-power-e343809c3eab"
        ],
        [
          "ESP32-S3-POE-ETH-8DI-8DO",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-poe-eth-8di-8do"
        ],
        [
          "ESP32-S3-RS485-WLED",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-s3-rs485-wled"
        ],
        [
          "ESP32-S3-Touch-LCD-7C-BOX",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-7c-box"
        ],
        [
          "ESP32S3-TOUCH-LCD-2.8",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32s3-touch-lcd-2-8"
        ],
        [
          "EX-STM8-Q48A-105",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-ex-stm8-q48a-105"
        ],
        [
          "EX-STM8-Q64A-207",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-ex-stm8-q64a-207"
        ],
        [
          "JETSON-NANO-DEV-KIT · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-nano-dev-kit"
        ],
        [
          "JETSON-NANO-DEV-KIT-A · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-nano-dev-kit-a"
        ],
        [
          "JETSON-NANO-LITE-DEV-KIT · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-nano-lite-dev-kit"
        ],
        [
          "JETSON-ORIN-NX-16G-DEV-KIT · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-orin-nx-16g-dev-kit"
        ],
        [
          "JETSON-TX2-NX-DEV-KIT · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-tx2-nx-dev-kit"
        ],
        [
          "RP2350-LCD-0.85 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-lcd-0-85"
        ],
        [
          "Solar Power Manager · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-98e5f4b5a1d7"
        ],
        [
          "XNUCLEO-F030R8 · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xnucleo-f030r8"
        ],
        [
          "XNUCLEO-F103RB · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xnucleo-f103rb"
        ],
        [
          "XNUCLEO-F302R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xnucleo-f302r8"
        ],
        [
          "XNUCLEO-F401RE · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xnucleo-f401re"
        ],
        [
          "XNUCLEO-F411RE · documentation",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xnucleo-f411re"
        ]
      ]
    },
    {
      "heading": "WeAct Studio",
      "links": [
        [
          "CAN485DevBoardV1 ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-can485devboardv1-esp32"
        ],
        [
          "ESP32 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-core-board"
        ],
        [
          "ESP32-C6-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-a"
        ],
        [
          "ESP32C6-MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32c6-mini"
        ],
        [
          "ESP32H2-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32h2-a"
        ],
        [
          "ESP32S3-B",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32s3-b"
        ],
        [
          "ESP32S3-MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32s3-mini"
        ],
        [
          "USB2CANFD V2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=weact-studio-usb2canfd-v2"
        ],
        [
          "WeAct Studio ESP32-C6 N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-n4"
        ],
        [
          "WeAct Studio ESP32-C6 N8",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-n8"
        ]
      ]
    }
  ]
},
 {
  "slug": "gpio-headers-and-board-pads",
  "title": "GPIO headers and board pads",
  "description": "First Edition / 2026 · Digital collection 2026.12.15",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "56 distinct drawings cover 49 listings across 5 manufacturers. This update adds the first physical pinout to 45 listings and corrects orientation on four M5Stack sheets. These sheets document 2,203 positions including 36 on corrected drawings. We linked 136 distinct manufacturer datasheets for 155 listings. Of 4,093 listings, 1,215 still need a physical pinout and 3,405 need a board or module datasheet. Some drawings cover only one connector.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.15/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.15/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.15/docs/EXPANSION-2026.12.15.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "For Atom-Matrix and AtomS3, read the rear label with the USB-C edge down. Use the contact numbers on the JoyStick mating face. Seeed Studio sheets distinguish test pads from populated headers. Banana Pi tables put odd numbers on the left for reading. The underside can be mirrored. Locate the connector and its printed pin 1 before matching a signal. Leave disputed contacts open and check the exact PCB revision.",
      "links": [
        [
          "See drawings and documentation",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.15/docs/EXPANSION-2026.12.15.md"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-CM4",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm4"
        ],
        [
          "BPI-CM6",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm6"
        ],
        [
          "BPI-CM7s",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7s"
        ],
        [
          "BPI-Forge1",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-forge1"
        ],
        [
          "BPI-WiFi6 Router",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-wifi6-router"
        ]
      ]
    },
    {
      "heading": "FriendlyELEC",
      "links": [
        [
          "NanoPi Duo2 IoT-Box",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-duo2-iot-box"
        ],
        [
          "NanoPi R3S LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r3s-lts"
        ],
        [
          "Smart4418/6818SDK V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-smart4418-6818sdk-v2"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "Atom Hub Proto",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aa931d3d6bb37fa0e3"
        ],
        [
          "Atom JoyStick",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f498022d5cd12274a"
        ],
        [
          "Atom JoyStick v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e79956a4c0b01a40b6"
        ],
        [
          "Atom Mate",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cf4122c1d7809c7742"
        ],
        [
          "Atom Printer",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-atom-printer"
        ],
        [
          "Atom VoiceS3R",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1c1077044dcd101eba"
        ],
        [
          "Atom-Matrix",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-41f8fa131b3051248e"
        ],
        [
          "AtomS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-db00a56414b9489bd5"
        ],
        [
          "Atomic",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e238e5312b86803043"
        ],
        [
          "LLM630 Compute Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-other-sbc-llm630-compute-kit"
        ],
        [
          "Stamp Cat1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fce2e6219b7df281a8"
        ],
        [
          "Stamp PWR485",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-530769f84cc4ce6441"
        ],
        [
          "StampFly",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5e4088c95cfe8d7990"
        ],
        [
          "StampFly v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-00671040984b2260ab"
        ],
        [
          "Unit 8Servos",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aac83aba13e5a6ef0c"
        ],
        [
          "Unit 8Servos · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-aac83aba13e5a6ef0c"
        ],
        [
          "Unit 8Servos2-Chain",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1236d859c33d2398ca"
        ],
        [
          "Unit 8Servos2-Chain · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-1236d859c33d2398ca"
        ],
        [
          "Unit PoE CAM-W",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f995d7ef19a31f3d9a"
        ],
        [
          "Unit PoE CAM-W v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2477653d0c88e3be88"
        ],
        [
          "Unit PoE CAM-W v1.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-2477653d0c88e3be88"
        ],
        [
          "Unit PoE CAM-W · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-f995d7ef19a31f3d9a"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "1.47 inch LCD SPI Display · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-1-47-inch-lcd-spi-display"
        ],
        [
          "1.47 inch LCD SPI Display · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-1-47-inch-lcd-spi-display"
        ],
        [
          "1.69 inch LCD SPI Display · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-1-69-inch-lcd-spi-display"
        ],
        [
          "1.69 inch LCD SPI Display · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-1-69-inch-lcd-spi-display"
        ],
        [
          "2-Channel Wi-Fi AC Relay Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-237a8854b3461dfe7f"
        ],
        [
          "2.7inch Triple-Color E-Ink Shield for Arduino · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0125766f84e25cab16"
        ],
        [
          "24GHz mmWave for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9196615d93d4734b0d"
        ],
        [
          "2KM Long Range RF Link Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2e3986c06a4bd69eb2"
        ],
        [
          "3D Gesture Tracking Shield for Raspberry Pi (MGC3130) · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-3d-gesture-tracking-shield-for-raspberry-pi-mgc3130"
        ],
        [
          "3D Gesture Tracking Shield for Raspberry Pi (MGC3130) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-3d-gesture-tracking-shield-for-raspberry-pi-mgc3130"
        ],
        [
          "4-Channel 16-Bit ADC for Raspberry Pi (ADS1115) · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-4-channel-16-bit-adc-for-raspberry-pi-ads1115"
        ],
        [
          "4-Channel 16-Bit ADC for Raspberry Pi (ADS1115) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-4-channel-16-bit-adc-for-raspberry-pi-ads1115"
        ],
        [
          "4-Channel SPDT Relay HAT for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c30706f3dad957e401"
        ],
        [
          "6-Channel Wi-Fi Relay Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6e59abd77014f717d8"
        ],
        [
          "8-Channel 12-Bit ADC for Raspberry Pi (STM32F030) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-19fe0ec05e6e5bbd00"
        ],
        [
          "A203 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8a6ca60b3f21712d8a"
        ],
        [
          "A205 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-30302252fc47f679fc"
        ],
        [
          "A206 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ea5a9400b09023d4d4"
        ],
        [
          "A603 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3828a950e19fb1aa02"
        ],
        [
          "A607 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7e935064cf6e2ee755"
        ],
        [
          "AI Assistant (STM32N657) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-127efc76086a5f08cd"
        ],
        [
          "Arch BLE · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-arch-ble"
        ],
        [
          "Arduino Breakout for LinkIt Smart 7688 Duo · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2305dbb9fe7f16d9f2"
        ],
        [
          "Atom Node · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3a69c1ce6cc7bc4ff9"
        ],
        [
          "BeagleBone Blue · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b98860e81260dea498"
        ],
        [
          "BeagleBone Green Gateway · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-92925ce4377c66f0c9"
        ],
        [
          "BeagleBone Green HDMI Cape · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d39ab40c96b76009aa"
        ],
        [
          "BeagleBone Green Wireless · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-beaglebone-green-wireless"
        ],
        [
          "Breakout for LinkIt Smart 7688 V2.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-df48c497c5307de060"
        ],
        [
          "Bus Servo Driver Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a1072b0b8018f0fe99"
        ],
        [
          "CAN-BUS Shield V1.2 · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-can-bus-shield-v1-2"
        ],
        [
          "CAN-BUS Shield V1.2 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-can-bus-shield-v1-2"
        ],
        [
          "CAN-BUS Shield V2.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-82e0c9235720f8e4b0"
        ],
        [
          "COB LED Driver Board for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0779a1bafc1bf0d053"
        ],
        [
          "DS3231 High Accuracy RTC for Raspberry Pi · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-ds3231-high-accuracy-rtc-for-raspberry-pi"
        ],
        [
          "DS3231 High Accuracy RTC for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-ds3231-high-accuracy-rtc-for-raspberry-pi"
        ],
        [
          "DSO Nano V3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d7ae45564724234773"
        ],
        [
          "Edge Box RPi-200 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a9d27e11131283217b"
        ],
        [
          "Fubarino SD",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d220203c496d8c8dd6"
        ],
        [
          "GD32 RISC-V Dev Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-gd32-risc-v-dev-board"
        ],
        [
          "GPRS Shield V3.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-01b7475cdd9591c082"
        ],
        [
          "GPS Bee Kit · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-gps-bee-kit"
        ],
        [
          "GPS Bee Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-gps-bee-kit"
        ],
        [
          "Hercules Dual 15A 6-20V Motor Controller · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f779602767197be572"
        ],
        [
          "IoT Button for AWS · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-138969b01817b1e472"
        ],
        [
          "Jetson Mate · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-25890607e136c2f767"
        ],
        [
          "LED Driver Board for XIAO · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-led-driver-board-for-xiao"
        ],
        [
          "LED Driver Board for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-led-driver-board-for-xiao"
        ],
        [
          "LTE Cat 1 Pi HAT · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-lte-cat-1-pi-hat"
        ],
        [
          "LTE Cat 1 Pi HAT · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-lte-cat-1-pi-hat"
        ],
        [
          "LinkIt Smart 7688",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-14a0e935d969a8ead0"
        ],
        [
          "LinkIt Smart 7688 Duo",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-87d29f352fbd9321b8"
        ],
        [
          "LinkStar H68K V2 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fadff82abb37efa3ea"
        ],
        [
          "LinkStar H68K · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2a6f76cf24fa45181f"
        ],
        [
          "Lipo Rider Pro · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-edfaabdc714ee27cdb"
        ],
        [
          "LoRa-LoRaWAN Gateway Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0dcaac442f6ce018ea"
        ],
        [
          "MR60BHA2 60GHz mmWave Breathing and Heartbeat Detection Sensor Kit with XIAO ESP32C6 · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-6a46acf091548bef03"
        ],
        [
          "MR60BHA2 60GHz mmWave Breathing and Heartbeat Detection Sensor Kit with XIAO ESP32C6 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6a46acf091548bef03"
        ],
        [
          "Motor Shield V2.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e74acb5fa3062d1a14"
        ],
        [
          "NFC Shield V2.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ce826f8bec58242641"
        ],
        [
          "NPi i.MX6ULL Dev Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e899956e609c824cdd"
        ],
        [
          "ODYSSEY STM32MP135D · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-stm32mp135d"
        ],
        [
          "ODYSSEY STM32MP157C · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-stm32mp157c"
        ],
        [
          "RFbee V1.1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-rfbee-v1-1"
        ],
        [
          "RS-232 To TTL Converter (MAX3232IDR) · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-rs-232-to-ttl-converter-max3232idr"
        ],
        [
          "RS-232 To TTL Converter (MAX3232IDR) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-rs-232-to-ttl-converter-max3232idr"
        ],
        [
          "RS-485 Shield for Raspberry Pi · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-rs-485-shield-for-raspberry-pi"
        ],
        [
          "RS-485 Shield for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-rs-485-shield-for-raspberry-pi"
        ],
        [
          "RS485 Expansion Board for XIAO · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-rs485-expansion-board-for-xiao"
        ],
        [
          "RS485 Expansion Board for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-rs485-expansion-board-for-xiao"
        ],
        [
          "RS485 Vision AI Camera · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-rs485-vision-ai-camera"
        ],
        [
          "Rainbow Cube Kit - RGB 4x4x4 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ef2965a55971c4ecb5"
        ],
        [
          "Raspberry Pi 4G LTE HAT · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6b7476508f551376e7"
        ],
        [
          "Raspberry Pi Breakout Board V1.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-484fb596c42404bf51"
        ],
        [
          "RePhone Core 2G-AtmelSAMD21 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-rephone-core-2g-atmelsamd21"
        ],
        [
          "Relay Add On Module for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1efb48e63932be5801"
        ],
        [
          "Relay Shield V3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83e3ef9039a1017e79"
        ],
        [
          "SOM STM32MP157C · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b4dea0da76a7bbd456"
        ],
        [
          "Seeeduino Cloud · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f6083779010d881b32"
        ],
        [
          "Seeeduino Crypto (ATmega4809 ECC608) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f108aaa0da380f731b"
        ],
        [
          "Seeeduino Ethernet · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d961153f752c60f409"
        ],
        [
          "Seeeduino Lite · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fa2828bb33736dc422"
        ],
        [
          "Seeeduino LoRaWAN · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-08acbdc74782d9deda"
        ],
        [
          "Seeeduino Lotus Cortex-M0+ · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-lotus-cortex-m0"
        ],
        [
          "Seeeduino Mega · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3c45046ee247bf482f"
        ],
        [
          "Seeeduino Stalker V3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-841f15b713f34747aa"
        ],
        [
          "Seeeduino Stalker V3.1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-stalker-v3-1"
        ],
        [
          "Seeeduino V4.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-79da39109c298c1c4c"
        ],
        [
          "SenseCAP A1101 (LoRaWAN Vision AI Sensor) · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-09dd14dad4781f80a9"
        ],
        [
          "SenseCAP A1101 (LoRaWAN Vision AI Sensor) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-09dd14dad4781f80a9"
        ],
        [
          "SenseCAP Indicator D1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-sensecap-indicator-d1"
        ],
        [
          "SenseCAP Indicator D1L · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-sensecap-indicator-d1l"
        ],
        [
          "SenseCAP Indicator D1Pro · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-sensecap-indicator-d1pro"
        ],
        [
          "SenseCAP Indicator D1S · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-sensecap-indicator-d1s"
        ],
        [
          "Sound Event Detection Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9e4525fbacabe917ab"
        ],
        [
          "Spartan Edge Accelerator Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8663674c7e8620a6d6"
        ],
        [
          "TRMNL 7.5inch (OG) DIY Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e8913abb586f21436f"
        ],
        [
          "Tiny BLE · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-tiny-ble"
        ],
        [
          "USB To Uart 5V-3V3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06371a7dd03c1eeea5"
        ],
        [
          "WM1302 LoRaWAN Gateway Module · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-wm1302-lorawan-gateway-module"
        ],
        [
          "Wi-Fi HaLow Module for XIAO · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-wi-fi-halow-module-for-xiao"
        ],
        [
          "Wi-Fi HaLow Module for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-wi-fi-halow-module-for-xiao"
        ],
        [
          "Wio LTE Cat M1-NB-IoT Tracker",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5d61cf770f4b2e3207"
        ],
        [
          "Wio LTE Cat.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b97fc057797792a3c6"
        ],
        [
          "Wio Link · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-881e745251b7644609"
        ],
        [
          "Wio Lite MG126 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8bd6582e4235bc3775"
        ],
        [
          "Wio Lite RISC-V GD32VF103 with ESP8266 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1829d3f600c1767de9"
        ],
        [
          "Wio Lite W600 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-817835a4e7b98f45d8"
        ],
        [
          "Wio Node · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1d1d1bc4a94c83068b"
        ],
        [
          "Wio RP2040 Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-rp2040-wio-rp2040-module"
        ],
        [
          "Wio RP2040 mini Dev Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-rp2040-wio-rp2040-mini-dev-board"
        ],
        [
          "Wio Terminal Chassis - Battery (650mAh) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-51eb849298243e37e1"
        ],
        [
          "Wio Terminal LoRaWAN Chassis with Antenna-built-in LoRa-E5 and GNSS · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e480465de04274a647"
        ],
        [
          "Wio Tracker - GPS, BT3.0, GSM · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-37f9bdc8a14fc66753"
        ],
        [
          "Wio Tracker L1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f5c6549cf76f5e412"
        ],
        [
          "XIAO 0.96inch IPS Display (nRF52840) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-52ca232e284ac4b5e6"
        ],
        [
          "XIAO 1.47inch IPS Touch Display (ESP32S3) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a7c495d474ce74ef6d"
        ],
        [
          "XIAO 1.47inch IPS Touch Display (nRF52840) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1120ad25cf95f165f8"
        ],
        [
          "XIAO 7.5inch ePaper Panel · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-002270abd5db43ec4e"
        ],
        [
          "XIAO Debug Mate · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-xiao-debug-mate"
        ],
        [
          "XIAO Debug Mate · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-xiao-debug-mate"
        ],
        [
          "XIAO ESP32S3 & Wio-SX1262 Kit with 3D Printed Enclosure · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32s3-wio-sx1262-kit-with-3d-printed-enclosure"
        ],
        [
          "XIAO MG24 Sense · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-mg24-sense"
        ],
        [
          "XIAO MG24 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-mg24"
        ],
        [
          "XIAO MIDI Synthesizer · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-edc5342af766fe6ef7"
        ],
        [
          "XIAO RP2040 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-rp2040-xiao-rp2040"
        ],
        [
          "XIAO RP2350 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-rp2350-xiao-rp2350"
        ],
        [
          "XIAO SAMD21 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-samd21"
        ],
        [
          "XIAO W5500 Ethernet Adapter · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-933b042800cc892e4b"
        ],
        [
          "XIAO nRF52840 & Wio-SX1262 Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf52840-wio-sx1262-kit"
        ],
        [
          "XIAO nRF52840 Plus · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf52840-plus"
        ],
        [
          "XIAO nRF52840 Sense Plus · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf52840-sense-plus"
        ],
        [
          "XIAO nRF54L15 Sense · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf54l15-sense"
        ],
        [
          "XIAO nRF54L15 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf54l15"
        ],
        [
          "XIAO nRF54LM20A Sense · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf54lm20a-sense"
        ],
        [
          "Xadow - 3-Axis Digital Accelerometer (±400g) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-760407a57add0c79b9"
        ],
        [
          "Xadow - Audio · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3f1ebaab3d0ce223f5"
        ],
        [
          "Xadow - BLE · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d1f05dd33e46312345"
        ],
        [
          "Xadow - Barometer · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-456f84f8bad3aa3e68"
        ],
        [
          "Xadow - Basic Sensors · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-b559332bf40915efce"
        ],
        [
          "Xadow - Basic Sensors · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b559332bf40915efce"
        ],
        [
          "Xadow Wearable Kit for Edison · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9487d629d3d167d1c6"
        ],
        [
          "reComputer J1020 V1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-475453a94502db1013"
        ],
        [
          "reComputer J1020 V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1aac133918fc097d3f"
        ],
        [
          "reComputer J2011",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-158f8749acec6e9ad7"
        ],
        [
          "reServer X86 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-reserver-x86"
        ],
        [
          "reSpeaker 2-Mics Pi HAT · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b2d3dd8ee676eeb89f"
        ],
        [
          "reSpeaker 4-Mic Array for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b84e8a922e3a30cb4f"
        ],
        [
          "reSpeaker 4-Mic Linear Array Kit for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e9e6dfdd8e5811d456"
        ],
        [
          "reSpeaker 6-Mic Circular Array Kit for Raspberry Pi · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-df361a596271197c9d"
        ],
        [
          "reSpeaker Clip · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f9c8b22056aff7ee5d"
        ],
        [
          "reSpeaker Core V2.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ef3849c9841f7e80da"
        ],
        [
          "reSpeaker Core · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-respeaker-core"
        ],
        [
          "reSpeaker Flex Circular Mic Array · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aa6405f26a11fada29"
        ],
        [
          "reSpeaker Flex Linear Mic Array · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6cff07730366ff4b43"
        ],
        [
          "reSpeaker Lite · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-respeaker-lite"
        ],
        [
          "reSpeaker Lite · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-respeaker-lite"
        ],
        [
          "reSpeaker XVF3800 USB 4-Mic Array · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-respeaker-xvf3800-usb-4-mic-array"
        ],
        [
          "reSpeaker XVF3800 USB 4-Mic Array · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-respeaker-xvf3800-usb-4-mic-array"
        ],
        [
          "reTerminal D1001 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3fda0d79435e5e6385"
        ],
        [
          "reTerminal E1001 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-affe34611e23a71386"
        ],
        [
          "reTerminal E1003 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d95572958eb41df8dd"
        ],
        [
          "reTerminal E1004 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-reterminal-e1004"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "2.13inch Touch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-d604fc30b057"
        ],
        [
          "4.01inch e-Paper Module (F) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-01c68237b637"
        ],
        [
          "Core1106",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core1106"
        ],
        [
          "Core2530",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core2530"
        ],
        [
          "Core3566",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core3566"
        ],
        [
          "Core3566-kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core3566-kit"
        ],
        [
          "ESP32-S3-ePaper-3.97",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-epaper-3-97"
        ],
        [
          "NRF51822 Eval Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-nrf51822-eval-kit"
        ]
      ]
    }
  ]
},
 {
  "slug": "exposed-pads-and-expansion-headers",
  "title": "Exposed pads and expansion headers",
  "description": "First Edition / 2026 · Digital collection 2026.12.14",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "52 distinct physical pinout drawings cover 44 listings from 4 manufacturers. This closes 40 gaps and adds reverse-side views to 4 listings with existing pinouts. The sheets identify 1,402 positions across 65 tables, counting each listing separately. The update links 22 manufacturer PDFs across 25 listings, including Seeed Studio product sheets and the Arduino Nesso N1 document listed as a datasheet and titled User Manual. Check SKU and region for variants. Of 4,093 listings, 1,260 still need a physical reference and 3,560 need a board or module datasheet. Cable diagrams remain supplementary.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.14/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.14/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.14/docs/EXPANSION-2026.12.14.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "Use the M5Stack drawings to trace the Atom rear sockets, Stick headers and shared signals. Seeed Studio coverage includes XIAO Logger HAT and the large BitMaker edge pads. Waveshare coverage includes display boards and FPGA headers. A numbered table can describe connector order without showing a mating face. Leave uncertain contacts open. For Pico test pads, face the underside and keep USB at the top. The wireless models use the radio for LED control. For Compute Module 4, identify which connector you are viewing and align the corner numbers. For Compute Module Zero, match the marked edge and follow the direction of the numbers. Confirm the PCB revision, shared signals and voltage domain before wiring.",
      "links": [
        [
          "See drawings and documentation",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.14/docs/EXPANSION-2026.12.14.md"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "Arduino Nesso N1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a363aa4df93d30377d"
        ],
        [
          "Atom JoyStick",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f498022d5cd12274a"
        ],
        [
          "Atom JoyStick v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e79956a4c0b01a40b6"
        ],
        [
          "Atom-Matrix",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-41f8fa131b3051248e"
        ],
        [
          "AtomS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-db00a56414b9489bd5"
        ],
        [
          "Base DIN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-776cf248a085c91f5b"
        ],
        [
          "Base M5GO Bottom2 v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f7de86290aace08049"
        ],
        [
          "CoreInk",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-96cbaa9b0a7a27839f"
        ],
        [
          "M5GO-Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-m5go-lite"
        ],
        [
          "PowerHub",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6185da76f83b0f69dd"
        ],
        [
          "StamPLC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a88a1fadbe8a66e238"
        ],
        [
          "Stamp ISP",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-252d28a0c9ecfb3277"
        ],
        [
          "StickC-Plus SE",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-33e2cea8feb8e51971"
        ],
        [
          "StickS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-baa53577358800c353"
        ]
      ]
    },
    {
      "heading": "Raspberry Pi",
      "links": [
        [
          "Compute Module 4",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-compute-module-4"
        ],
        [
          "Compute Module Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-zero"
        ],
        [
          "Raspberry Pi Pico",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2040-pico"
        ],
        [
          "Raspberry Pi Pico 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2350-pico-2"
        ],
        [
          "Raspberry Pi Pico 2 W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2350-pico-2-w"
        ],
        [
          "Raspberry Pi Pico W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2040-pico-w"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "A203 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8a6ca60b3f21712d8a"
        ],
        [
          "BLE (Dual) Bee V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-ble-dual-bee-v1-0"
        ],
        [
          "BeagleBone Green Eco · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1b9fbe6e6c74c97b22"
        ],
        [
          "BeagleBone Green · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-be7cc52b09843da466"
        ],
        [
          "Bees Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-34081ad4dcf2c3133c"
        ],
        [
          "BitMaker",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1693a7d0c2aa221a4e"
        ],
        [
          "BitMaker Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c5feae5a57ba67f8a9"
        ],
        [
          "Bus Pirate V3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-072e30f9c1edcad3c6"
        ],
        [
          "Dual Gigabit Ethernet Carrier Board for Raspberry Pi CM4 · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-dual-gigabit-ethernet-carrier-board-for-raspberry-pi-cm4"
        ],
        [
          "Dual Gigabit Ethernet Carrier Board for Raspberry Pi CM4 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-dual-gigabit-ethernet-carrier-board-for-raspberry-pi-cm4"
        ],
        [
          "L76K GNSS Module for XIAO · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-l76k-gnss-module-for-xiao"
        ],
        [
          "L76K GNSS Module for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-l76k-gnss-module-for-xiao"
        ],
        [
          "LoNet 808 - Mini GSM-GPRS + GPS Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6ee8ce359d809bce59"
        ],
        [
          "ODYSSEY X86J4105 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-odyssey-x86j4105"
        ],
        [
          "PCIe 3.0 to Dual M.2 HAT for Raspberry Pi 5 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1f5a3d1fe25d2bf80c"
        ],
        [
          "Seeed Studio XIAO ESP32-S3 TRMNL DIY Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32-s3-trmnl-diy-kit"
        ],
        [
          "Seeeduino Cortex-M0+ · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-cortex-m0"
        ],
        [
          "Seeeduino Stalker",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-stalker"
        ],
        [
          "Seeeduino V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-v2"
        ],
        [
          "Semtech LR2021 LoRa Plus Evaluation Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-semtech-lr2021-lora-plus-evaluation-kit"
        ],
        [
          "SenseCAP Indicator for Meshtastic · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1c8333bd42896ca6b7"
        ],
        [
          "SenseCAP M2 Multi-Platform Gateway · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83c49520a589e74cfa"
        ],
        [
          "WM1302 Pi HAT · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-wm1302-pi-hat"
        ],
        [
          "Wio Lite RISC-V GD32VF103 with ESP8266",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1829d3f600c1767de9"
        ],
        [
          "Wio Tracker L1 Pro · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-73106bbb60db7faf8b"
        ],
        [
          "Wio-E5 Development Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-wio-e5-development-kit"
        ],
        [
          "Wio-E5 mini · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-wio-e5-mini"
        ],
        [
          "XIAO IR Mate Smart IR Remote · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4c7a32b6f6919ca9aa"
        ],
        [
          "XIAO Logger HAT",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-xiao-logger-hat"
        ],
        [
          "XIAO Logger HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-xiao-logger-hat"
        ],
        [
          "XIAO Vision AI Camera · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2570effe06236b7059"
        ],
        [
          "ePaper Breakout Board for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0238ffd3a86f18796a"
        ],
        [
          "reComputer J1020 V1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-475453a94502db1013"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-C6-Touch-AMOLED-1.43",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-touch-amoled-1-43"
        ],
        [
          "ESP32-C6-Touch-AMOLED-2.06",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-touch-amoled-2-06"
        ],
        [
          "ESP32-C6-Touch-LCD-1.83",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-touch-lcd-1-83"
        ],
        [
          "ESP32-P4-86-Panel-ETH-2RO",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-86-panel-eth-2ro"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-3.5",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-3-5"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-4B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-4b"
        ],
        [
          "ESP32-S3 1.47inch Display Development Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-1-47inch-display-development-board"
        ],
        [
          "ESP32-S3-Touch-AMOLED-2.06",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-amoled-2-06"
        ],
        [
          "ESP32-S3-Touch-LCD-4B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-4b"
        ],
        [
          "Open3S500E",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open3s500e"
        ],
        [
          "OpenEP4CE10-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-openep4ce10-c"
        ],
        [
          "OpenEP4CE6-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-openep4ce6-c"
        ],
        [
          "Port407Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-port407z"
        ],
        [
          "RP2040-LCD-0.99-B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2040-rp2040-lcd-0-99-b"
        ]
      ]
    }
  ]
},
 {
  "slug": "gpio-headers-and-signal-functions",
  "title": "GPIO headers and signal functions",
  "description": "First Edition / 2026 · Digital collection 2026.12.13",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "48 distinct physical pinout drawings cover 52 listings from 4 manufacturers. Find M5Stack expansion buses, Seeeduino headers, Waveshare solder pads and Espressif development kits by model. Check the labels marked reserved, shared or open before wiring. The sheets identify 1,668 positions across 87 tables, counting each listing separately. Of 4,093 listings, 1,300 still need a physical reference and 3,585 need a board or module datasheet. Cable diagrams remain supplementary.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.13/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.13/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.13/docs/EXPANSION-2026.12.13.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "Start at the marked end of the header and check the viewing side. Match the module and PCB revision before wiring. For example, the RGB LED on the ESP32-S3-DevKitC-1 uses GPIO38 on v1.1 and GPIO48 on the initial revision. The v1.1 drawings in this update identify the shared LED pin. On M5Stack Tab5, TOUCH labels follow the ESP-IDF GPIO table. GPIO2 is TOUCH0 in that table and TOUCH_CHANNEL1 in the hardware design guide. Match by GPIO number.",
      "links": [
        [
          "See drawings and documentation",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.13/docs/EXPANSION-2026.12.13.md"
        ]
      ]
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP32-C3-DevKitM-1-N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-c3-devkitm-1-n4"
        ],
        [
          "ESP32-DevKitC-VE-WROVER",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-devkitc-ve-wrover"
        ],
        [
          "ESP32-P4-Function-EV-Board v1.5.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-p4-function-ev-board"
        ],
        [
          "ESP32-P4X-Function-EV-Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-p4x-function-ev"
        ],
        [
          "ESP32-S2-DEVKITC-1R (4MB flash/2MB PSRAM)",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s2-devkitc-1r-4mb-flash-2mb-psram"
        ],
        [
          "ESP32-S2-DevKitC-1-N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s2-devkitc-1-n4"
        ],
        [
          "ESP32-S3-DevKitC-1-N8",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-devkitc-1-n8"
        ],
        [
          "ESP32-S3-DevKitC-1-N8R2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-devkitc-1-n8r2"
        ],
        [
          "ESP32-S3-DevKitC-1-N8R2 (MicroROS)",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-devkitc-1-n8r2-microros"
        ],
        [
          "ESP32-S3-DevKitM-1-N8",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-devkitm-1-n8"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "Atom DTU LoRaWAN-CN470",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-208741696f5b5c40f5"
        ],
        [
          "Atom Display",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a3ee65a1394cc4d38c"
        ],
        [
          "Atom QRCode v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4f4a1ccca28f3161bc"
        ],
        [
          "Atomic Display Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-01b49114bc8c1f6a97"
        ],
        [
          "Core2",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-core2"
        ],
        [
          "Core2 v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-core2-v1-1"
        ],
        [
          "CoreS3-Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cores3-lite"
        ],
        [
          "Faces Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-faces-kit"
        ],
        [
          "Hat ADC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4877090d95c8cc8f2d"
        ],
        [
          "Hat SPK",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-11ec39816e44d7ec1f"
        ],
        [
          "Module 4EncoderMotor",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6e3dc9690edea8068a"
        ],
        [
          "Module 4EncoderMotor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-6e3dc9690edea8068a"
        ],
        [
          "Module ASR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-30d9237b1f6dcddf5c"
        ],
        [
          "Module ASR · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-30d9237b1f6dcddf5c"
        ],
        [
          "Module COMMU",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83e8ae5da6a0f34206"
        ],
        [
          "Module COMMU · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-83e8ae5da6a0f34206"
        ],
        [
          "Module Gateway H2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c6c79d67f42fa85245"
        ],
        [
          "Module Gateway H2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-c6c79d67f42fa85245"
        ],
        [
          "Module Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-plus"
        ],
        [
          "Module Plus · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-plus"
        ],
        [
          "Module Stepmotor",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-stepmotor"
        ],
        [
          "Module Stepmotor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-stepmotor"
        ],
        [
          "Module13.2 AIN4-20mA",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0b4a243a3290908eda"
        ],
        [
          "Module13.2 Display",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8e3d770acbcff70eaa"
        ],
        [
          "Module13.2 QRCode",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b9e9cca64dddf0e6aa"
        ],
        [
          "Module13.2 RS232F",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5e56132d0a5c47db56"
        ],
        [
          "Tab5",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f638cdc063642c1013"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "Bluetooth V4.0 HM-11 BLE Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1839886bc22caa270e"
        ],
        [
          "Hercules Dual 15A 6-20V Motor Controller",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f779602767197be572"
        ],
        [
          "Seeeduino LoRaWAN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-08acbdc74782d9deda"
        ],
        [
          "Seeeduino V4",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-v4"
        ],
        [
          "Seeeduino V4.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-seeeduino-v4-2"
        ],
        [
          "Small e-Paper Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c35d7f91d6d4f5a52c"
        ],
        [
          "Wifi Bee",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-162d81500e3c01ba14"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "Core2530 (B)",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core2530-b"
        ],
        [
          "ESP32-C6-Touch-AMOLED-2.16",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-touch-amoled-2-16"
        ],
        [
          "ESP32-S3-Touch-AMOLED-1.43C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-amoled-1-43c"
        ],
        [
          "ESP32-S3-Touch-AMOLED-1.75C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-amoled-1-75c"
        ],
        [
          "ESP32-S3-Touch-AMOLED-2.16",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-amoled-2-16"
        ],
        [
          "EVK407I",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-evk407i"
        ],
        [
          "JETSON NANO MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-jetson-nano-mini"
        ],
        [
          "XCore407I",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-xcore407i"
        ]
      ]
    }
  ]
},
 {
  "slug": "pin-functions-and-connector-layouts",
  "title": "Pin functions and connector layouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.12",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "Find the board first. Device pinouts now take priority over cable diagrams. This update adds 138 distinct physical pinout drawings across 97 listings from Seeed Studio, M5Stack and Waveshare. Each Black Wire sheet is available offline. The new sheets label 4,490 positions in 165 tables, counting shared drawings on each listing. Eight model datasheets cover nine Seeed Studio and Guition listings. The guide now keeps 223 cable and four-pin drawings as supporting references. That change puts 284 board and linked module listings back in the research queue. Across 4,093 listings, 1,352 still need a physical map and 3,585 need a board or module datasheet.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.12/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.12/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.12/docs/EXPANSION-2026.12.12.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "Start with the viewing direction on the sheet. For example, on the M5Stack CoreS3-SE, face the underside with the M5-Bus on the left. Positions 25, 27 and 29 are marked NC on the SE. The CoreS3 diagram marks those positions for Base DIN. Check the exact model and revision before wiring.",
      "links": [
        [
          "See the drawings and board datasheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.12/docs/EXPANSION-2026.12.12.md"
        ]
      ]
    },
    {
      "heading": "Guition",
      "links": [
        [
          "JC2432W328C · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc2432w328c"
        ],
        [
          "JC4827W543C · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc4827w543c"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "ATOM Echo Smart Speaker",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-atom-echo-smart-speaker"
        ],
        [
          "Atom DTU NBIoT2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d86cb3a1d711815839"
        ],
        [
          "Atom DTU NBIoT2 v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-59012570dfcf09c535"
        ],
        [
          "Atom Voice",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7241298c7f9e0d6a09"
        ],
        [
          "Atomic CAN Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d967181ddc065b5c5b"
        ],
        [
          "Atomic GPS Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-de7bf9d45be54755ea"
        ],
        [
          "Base Bottom v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-05fc81318ac639cb54"
        ],
        [
          "Basic",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b39a307feb2956657f"
        ],
        [
          "Core Metal",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7248f9fc326a4d6853"
        ],
        [
          "Core2 ESP32 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-core2-esp32-iot"
        ],
        [
          "Core2 For AWS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d43cf2169f45b52c21"
        ],
        [
          "Core2 For AWS v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e26c1d94097665811a"
        ],
        [
          "Core2 v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4bb8e8491bfda69bc4"
        ],
        [
          "CoreS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3"
        ],
        [
          "CoreS3 ESP32 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3-esp32-iot"
        ],
        [
          "CoreS3 SE ESP32S3 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3-se-esp32s3-iot"
        ],
        [
          "CoreS3 Thread BR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9a155c0d44af0ff70d"
        ],
        [
          "CoreS3-SE",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cores3-se"
        ],
        [
          "ESP32 Basic Core IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-esp32-basic-core-iot"
        ],
        [
          "Fire",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5b49f71851046f66df"
        ],
        [
          "M5Stack FIRE IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-fire-iot"
        ],
        [
          "M5StickC ESP32-PICO Mini IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stickc-esp32-pico-mini-iot"
        ],
        [
          "M5StickC PLUS ESP32-PICO Mini IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stickc-plus-esp32-pico-mini-iot"
        ],
        [
          "Stamp IO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d469340b08b191e4f2"
        ],
        [
          "Stamp Timer Power",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-60f1879faa5e41dd97"
        ],
        [
          "Stamp-S3 BreakOut",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3f9607529b57eb2ff6"
        ],
        [
          "Tough",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-16add3f5d8350cb185"
        ],
        [
          "Voice Pyramid",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1b6514403a237a2b59"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "Grove AI HAT for Edge Computing",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8669627ca0e540609e"
        ],
        [
          "Grove AI HAT for Edge Computing · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-8669627ca0e540609e"
        ],
        [
          "J101 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a5be486bd304d3ef9"
        ],
        [
          "J202 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c23c330b669652db37"
        ],
        [
          "J401 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-117e877111f3bbb924"
        ],
        [
          "J401B Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83eada24dce1ad6b97"
        ],
        [
          "LED Driver Board for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-led-driver-board-for-xiao"
        ],
        [
          "LED Driver Board for XIAO · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-led-driver-board-for-xiao"
        ],
        [
          "LTE Cat 1 Pi HAT",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-lte-cat-1-pi-hat"
        ],
        [
          "LTE Cat 1 Pi HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-lte-cat-1-pi-hat"
        ],
        [
          "MR60BHA2 60GHz mmWave Breathing and Heartbeat Detection Sensor Kit with XIAO ESP32C6",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6a46acf091548bef03"
        ],
        [
          "MR60BHA2 60GHz mmWave Breathing and Heartbeat Detection Sensor Kit with XIAO ESP32C6 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-6a46acf091548bef03"
        ],
        [
          "Relay Add On Module for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1efb48e63932be5801"
        ],
        [
          "Seeed Studio XIAO ESP32-S3 TRMNL DIY Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32-s3-trmnl-diy-kit"
        ],
        [
          "TRMNL 7.5inch (OG) DIY Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e8913abb586f21436f"
        ],
        [
          "Wi-Fi HaLow Module for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-wi-fi-halow-module-for-xiao"
        ],
        [
          "Wi-Fi HaLow Module for XIAO · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-wi-fi-halow-module-for-xiao"
        ],
        [
          "Wio-SX1262-LF LoRaWAN module",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-wio-sx1262-lf"
        ],
        [
          "XIAO MIDI Synthesizer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-edc5342af766fe6ef7"
        ],
        [
          "XIAO PowerBread · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-xiao-powerbread"
        ],
        [
          "XIAO PowerBread · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-xiao-powerbread"
        ],
        [
          "XIAO Robot Board V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-xiao-robot-board-v1-0"
        ],
        [
          "XIAO Soil Moisture Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-86ebac141812f19aab"
        ],
        [
          "XIAO Soil Moisture Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-86ebac141812f19aab"
        ],
        [
          "XIAO W5500 Ethernet Adapter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-933b042800cc892e4b"
        ],
        [
          "XIAO ePaper Display Board EE02",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-750c8afdaeb3a6b56f"
        ],
        [
          "XIAO ePaper Display Board EE03",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2836c886514d0fd146"
        ],
        [
          "XIAO ePaper Display Board EE04",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-123c024de4e07e9960"
        ],
        [
          "XIAO ePaper Display Board EE05",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-98b162eb92f8fd1d66"
        ],
        [
          "reComputer J1010",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c43745b5a06481df20"
        ],
        [
          "reComputer J3010",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-234003088cbdf81859"
        ],
        [
          "reComputer J4012",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1a27b9220305d01d61"
        ],
        [
          "reComputer RK3576-20 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4eeb492918be405a72"
        ],
        [
          "reSpeaker 2-Mics Pi HAT",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b2d3dd8ee676eeb89f"
        ],
        [
          "reSpeaker 4-Mic Array for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b84e8a922e3a30cb4f"
        ],
        [
          "reTerminal E1001",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-affe34611e23a71386"
        ],
        [
          "reTerminal E1002",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3c0a71f5bc3d7061d7"
        ],
        [
          "reTerminal E1003",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d95572958eb41df8dd"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "Core103R",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core103r"
        ],
        [
          "Core103V",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core103v"
        ],
        [
          "Core103Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core103z"
        ],
        [
          "Core107V",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core107v"
        ],
        [
          "Core205R",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core205r"
        ],
        [
          "Core3S250E",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core3s250e"
        ],
        [
          "Core3S500E",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core3s500e"
        ],
        [
          "Core405R",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core405r"
        ],
        [
          "Core407I",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core407i"
        ],
        [
          "Core407V",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core407v"
        ],
        [
          "Core407Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core407z"
        ],
        [
          "Core429I",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core429i"
        ],
        [
          "Core4357",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core4357"
        ],
        [
          "Core746I",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-core746i"
        ],
        [
          "CoreEP4CE10",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-coreep4ce10"
        ],
        [
          "CoreEP4CE6",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-coreep4ce6"
        ],
        [
          "ESP32S3-LCD-1.28",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32s3-lcd-1-28"
        ],
        [
          "Open103C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open103c"
        ],
        [
          "Open103R",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open103r"
        ],
        [
          "Open1343",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open1343"
        ],
        [
          "Open16F877A",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open16f877a"
        ],
        [
          "Open1768",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open1768"
        ],
        [
          "Open1788",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open1788"
        ],
        [
          "Open18F4520",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open18f4520"
        ],
        [
          "Open32F0-D",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open32f0-d"
        ],
        [
          "Open32L-D",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open32l-d"
        ],
        [
          "Open407V-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open407v-c"
        ],
        [
          "Open407V-D",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open407v-d"
        ],
        [
          "Open746I-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open746i-c"
        ],
        [
          "OpenEPM1270",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-openepm1270"
        ],
        [
          "OpenM128",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-openm128"
        ],
        [
          "Port103Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-port103z"
        ],
        [
          "RP2040-Plus with 16MB Flash",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2040-rp2040-plus-with-16mb-flash"
        ],
        [
          "RP2040-Plus with 4MB Flash",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2040-rp2040-plus-with-4mb-flash"
        ]
      ]
    }
  ]
},
 {
  "slug": "board-layouts-and-pin-labels",
  "title": "Board layouts and pin labels",
  "description": "First Edition / 2026 · Digital collection 2026.12.11",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update gives 287 existing listings their first physical connector map in the guide. The 267 distinct physical pinout drawings are original Black Wire vector sheets, available offline. Some listings share a drawing and some boards have several connectors. The update adds 818 connector tables with 9,781 labeled positions across the listings. It also links 44 model datasheets covering 47 Seeed Studio and Guition listings. Manuals, component sheets and schematics are tracked separately. There are 1,146 listings awaiting a physical diagram and 3,594 awaiting a board or module datasheet.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.11/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.11/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.11/docs/EXPANSION-2026.12.11.md"
        ]
      ]
    },
    {
      "heading": "Keep a printable copy",
      "text": "Open Pin sheet and choose Save pin sheet to keep a printable HTML copy. It includes all available labels, even when you search for a single signal. The sheet keeps orientation notes, review limits and source links. Matching Black Wire vector drawings are included when available and verified. Entry numbers may differ from physical pin numbers."
    },
    {
      "heading": "Match the board revision",
      "text": "Use the orientation note on each sheet. For example, on the Inland HC-05, face the printed reverse side and point the header left. On Arduino layouts, a group letter locates the connector and the number identifies a pad on that connector. Check the source and board revision before wiring. Maps cover only the listed connectors.",
      "links": [
        [
          "See the drawings and board datasheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.11/docs/EXPANSION-2026.12.11.md"
        ]
      ]
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "Adafruit ADS122C04 24-Bit ADC · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-ads122c04"
        ],
        [
          "Adafruit ADS7128 8-Channel ADC and GPIO Expander · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-ads7128"
        ],
        [
          "Adafruit APDS9999 Proximity / Lux / Color Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-apds9999"
        ],
        [
          "Adafruit AS7331 UVA / UVB / UVC Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-as7331"
        ],
        [
          "Adafruit AS7343 14-Channel Light / Color Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-as7343"
        ],
        [
          "Adafruit BH1750 Ambient Light Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-1e2e6f5dc16e"
        ],
        [
          "Adafruit CP2105 Friend USB to Dual UART · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-cp2105"
        ],
        [
          "Adafruit DRV8833 DC/Stepper Motor Driver Breakout Board · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-3c05b617f1ed"
        ],
        [
          "Adafruit GP8403 I2C DAC with 12V Booster · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-gp8403"
        ],
        [
          "Adafruit LED Backpacks · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-ca7cb99c2341"
        ],
        [
          "Adafruit MAX44009 Lux Light Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-max44009"
        ],
        [
          "Adafruit MCP23017 I2C GPIO Expander · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-0f530fade5b8"
        ],
        [
          "Adafruit OLED FeatherWing · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-bc27aae30369"
        ],
        [
          "Adafruit PCA9685 16-Channel Servo Driver · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-f728bed24afd"
        ],
        [
          "Adafruit STCC4 and SHT41 CO2 / Temperature / Humidity Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-stcc4"
        ],
        [
          "Adafruit STEMMA Non-Latching Mini Relay · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-bbff2124b1be"
        ],
        [
          "Adafruit Sharp Memory Display Breakout · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-d7c5159e09e2"
        ],
        [
          "Adafruit TCS3430 / TCS34303 Ambient Tri-Stimulus Color Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tcs3430"
        ],
        [
          "Adafruit TCS3448 14-Channel Light / Color Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tcs3448"
        ],
        [
          "Adafruit TMF8801 Time-of-Flight Distance Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tmf8801"
        ],
        [
          "Adafruit TMF8806 Time-of-Flight Distance Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tmf8806"
        ],
        [
          "Adafruit TMP119 High-Precision Temperature Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tmp119"
        ],
        [
          "Adafruit TSL2585 Digital UVA and Ambient Light Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-tsl2585"
        ],
        [
          "Adafruit Universal USB / DC / Solar Lithium Ion/Polymer charger - BQ24074 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-93c799be9ed6"
        ],
        [
          "Adafruit VCNL4030 Proximity and Lux Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-adafruit-vcnl4030"
        ],
        [
          "Feather ESP32-S2 with BME280 Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-feather-esp32-s2-with-bme280-sensor"
        ],
        [
          "Feather ESP32-S3 8MB Flash No PSRAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-feather-esp32-s3-8mb-flash-no-psram"
        ],
        [
          "Feather RP2040 RFM9x",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-rp2040-feather-rp2040-rfm9x"
        ],
        [
          "MEMENTO - Python Programmable DIY Camera",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-memento-python-programmable-diy-camera"
        ],
        [
          "Qualia ESP32-S3 for TTL RGB-666 Displays",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-qualia-esp32-s3-for-ttl-rgb-666-displays"
        ]
      ]
    },
    {
      "heading": "Arduino",
      "links": [
        [
          "Ethernet Rev3 without PoE",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-ethernet-rev3-without-poe"
        ],
        [
          "Leonardo ETH",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-leonardo-eth"
        ],
        [
          "M0",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-m0"
        ],
        [
          "Mega ADK Rev3",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-mega-adk-rev3"
        ],
        [
          "Mini 05",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-mini-05"
        ],
        [
          "Pro Mini",
          "https://valleytech-black-wire-guide.pages.dev/?board=arduino-other-pro-mini"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-AIM7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7"
        ],
        [
          "BPI-CM4IO",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm4io"
        ],
        [
          "BPI-CM7IO",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-cm7io"
        ]
      ]
    },
    {
      "heading": "FriendlyELEC",
      "links": [
        [
          "CM3588",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-cm3588"
        ],
        [
          "CM3588 NAS Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-cm3588-nas-kit"
        ],
        [
          "CM3588 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-cm3588-plus"
        ],
        [
          "NanoPC-T6 LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t6-lts"
        ],
        [
          "NanoPC-T6 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t6-plus"
        ],
        [
          "NanoPi A64",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-a64"
        ],
        [
          "NanoPi R2C Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r2c-plus"
        ],
        [
          "NanoPi R2S",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r2s"
        ],
        [
          "NanoPi R5S",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r5s"
        ],
        [
          "NanoPi R6S",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r6s"
        ],
        [
          "NanoPi R76S",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r76s"
        ],
        [
          "Smart210 / Smart4418 SDK 1305",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-smart210-smart4418-sdk-1305"
        ],
        [
          "Smart4418",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-smart4418"
        ],
        [
          "Smart4418SDK 1606",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-smart4418sdk-1606"
        ],
        [
          "Smart6818",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-smart6818"
        ]
      ]
    },
    {
      "heading": "Guition",
      "links": [
        [
          "ESP32-1732S019 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-1732s019"
        ],
        [
          "ESP32-2424S012 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-2424s012"
        ],
        [
          "ESP32-2432S024 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-2432s024"
        ],
        [
          "ESP32-2432S028 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-2432s028"
        ],
        [
          "ESP32-2432S032 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-2432s032"
        ],
        [
          "ESP32-3248S035 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-3248s035"
        ],
        [
          "ESP32-4827S043 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-4827s043"
        ],
        [
          "ESP32-8048S050 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-8048s050"
        ],
        [
          "ESP32-8048S070 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-esp32-8048s070"
        ],
        [
          "JC2432W328 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc2432w328"
        ],
        [
          "JC3248W535 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc3248w535"
        ],
        [
          "JC4827W543 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc4827w543"
        ],
        [
          "JC4880P443C_I_W · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc4880p443c-i-w"
        ],
        [
          "JC8048W550 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=guition-cyd-jc8048w550"
        ]
      ]
    },
    {
      "heading": "Inland",
      "links": [
        [
          "Inland 16-channel 12-bit PWM/ Servo Driver · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-634"
        ],
        [
          "Inland 1602 I2C Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-649"
        ],
        [
          "Inland 5V Relay Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-637"
        ],
        [
          "Inland Bluetooth Transmission Module for Arduino with Bottom hc-05 Master and Slave · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-636"
        ],
        [
          "Inland CCS811 Carbon Dioxide/Air Quality Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-648"
        ],
        [
          "Inland DHT11 Temperature Humidity Moisture Sensor Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-sku-078477"
        ],
        [
          "Inland Electronic E-Paper E-Ink Screen Display Module 1.54 Inch for Arduino Raspberry pi · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-673"
        ],
        [
          "Inland HM-10 Bluetooth-4.0 V3 Compatible with HC-06 Pins · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-655"
        ],
        [
          "Inland HR-SR04 Blue Ultrasonic Module 3PCS · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-support-660"
        ],
        [
          "Inland Nano 3.0 CH340 / SKU 837518",
          "https://valleytech-black-wire-guide.pages.dev/?board=inland-sku-837518"
        ],
        [
          "Inland Nano FT232 / SKU 030189",
          "https://valleytech-black-wire-guide.pages.dev/?board=inland-sku-030189"
        ],
        [
          "Inland PIR Motion Sensor Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=inland-sku-078469"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "Atom Switch",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d821d9916a24b95388"
        ],
        [
          "Atom TFCard",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2d16b7a61d15ccb3db"
        ],
        [
          "Atomic Audio-3.5 Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ddb091241f3a888f96"
        ],
        [
          "Atomic GPS Base v2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d8f1456f5c9d5feb9d"
        ],
        [
          "Atomic Motion Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6e44b53e5d49d49550"
        ],
        [
          "Atomic PoE Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0e99ed6e4a3fa9eed5"
        ],
        [
          "Atomic QRCode2 Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2bf34f5de70db40699"
        ],
        [
          "Atomic SPK Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-631525883d75f9b024"
        ],
        [
          "Atomic Stepmotor Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06fe25e5fc818123d1"
        ],
        [
          "Atomic ToChain Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bf541458bf93d6b6b1"
        ],
        [
          "Atomic Voice Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0faecc933796bd04ba"
        ],
        [
          "Base AAA",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9e5ac27cf6564d62a7"
        ],
        [
          "Base BTC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ebd0730db329290f94"
        ],
        [
          "Base DMX",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e3736b3da12836828d"
        ],
        [
          "Base LAN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1765fafdbeffdee8ac"
        ],
        [
          "Base LAN PoE v1.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-595c083ddc9277addb"
        ],
        [
          "Base M5GO Charger",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-51455af15d25dddd34"
        ],
        [
          "Base PLC-M12",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-94cf55d3384002471a"
        ],
        [
          "Base PLC-M12 v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-base-plc-m12-v1-1"
        ],
        [
          "Base X",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fddbe7e2c2e3a86e03"
        ],
        [
          "Base15",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b3ff3fa15c5e1dc487"
        ],
        [
          "Base26",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-78096def53a41357fa"
        ],
        [
          "Cap LoRa868",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6feafee61eb3334d5e"
        ],
        [
          "Chain Angle",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f5f80748f890bf0b9a"
        ],
        [
          "Chain Blank",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-86185be9fb0acf9187"
        ],
        [
          "Chain Buzzer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-018197c2ee57fb1b2f"
        ],
        [
          "Chain Encoder",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-afc62a0b699d555d6b"
        ],
        [
          "Chain Joystick",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b75894da7240bc0597"
        ],
        [
          "Chain Key",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-11fe49807dca386af1"
        ],
        [
          "Chain Mono",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f3beadd48f89c7cd3e"
        ],
        [
          "Chain PIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9a4821dd6b3132ad0e"
        ],
        [
          "Chain RGB",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-chain-rgb"
        ],
        [
          "Chain Switch",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-chain-switch"
        ],
        [
          "Chain ToF",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f7a61346daa4a5d9d1"
        ],
        [
          "CoreMP135",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-other-sbc-coremp135"
        ],
        [
          "Faces Calculator",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-faces-calculator"
        ],
        [
          "Faces Calculator · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-calculator"
        ],
        [
          "Faces Calculator3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9eefc93576d6d2e68e"
        ],
        [
          "Faces Gamepad",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-faces-gamepad"
        ],
        [
          "Faces Gamepad · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-gamepad"
        ],
        [
          "Faces Gamepad3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-84312f51f4f10bbd1a"
        ],
        [
          "Faces Joystick",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-faces-joystick"
        ],
        [
          "Faces Joystick · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-faces-joystick"
        ],
        [
          "Faces Keyboard3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a390fe2249279e4af6"
        ],
        [
          "Hat 18650C",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cf10c114c8ee9a736d"
        ],
        [
          "Hat 8Servos v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-105bcbcfa4c4e66ee4"
        ],
        [
          "Hat CBack Driver",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ee823cc0c739cc68a9"
        ],
        [
          "Hat CBack NBIoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3555cd753818111656"
        ],
        [
          "Hat DAC2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1d0ea8ec55f0a394ad"
        ],
        [
          "Hat DLight",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-399ef10be4806ce3ed"
        ],
        [
          "Hat ENV-III",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3cedaa892782fc5525"
        ],
        [
          "Hat Joystick",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e6b5d24c07beacbcef"
        ],
        [
          "Hat Mini EncoderC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-649edcf48a6fd38ddc"
        ],
        [
          "Hat Mini JoyC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-dc2d1e6efbc6a3aec1"
        ],
        [
          "Hat NCIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3dd88ccd022a68d8c4"
        ],
        [
          "Hat PIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-58e701d75367d6990c"
        ],
        [
          "Hat Proto",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-370b1f4efeb3ea0a02"
        ],
        [
          "Hat Thermal",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cc4c1aeca6adcb313e"
        ],
        [
          "Hat ToF",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6f2f741b0af65afa7a"
        ],
        [
          "Hat Vibrator",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-dd1dfe21c8f7ff15bc"
        ],
        [
          "IoT Base CatM",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9febb1a95664acbbdf"
        ],
        [
          "IoT Base Thermal Online CatM",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4387171815548b2ff4"
        ],
        [
          "M5Stamp S3",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stamp-s3"
        ],
        [
          "Module 4EncoderMotor v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a56f7ffa7285274433"
        ],
        [
          "Module 4EncoderMotor v1.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-a56f7ffa7285274433"
        ],
        [
          "Module Air Quality",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3b299715f598234f5a"
        ],
        [
          "Module Air Quality · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-3b299715f598234f5a"
        ],
        [
          "Module CC1101",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-27ec83602a0e893308"
        ],
        [
          "Module CC1101 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-27ec83602a0e893308"
        ],
        [
          "Module COMX Cat1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a3728068228391b3e1"
        ],
        [
          "Module COMX Cat1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-a3728068228391b3e1"
        ],
        [
          "Module DCMotor",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-dcmotor"
        ],
        [
          "Module DCMotor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-dcmotor"
        ],
        [
          "Module Fan v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-95f3859b605dab0a85"
        ],
        [
          "Module Fan v1.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-95f3859b605dab0a85"
        ],
        [
          "Module GPS v2.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-44364c1110885a327e"
        ],
        [
          "Module GPS v2.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-44364c1110885a327e"
        ],
        [
          "Module GoPlus",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-goplus"
        ],
        [
          "Module GoPlus · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-goplus"
        ],
        [
          "Module LoRa433 v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5184d306f94dee5e99"
        ],
        [
          "Module LoRa433 v1.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-5184d306f94dee5e99"
        ],
        [
          "Module LoRaWAN-EU868",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-19fedbc3541758cfe4"
        ],
        [
          "Module LoRaWAN-EU868 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-19fedbc3541758cfe4"
        ],
        [
          "Module Servo",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-servo"
        ],
        [
          "Module Servo · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-servo"
        ],
        [
          "Module USB v1.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-module-usb-v1-2"
        ],
        [
          "Module USB v1.2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-module-usb-v1-2"
        ],
        [
          "Module13.2 4In8Out",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9180b6a15972b74fad"
        ],
        [
          "Module13.2 4Relay v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-de2383c9a997eba58a"
        ],
        [
          "Module13.2 BLDC Drvier",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0297d6aa0621cf50c4"
        ],
        [
          "Module13.2 Dual Kmeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4973313592458e3a6a"
        ],
        [
          "Module13.2 ECG",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0792da4c3ab81f4173"
        ],
        [
          "Module13.2 GRBL",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-84d351cb075336ebda"
        ],
        [
          "Module13.2 GoPlus2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b51092673193244dbf"
        ],
        [
          "Module13.2 PPS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c72b7f5c7431b5dc7f"
        ],
        [
          "Module13.2 RCA",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-428d05b083fd4de67e"
        ],
        [
          "Module13.2 Servo2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f0d28a23bf4b251145"
        ],
        [
          "StamPLC AC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-caaf0accdd6bf81861"
        ],
        [
          "StamPLC IO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a59b6e38adee032109"
        ],
        [
          "StamPLC PoE",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-74eada22f46e8feb79"
        ],
        [
          "Stamp-C3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-26502d3bfd4e3d490f"
        ]
      ]
    },
    {
      "heading": "NVIDIA",
      "links": [
        [
          "Jetson Nano 2GB Developer Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=nvidia-other-jetson-nano-2gb-developer-kit"
        ]
      ]
    },
    {
      "heading": "Orange Pi",
      "links": [
        [
          "Orange Pi PC 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-pc-2"
        ],
        [
          "Orange Pi R1",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1"
        ],
        [
          "Orange Pi R1 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1-plus"
        ],
        [
          "Orange Pi R1 Plus LTS（With Metal Case）",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1-plus-lts-with-metal-case"
        ],
        [
          "Orange Pi RK3399",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-rk3399"
        ],
        [
          "Orange Pi Zero LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero-lts"
        ],
        [
          "Orange Pi Zero Plus 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero-plus-2"
        ]
      ]
    },
    {
      "heading": "Radxa",
      "links": [
        [
          "CM-A7 development kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm-a7-development-kit"
        ],
        [
          "CM4 IO Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4-io-board"
        ],
        [
          "Cubie A5E",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-cubie-a5e"
        ],
        [
          "Cubie A7A",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-cubie-a7a"
        ],
        [
          "Cubie A7Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-cubie-a7z"
        ],
        [
          "Dragon Q6A",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-dragon-q6a"
        ],
        [
          "Dragon Q8B",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-dragon-q8b"
        ],
        [
          "ROCK 4D",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-rock-4d"
        ],
        [
          "ROCK 5B",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-rock-5b"
        ],
        [
          "ROCK 5B+",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-rock-5b-plus"
        ],
        [
          "Radxa X2L",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-x2l"
        ],
        [
          "Radxa X4",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-x4"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "2-Channel CAN-BUS FD Shield for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06f212159c0fa5b28d"
        ],
        [
          "2.7inch Triple-Color E-Ink Shield for Arduino",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0125766f84e25cab16"
        ],
        [
          "4-Channel SPDT Relay HAT for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c30706f3dad957e401"
        ],
        [
          "4WD Driver Platform V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1bc9746fa7191f556e"
        ],
        [
          "8-Channel 12-Bit ADC for Raspberry Pi (STM32F030)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-19fe0ec05e6e5bbd00"
        ],
        [
          "Arduino Breakout for LinkIt Smart 7688 Duo",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2305dbb9fe7f16d9f2"
        ],
        [
          "Atom Node",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3a69c1ce6cc7bc4ff9"
        ],
        [
          "BLE Shield V1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-50d591837f6f543f8b"
        ],
        [
          "Bluetooth Bee - Standalone",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e647bd642b7bcbb4a8"
        ],
        [
          "Bluetooth Multimeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-69b0df3dc8b7d67e52"
        ],
        [
          "Breakout for LinkIt Smart 7688",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0dfef0d3f815db929a"
        ],
        [
          "Breakout for LinkIt Smart 7688 V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-df48c497c5307de060"
        ],
        [
          "Brushless Motor Shield (TB6605FTG)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6414cf9e032e514c05"
        ],
        [
          "Energy Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aa774fd5f32cdd361e"
        ],
        [
          "Expansion Board Base for XIAO · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-expansion-board-base-for-xiao"
        ],
        [
          "Expansion Board Base for XIAO · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-expansion-board-base-for-xiao"
        ],
        [
          "GPRS Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1eb8973c898cb26489"
        ],
        [
          "GPRS Shield V3.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-01b7475cdd9591c082"
        ],
        [
          "Grove - Node",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a17635f8ee434814e3"
        ],
        [
          "Grove - Node · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-a17635f8ee434814e3"
        ],
        [
          "Grove Base Cape for BeagleBone V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-838efa674dcac12fa7"
        ],
        [
          "Grove Base Cape for BeagleBone V2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-838efa674dcac12fa7"
        ],
        [
          "Grove Base Hat for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-base-hat-for-raspberry-pi"
        ],
        [
          "Grove Base Hat for Raspberry Pi Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-base-hat-for-raspberry-pi-zero"
        ],
        [
          "Grove Base Hat for Raspberry Pi Zero · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-base-hat-for-raspberry-pi-zero"
        ],
        [
          "Grove Base Hat for Raspberry Pi · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-base-hat-for-raspberry-pi"
        ],
        [
          "Grove Base Kit for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-base-kit-for-raspberry-pi"
        ],
        [
          "Grove Base Kit for Raspberry Pi · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-base-kit-for-raspberry-pi"
        ],
        [
          "Grove Base Shield for Photon",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b5a886dc67e44a7a2a"
        ],
        [
          "Grove Base Shield for Photon · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-b5a886dc67e44a7a2a"
        ],
        [
          "Grove Breakout for LinkIt Smart 7688 Duo",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fe6e96ae8e667278de"
        ],
        [
          "Grove Breakout for LinkIt Smart 7688 Duo · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-fe6e96ae8e667278de"
        ],
        [
          "Grove Starter Kit for Azure Sphere MT3620 Development Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-16121f72660f3c5746"
        ],
        [
          "Grove Starter Kit for Azure Sphere MT3620 Development Kit · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-16121f72660f3c5746"
        ],
        [
          "Grove Vision AI Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2eef993ff78502144a"
        ],
        [
          "Grove Vision AI Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-2eef993ff78502144a"
        ],
        [
          "J101 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a5be486bd304d3ef9"
        ],
        [
          "J401B Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83eada24dce1ad6b97"
        ],
        [
          "Lipo Rider Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e0a23349cd64bf2454"
        ],
        [
          "Logic DC Jack",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-982542c02b82f4ed6f"
        ],
        [
          "MT3620 Ethernet Shield V1.0 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-25736f1f8dac893df4"
        ],
        [
          "MT3620 Grove Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9411f7846292008faf"
        ],
        [
          "MT3620 Grove Shield · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-9411f7846292008faf"
        ],
        [
          "Mbed Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9314f0a5a8d895f75f"
        ],
        [
          "Motor Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e74acb5fa3062d1a14"
        ],
        [
          "NFC Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ce826f8bec58242641"
        ],
        [
          "RS-485 Shield for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-rs-485-shield-for-raspberry-pi"
        ],
        [
          "RS-485 Shield for Raspberry Pi · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-rs-485-shield-for-raspberry-pi"
        ],
        [
          "RS232 Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f1b762a917eb8a0cd"
        ],
        [
          "Raspberry Pi Breakout Board V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-484fb596c42404bf51"
        ],
        [
          "Raspberry Pi Motor Driver Board V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b9c55548e5b3a79215"
        ],
        [
          "Raspberry Pi RS232 Board V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d943afbce934f575ba"
        ],
        [
          "Relay Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6aeb5e0870c0407e21"
        ],
        [
          "Relay Shield V3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-83e3ef9039a1017e79"
        ],
        [
          "Round Display for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-97304de8e4eba3d420"
        ],
        [
          "SD Card Shield V4.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0bd3959bed5fd4c416"
        ],
        [
          "Seeeduino Cloud",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f6083779010d881b32"
        ],
        [
          "Seeeduino Crypto (ATmega4809 ECC608)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f108aaa0da380f731b"
        ],
        [
          "Seeeduino GPRS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1d7e921e3904247e8c"
        ],
        [
          "Seeeduino Lotus",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06de7748e531b85b2f"
        ],
        [
          "Seeeduino Mega",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3c45046ee247bf482f"
        ],
        [
          "Seeeduino Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aee3cebfd65083aedf"
        ],
        [
          "Seeeduino Stalker V2.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-81647f2bd43b44ede6"
        ],
        [
          "Seeeduino Stalker V3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-841f15b713f34747aa"
        ],
        [
          "Seeeduino V4.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-79da39109c298c1c4c"
        ],
        [
          "SenseCAP Card Tracker T1000-E · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-93e8ed5cc8e7d6d1af"
        ],
        [
          "SenseCAP T1000 Tracker · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-50c907769be71a034c"
        ],
        [
          "SenseCAP T2000 Tracker · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-93fd6c4164c1453cf3"
        ],
        [
          "Small e-Paper Shield V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f85cd857916a872a69"
        ],
        [
          "Solar Charger Shield V2.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-826c092d15ca798f84"
        ],
        [
          "UartSBee V5",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cbc4d89eab0178569d"
        ],
        [
          "W5500 Ethernet Shield V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1e8d793f9b27cb4414"
        ],
        [
          "WM1302 LoRaWAN Gateway Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-wm1302-lorawan-gateway-module"
        ],
        [
          "Wifi Shield (Fi250) V1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6e6297bc9551ed2ac2"
        ],
        [
          "Wio Extension RTC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4dd0645e437d9bb35b"
        ],
        [
          "Wio Link",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-881e745251b7644609"
        ],
        [
          "Wio Lite MG126",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8bd6582e4235bc3775"
        ],
        [
          "Wio Lite W600",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-817835a4e7b98f45d8"
        ],
        [
          "Wio Node",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1d1d1bc4a94c83068b"
        ],
        [
          "Wio Tracker L2 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0cb846db3217a93759"
        ],
        [
          "XBee Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c4aab704827e8fa8e6"
        ],
        [
          "XIAO 0.96inch IPS Display (ESP32S3) · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3a832a8f02c1f6a4cd"
        ],
        [
          "XIAO CAN Bus Expansion Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bc55b23b3301baeb8e"
        ],
        [
          "XIAO ESP32C3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32c3"
        ],
        [
          "XIAO ESP32C5 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32c5"
        ],
        [
          "XIAO ESP32C6 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32c6"
        ],
        [
          "XIAO ESP32S3 & Wio-SX1262 Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32s3-wio-sx1262-kit"
        ],
        [
          "XIAO RA4M1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-ra4m1"
        ],
        [
          "XIAO STM32C5 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-xiao-stm32c5"
        ],
        [
          "XIAO ePaper Display Board EE04 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-123c024de4e07e9960"
        ],
        [
          "XIAO nRF52840 Sense · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf52840-sense"
        ],
        [
          "XIAO nRF52840 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-xiao-nrf52840"
        ],
        [
          "Xadow - 1.54 inch Touchscreen",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9741860a7ed890420c"
        ],
        [
          "Xadow - 3-Axis Accelerometer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8140d9f3e2e3bc859c"
        ],
        [
          "Xadow - 3-Axis Digital Accelerometer (±400g)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-760407a57add0c79b9"
        ],
        [
          "Xadow - BLE (Dual Model) V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7882531805d6e08aa0"
        ],
        [
          "Xadow - BLE Slave",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6c8de1d39d78b75c1e"
        ],
        [
          "Xadow - Barometer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-456f84f8bad3aa3e68"
        ],
        [
          "Xadow - Barometer BMP180",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-02d0f40df13ec735e8"
        ],
        [
          "Xadow - Buzzer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bdd41cb388ce2d746e"
        ],
        [
          "Xadow - Compass",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0572d7a186005e7de8"
        ],
        [
          "Xadow - Gesture V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5414779ffdbc65a2f0"
        ],
        [
          "Xadow - IMU 10DOF",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cb748eaee737a77b70"
        ],
        [
          "Xadow - IMU 9DOF",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7f96232cc48554253d"
        ],
        [
          "Xadow - Main Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-43a2f3a40bbde6d48a"
        ],
        [
          "Xadow - Motor Driver",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cf94c05464f1df9ad4"
        ],
        [
          "Xadow - Multichannel Gas Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e3a84d91705df46b1d"
        ],
        [
          "Xadow - Multichannel Gas Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-e3a84d91705df46b1d"
        ],
        [
          "Xadow - Q Touch Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3ed41ac2f7590b1856"
        ],
        [
          "Xadow - Q Touch Sensor · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-3ed41ac2f7590b1856"
        ],
        [
          "Xadow - RGB OLED 96x64",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b7a01acf3f960b5f03"
        ],
        [
          "Xadow - RGB OLED 96x64 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-b7a01acf3f960b5f03"
        ],
        [
          "Xadow Wearable Kit for Edison",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9487d629d3d167d1c6"
        ],
        [
          "mmWave Human Detection Sensor Kit (MR24HPC1)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e3199ac49cb857fde7"
        ],
        [
          "mmWave Human Detection Sensor Kit (MR24HPC1) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-e3199ac49cb857fde7"
        ],
        [
          "reComputer AI Industrial R2135 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-299914265863831ad1"
        ],
        [
          "reComputer Industrial R20xx · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b59a2c2c3e25128d7c"
        ],
        [
          "reComputer Industrial R21xx · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4d82cbc4a058e209e3"
        ],
        [
          "reComputer J1010 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c43745b5a06481df20"
        ],
        [
          "reComputer J1020 V2 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1aac133918fc097d3f"
        ],
        [
          "reComputer J3010 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-234003088cbdf81859"
        ],
        [
          "reComputer R1000 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2ab6a5daaffc0de1ce"
        ],
        [
          "reTerminal E10-1 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a9c04e448c0594475"
        ],
        [
          "reTerminal · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-gpio-device-reterminal"
        ]
      ]
    },
    {
      "heading": "SparkFun",
      "links": [
        [
          "Load Cell Amplifier HX711 Breakout Hookup Guide · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-sparkfun-986cce1a498a"
        ],
        [
          "Pro Micro - RP2350",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-rp2350-pro-micro-rp2350"
        ],
        [
          "Qwiic Twist Hookup Guide · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-sparkfun-986796aabfec"
        ],
        [
          "SparkFun Qwiic Button Hookup Guide · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-sparkfun-6f14efd964ef"
        ],
        [
          "Thing Plus - RP2040",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-rp2040-thing-plus-rp2040"
        ],
        [
          "Thing Plus - RP2350",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-rp2350-thing-plus-rp2350"
        ]
      ]
    }
  ]
},
 {
  "slug": "connector-maps-and-board-manuals",
  "title": "Connector maps and board manuals",
  "description": "First Edition / 2026 · Digital collection 2026.12.10",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds connector diagrams to 363 existing listings. The 336 distinct physical pinout drawings include 229 original Black Wire sheets available offline and 107 drawings or manual pages at manufacturer sites. Some boards and maker parts share the same drawing. Find 335 additional connector tables with 3,009 contact positions across the listings. The 18 new datasheet links cover Seeed Studio and Sipeed products. Manuals and schematics are listed separately. There are 1,433 listings awaiting a physical diagram and 3,641 awaiting a board or module datasheet.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.10/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.10/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.10/docs/EXPANSION-2026.12.10.md"
        ]
      ]
    },
    {
      "heading": "Match the board revision",
      "text": "Match the model and connector before wiring. On Raspberry Pi 500 and 500 Plus, use the rear panel numbers to orient the inverted header. For M5Stack HY2.0 cables, hold the plug above the leads and match the wire colors to the named port. On Waveshare boards, check the J or H number and PCB revision. Some sheets cover a single port.",
      "links": [
        [
          "See the drawings and board datasheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.10/docs/EXPANSION-2026.12.10.md"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-CanMV-K230D",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-canmv-k230d"
        ],
        [
          "BPI-M2 Berry",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-berry"
        ],
        [
          "BPI-M2 Magic",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-magic"
        ],
        [
          "BPI-M2 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-plus"
        ],
        [
          "BPI-M2 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-pro"
        ],
        [
          "BPI-M2 Super",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-super"
        ],
        [
          "BPI-M2 Ultra",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-ultra"
        ],
        [
          "BPI-M3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m3"
        ],
        [
          "BPI-M4",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m4"
        ],
        [
          "BPI-M4 Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m4-zero"
        ],
        [
          "BPI-M4S",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m4s"
        ],
        [
          "BPI-M5",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m5"
        ],
        [
          "BPI-M6",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m6"
        ],
        [
          "BPI-M64",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m64"
        ],
        [
          "BPI-M7",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m7"
        ],
        [
          "BPI-P2 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-p2-pro"
        ],
        [
          "BPI-P2 Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-p2-zero"
        ],
        [
          "BPI-R2 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-r2-pro"
        ],
        [
          "BPI-Secure-Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-secure-pi"
        ],
        [
          "BPI-W2",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-w2"
        ],
        [
          "BPI-W3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-w3"
        ]
      ]
    },
    {
      "heading": "DFRobot",
      "links": [
        [
          "Beetle BLE Board / DFR0339",
          "https://valleytech-black-wire-guide.pages.dev/?board=dfrobot-dfr0339"
        ],
        [
          "Beetle ESP32 WiFi Bluetooth Board / DFR0575",
          "https://valleytech-black-wire-guide.pages.dev/?board=dfrobot-dfr0575"
        ],
        [
          "Firebeetle 2 M0 Development Board / DFR0652",
          "https://valleytech-black-wire-guide.pages.dev/?board=dfrobot-dfr0652"
        ],
        [
          "Romeo ESP32-C3-MINI-1 Motor & Servo Control Board / DFR1063",
          "https://valleytech-black-wire-guide.pages.dev/?board=dfrobot-dfr1063"
        ]
      ]
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP32-C6-DevKitM-1-N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-c6-devkitm-1-n4"
        ],
        [
          "ESP32-C61-DevKitC-1-N8R2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-c61-devkitc-1-n8r2"
        ],
        [
          "ESP32-H2-DevKitM-1-N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-h2-devkitm-1-n4"
        ],
        [
          "ESP32-S2-DevKitC-1-N8R2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s2-devkitc-1-n8r2"
        ],
        [
          "ESP32-S3-DevKitC-1-N8R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-devkitc-1-n8r8"
        ],
        [
          "ESP8684-DevKitC-02C-N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp8684-devkitc-02c-n4"
        ],
        [
          "Saola 1 w/WROOM",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-saola-1-w-wroom"
        ],
        [
          "Saola 1 w/WROVER",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-saola-1-w-wrover"
        ]
      ]
    },
    {
      "heading": "LILYGO",
      "links": [
        [
          "TTGO T-Display ESP32 16M",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-esp32-ttgo-t-display-esp32-16m"
        ],
        [
          "TTGO T-Display ESP32 4M",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-esp32-ttgo-t-display-esp32-4m"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "AI Pyramid",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b5d19cbbec5a5c8ee7"
        ],
        [
          "AI Pyramid-Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-ai-pyramid-pro"
        ],
        [
          "ATOM Echo Smart Speaker",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-atom-echo-smart-speaker"
        ],
        [
          "Air Quality",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a3f46fbd1ee9fafcc"
        ],
        [
          "Air Quality v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c7abeb928b8dabd964"
        ],
        [
          "Atom DTU LoRaWAN-CN470",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-208741696f5b5c40f5"
        ],
        [
          "Atom Voice",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7241298c7f9e0d6a09"
        ],
        [
          "Atom VoiceS3R",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1c1077044dcd101eba"
        ],
        [
          "Atom-Matrix",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-41f8fa131b3051248e"
        ],
        [
          "AtomS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-db00a56414b9489bd5"
        ],
        [
          "AtomS3U ESP32S3 Dev Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-atoms3u-esp32s3-dev-kit"
        ],
        [
          "AtomU ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-atomu-esp32"
        ],
        [
          "Atomic ToUnit Base",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4c6dddf9466ba9c6e6"
        ],
        [
          "Base DIN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-776cf248a085c91f5b"
        ],
        [
          "Base Dual 16340",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b06551639f7a523f9f"
        ],
        [
          "Base M5GO Bottom",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8db6b3a7d82af5e109"
        ],
        [
          "Base M5GO Bottom2 v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f7de86290aace08049"
        ],
        [
          "Basic",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b39a307feb2956657f"
        ],
        [
          "Cap CC1101",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c9149fec7e585fb545"
        ],
        [
          "Chain Bridge",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-dbd35b902578999c85"
        ],
        [
          "Chain Return",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-826db93b53b37a89ef"
        ],
        [
          "Core Metal",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7248f9fc326a4d6853"
        ],
        [
          "Core2",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-core2"
        ],
        [
          "Core2 ESP32 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-core2-esp32-iot"
        ],
        [
          "Core2 For AWS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d43cf2169f45b52c21"
        ],
        [
          "Core2 For AWS v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e26c1d94097665811a"
        ],
        [
          "Core2 v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-core2-v1-1"
        ],
        [
          "Core2 v1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4bb8e8491bfda69bc4"
        ],
        [
          "CoreInk",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-96cbaa9b0a7a27839f"
        ],
        [
          "CoreS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3"
        ],
        [
          "CoreS3 ESP32 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3-esp32-iot"
        ],
        [
          "CoreS3 SE ESP32S3 IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cores3-se-esp32s3-iot"
        ],
        [
          "CoreS3 Thread BR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9a155c0d44af0ff70d"
        ],
        [
          "CoreS3-Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cores3-lite"
        ],
        [
          "CoreS3-SE",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cores3-se"
        ],
        [
          "Dial - Smart Rotary Knob with Touch Screen",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-dial-smart-rotary-knob-with-touch-screen"
        ],
        [
          "Dial v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2e468ee183dfdf8945"
        ],
        [
          "DinMeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-78312b711a6be4a8c3"
        ],
        [
          "DinMeter v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-dinmeter-v1-1"
        ],
        [
          "ESP32 Basic Core IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-esp32-basic-core-iot"
        ],
        [
          "Faces Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-faces-kit"
        ],
        [
          "Fire",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5b49f71851046f66df"
        ],
        [
          "M5GO-Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-m5go-lite"
        ],
        [
          "M5Paper ESP32 Dev Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5paper-esp32-dev-kit"
        ],
        [
          "M5Stack Din Meter w/ M5StampS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-din-meter-w-m5stamps3"
        ],
        [
          "M5Stack FIRE IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-fire-iot"
        ],
        [
          "M5StickC ESP32-PICO Mini IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stickc-esp32-pico-mini-iot"
        ],
        [
          "M5StickC PLUS ESP32-PICO Mini IoT",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-m5stickc-plus-esp32-pico-mini-iot"
        ],
        [
          "Module ExtPort For Core2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c560ffe2964a48351a"
        ],
        [
          "Module ExtPort For Core2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-c560ffe2964a48351a"
        ],
        [
          "Module13.2 QRCode",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b9e9cca64dddf0e6aa"
        ],
        [
          "NanoC6",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f896f8e97d84ac2686"
        ],
        [
          "Paper",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5654dd9b9e82931965"
        ],
        [
          "PaperColor",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-dcfd0558f06c475600"
        ],
        [
          "PowerHub",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6185da76f83b0f69dd"
        ],
        [
          "StackChan",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4cc4250cd910efda18"
        ],
        [
          "StamPLC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a88a1fadbe8a66e238"
        ],
        [
          "StickC-Plus SE",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-33e2cea8feb8e51971"
        ],
        [
          "StickS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-baa53577358800c353"
        ],
        [
          "StickT2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b62f34dd7646a14976"
        ],
        [
          "StopWatch",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e457087f1495af50c8"
        ],
        [
          "Tab5",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f638cdc063642c1013"
        ],
        [
          "Tough",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-16add3f5d8350cb185"
        ],
        [
          "Unit 2Relay",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-65eb2a314dd301abcc"
        ],
        [
          "Unit 2Relay · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-65eb2a314dd301abcc"
        ],
        [
          "Unit AC Measure",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-unit-ac-measure"
        ],
        [
          "Unit AC Measure · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-m5stack-expansion-unit-ac-measure"
        ],
        [
          "Unit ADC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0cbb8cb1ff28e5754b"
        ],
        [
          "Unit ADC · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-0cbb8cb1ff28e5754b"
        ],
        [
          "Unit AudioPlayer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5beb5c4cbdf08dc7a4"
        ],
        [
          "Unit AudioPlayer · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-5beb5c4cbdf08dc7a4"
        ],
        [
          "Unit BMM350 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-m5stack-unit-bmm350"
        ],
        [
          "Unit ByteSwitch",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-49a7e629a0418a8886"
        ],
        [
          "Unit ByteSwitch · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-49a7e629a0418a8886"
        ],
        [
          "Unit CO2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f2b5b135d118cd8838"
        ],
        [
          "Unit CO2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-f2b5b135d118cd8838"
        ],
        [
          "Unit CardKB2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-399179cf665cf2d916"
        ],
        [
          "Unit CardKB2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-399179cf665cf2d916"
        ],
        [
          "Unit Cat1-CN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d282e51761a64c9876"
        ],
        [
          "Unit Cat1-CN · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-d282e51761a64c9876"
        ],
        [
          "Unit ChainBus",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-676c051d840ed74fac"
        ],
        [
          "Unit ChainBus · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-676c051d840ed74fac"
        ],
        [
          "Unit Color",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9a0f004d0cc6c8536e"
        ],
        [
          "Unit Color · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-9a0f004d0cc6c8536e"
        ],
        [
          "Unit DAC2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-18ed5c1f767cc2e793"
        ],
        [
          "Unit DAC2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-18ed5c1f767cc2e793"
        ],
        [
          "Unit DDS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a314d8882fe8ac2fe"
        ],
        [
          "Unit DDS · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-4a314d8882fe8ac2fe"
        ],
        [
          "Unit DMX",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1c76a6c25ec80de5ed"
        ],
        [
          "Unit DMX · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-1c76a6c25ec80de5ed"
        ],
        [
          "Unit DoF10 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-m5stack-unit-dof10"
        ],
        [
          "Unit DoF6 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-m5stack-unit-dof6"
        ],
        [
          "Unit DoF9 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-m5stack-unit-dof9"
        ],
        [
          "Unit Glass2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3cae9c1bced8e16a80"
        ],
        [
          "Unit Glass2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-3cae9c1bced8e16a80"
        ],
        [
          "Unit Laser RX",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4a0ca9b6dca33a5d46"
        ],
        [
          "Unit Laser RX · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-4a0ca9b6dca33a5d46"
        ],
        [
          "Unit Limit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2527d2ea1ad559d94d"
        ],
        [
          "Unit Limit · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-2527d2ea1ad559d94d"
        ],
        [
          "Unit MQ",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-30f44e0d1f3cddc27a"
        ],
        [
          "Unit MQ · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-30f44e0d1f3cddc27a"
        ],
        [
          "Unit Mini PDM",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-018e46d081f1e9de6a"
        ],
        [
          "Unit Mini PDM · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-018e46d081f1e9de6a"
        ],
        [
          "Unit OLED",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ee98e1a23278e9d676"
        ],
        [
          "Unit OLED · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-ee98e1a23278e9d676"
        ],
        [
          "Unit PIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ab6064cda4c6d6cbe9"
        ],
        [
          "Unit PIR · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-ab6064cda4c6d6cbe9"
        ],
        [
          "Unit PaHub",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ba9e5f605961dcedee"
        ],
        [
          "Unit PaHub v2.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2d9e671dd6280fac66"
        ],
        [
          "Unit PaHub v2.1 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-2d9e671dd6280fac66"
        ],
        [
          "Unit PaHub · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-ba9e5f605961dcedee"
        ],
        [
          "Unit QRCode",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1ca67ec53bf2a3ce3a"
        ],
        [
          "Unit QRCode · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-1ca67ec53bf2a3ce3a"
        ],
        [
          "Unit RCA",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cfb551b6de8e6c1587"
        ],
        [
          "Unit RCA · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-cfb551b6de8e6c1587"
        ],
        [
          "Unit Reflective IR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3d09118d5e48953680"
        ],
        [
          "Unit Reflective IR · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-3d09118d5e48953680"
        ],
        [
          "Unit Relay",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d68745531c69f4b7db"
        ],
        [
          "Unit Relay · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-d68745531c69f4b7db"
        ],
        [
          "Unit Scales",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5b205f64cb5a1f17ef"
        ],
        [
          "Unit Scales · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-5b205f64cb5a1f17ef"
        ],
        [
          "Unit Thermal2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0e3122dd0f2d467be1"
        ],
        [
          "Unit Thermal2 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-0e3122dd0f2d467be1"
        ],
        [
          "Unit TimerPWR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d3430af2798820c2fa"
        ],
        [
          "Unit TimerPWR · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-d3430af2798820c2fa"
        ],
        [
          "Unit Weight-I2C",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3f04e1ad26e264e446"
        ],
        [
          "Unit Weight-I2C · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-3f04e1ad26e264e446"
        ],
        [
          "VAMeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e1d2f2e92df36ccd92"
        ]
      ]
    },
    {
      "heading": "Pimoroni",
      "links": [
        [
          "Pimoroni Pico LiPo (4MB)",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-rp2040-pico-lipo-4mb"
        ],
        [
          "Tiny 2040 (2MB)",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-rp2040-tiny-2040-2mb"
        ],
        [
          "Tiny 2040 (8MB)",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-rp2040-tiny-2040-8mb"
        ]
      ]
    },
    {
      "heading": "RAKwireless",
      "links": [
        [
          "RAK19001",
          "https://valleytech-black-wire-guide.pages.dev/?board=rakwireless-expansion-rak19001"
        ],
        [
          "RAK19001 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-rakwireless-expansion-rak19001"
        ],
        [
          "RAK811-Breakout-Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=rakwireless-other-rak811-breakout-board"
        ],
        [
          "RAK811-Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=rakwireless-other-rak811-module"
        ]
      ]
    },
    {
      "heading": "Raspberry Pi",
      "links": [
        [
          "Compute Module 4 IO Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-compute-module-4-io-board"
        ],
        [
          "Compute Module 5 IO Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-compute-module-5-io-board"
        ],
        [
          "Pi 4 Model B",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-pi-4-model-b"
        ],
        [
          "RPi3 B",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-rpi3-b"
        ],
        [
          "Raspberry Pi 3 Model A+",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-3-model-a"
        ],
        [
          "Raspberry Pi 3 Model B+",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-3-model-b"
        ],
        [
          "Raspberry Pi 5",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-5"
        ],
        [
          "Raspberry Pi 500",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-500"
        ],
        [
          "Raspberry Pi 500 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-500-plus"
        ],
        [
          "Raspberry Pi Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero"
        ],
        [
          "Raspberry Pi Zero W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-w"
        ],
        [
          "Raspberry Pi Zero WH",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-wh"
        ]
      ]
    },
    {
      "heading": "STMicroelectronics",
      "links": [
        [
          "NUCLEO-F031K6",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f031k6"
        ],
        [
          "NUCLEO-F042K6",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f042k6"
        ],
        [
          "NUCLEO-F207ZG",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f207zg"
        ],
        [
          "NUCLEO-F303K8",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f303k8"
        ],
        [
          "NUCLEO-F303ZE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f303ze"
        ],
        [
          "NUCLEO-F429ZI",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f429zi"
        ],
        [
          "NUCLEO-F446ZE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f446ze"
        ],
        [
          "NUCLEO-F746ZG",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f746zg"
        ],
        [
          "NUCLEO-F767ZI",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f767zi"
        ],
        [
          "STM32F469I-DISCO",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-stm32f469i-disco"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "24GHz mmWave for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9196615d93d4734b0d"
        ],
        [
          "4A Motor Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e3bee503f79ffc95d9"
        ],
        [
          "AI Assistant (STM32N657)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-127efc76086a5f08cd"
        ],
        [
          "Arch GPRS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-336396f404881e0a83"
        ],
        [
          "Base Shield V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7dcfd81099ece50e65"
        ],
        [
          "BeagleBone Green",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-be7cc52b09843da466"
        ],
        [
          "Bluetooth Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-46065da89493865d31"
        ],
        [
          "Bluetooth Shield V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-11f5675979fe1c1234"
        ],
        [
          "CAN-BUS Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-82e0c9235720f8e4b0"
        ],
        [
          "COB LED Driver Board for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0779a1bafc1bf0d053"
        ],
        [
          "EL Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b8e4a52c1bf4f3f9ec"
        ],
        [
          "Eagleye 530s",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-eagleye-530s"
        ],
        [
          "Edge Box RPi-200",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a9d27e11131283217b"
        ],
        [
          "EdgeBox-ESP-100",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b767d4380f07dca705"
        ],
        [
          "Ethernet Shield V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-477b72e580c41d2dcd"
        ],
        [
          "GPRS Shield V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-71023119c4e0204aef"
        ],
        [
          "Grove - Base Shield for IOIO-OTG",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c219ddbb601c475420"
        ],
        [
          "Grove - Base Shield for IOIO-OTG · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-c219ddbb601c475420"
        ],
        [
          "Grove - Mega Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a4388d63a62bacb53d"
        ],
        [
          "Grove - Mega Shield · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-a4388d63a62bacb53d"
        ],
        [
          "Grove - Protoshield",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-9c816d9f975c7f0db0"
        ],
        [
          "Grove - Protoshield · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-9c816d9f975c7f0db0"
        ],
        [
          "Grove Base HAT",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e3a347ef6612592656"
        ],
        [
          "Grove Base HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-e3a347ef6612592656"
        ],
        [
          "Grove Basic Kit for Raspberry Pi Pico",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-basic-kit-for-raspberry-pi-pico"
        ],
        [
          "Grove Basic Kit for Raspberry Pi Pico · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-basic-kit-for-raspberry-pi-pico"
        ],
        [
          "Grove Cape for BeagleBone Series",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8f6616a53c6803d732"
        ],
        [
          "Grove Cape for BeagleBone Series · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-source-board-8f6616a53c6803d732"
        ],
        [
          "Grove Shield for Arduino Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-shield-for-arduino-nano"
        ],
        [
          "Grove Shield for Arduino Nano · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-shield-for-arduino-nano"
        ],
        [
          "Grove Shield for Pi Pico V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-shield-for-pi-pico-v1-0"
        ],
        [
          "Grove Shield for Pi Pico V1.0 · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-shield-for-pi-pico-v1-0"
        ],
        [
          "Grove Shield for Wio Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-grove-shield-for-wio-lite"
        ],
        [
          "Grove Shield for Wio Lite · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-grove-shield-for-wio-lite"
        ],
        [
          "IO Expander for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5b3ae6e603546a5545"
        ],
        [
          "J202 Carrier Board · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c23c330b669652db37"
        ],
        [
          "J401-Mini Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d6c8ce7a020faa7bcc"
        ],
        [
          "J501 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3231b0b4eb40cd42ba"
        ],
        [
          "Music Shield V2.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2eeb4df5cafb6816af"
        ],
        [
          "Protoshield Kit for Arduino",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8d91194d92869ea61f"
        ],
        [
          "Relay Shield V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fa842f6706aa8b0e1c"
        ],
        [
          "Robotics J401 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5d54dc68faf9496bcc"
        ],
        [
          "Seeeduino Ethernet",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d961153f752c60f409"
        ],
        [
          "Seeeduino Lite",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fa2828bb33736dc422"
        ],
        [
          "SenseCAP Watcher",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-77ca519cf5f8247c4a"
        ],
        [
          "Starter Shield EN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b932254fe511e4237b"
        ],
        [
          "USB To Uart 3V3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8b3ee5760ce281c8f4"
        ],
        [
          "USB To Uart 5V",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-60b8a0e4ad9ffdfd90"
        ],
        [
          "USB To Uart 5V-3V3",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-06371a7dd03c1eeea5"
        ],
        [
          "Wifi Shield V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d0ca02c8c62437c9af"
        ],
        [
          "Wifi Shield V1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ce1f990d20c98b6b79"
        ],
        [
          "Wio Terminal Chassis - Battery (650mAh)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-51eb849298243e37e1"
        ],
        [
          "Wio-LR2021 · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-existing-seeed-studio-expansion-wio-lr2021"
        ],
        [
          "Wio-LR2021 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-expansion-wio-lr2021"
        ],
        [
          "Wio-S3 Wireless Module · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-wio-s3-wireless-module"
        ],
        [
          "XIAO CAN Bus Expansion Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bc55b23b3301baeb8e"
        ],
        [
          "XIAO ESP32S3 Plus · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32s3-plus"
        ],
        [
          "XIAO ESP32S3 Sense · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32s3-sense"
        ],
        [
          "XIAO ESP32S3 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-esp32-xiao-esp32s3"
        ],
        [
          "Xadow - BLE",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d1f05dd33e46312345"
        ],
        [
          "Xadow - Duino",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f14ef57c3dbead5c50"
        ],
        [
          "Xadow - M0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7fd009287a0f9932df"
        ],
        [
          "ePaper Breakout Board for XIAO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0238ffd3a86f18796a"
        ],
        [
          "reComputer Classic J501 · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-sbc-recomputer-classic-j501"
        ],
        [
          "reComputer Industrial R20xx",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b59a2c2c3e25128d7c"
        ],
        [
          "reComputer Mini J3010",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e9d9af7d1114221e3e"
        ],
        [
          "reComputer Mini J3011",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5fbb170630fc19a33d"
        ],
        [
          "reComputer R1100",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-113b9f4130aafe6eec"
        ],
        [
          "reComputer Robotics J3010",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5c1db1d671dea0dbc2"
        ],
        [
          "reComputer Robotics J501",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6f48011d267f2d1ef4"
        ],
        [
          "reComputer Super J3011",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7cf65477191ee9846a"
        ],
        [
          "reSpeaker Core V2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ef3849c9841f7e80da"
        ],
        [
          "reSpeaker USB 4-Mic Array XVF3000 V3.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d621c05b7c575ff0d3"
        ],
        [
          "reTerminal DM",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-20a7df6f0ca907b518"
        ]
      ]
    },
    {
      "heading": "Sipeed",
      "links": [
        [
          "Maix Bit AIoT Developer Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-other-maix-bit-aiot-developer-kit"
        ],
        [
          "Maix Go AIoT Developer Kit · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-other-maix-go-aiot-developer-kit"
        ],
        [
          "Maix M1 / M1W modules · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-maix-m1-m1w"
        ],
        [
          "Tang Nano 1K · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-tang-nano-1k"
        ],
        [
          "Tang Nano 20K · Maker parts · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-sipeed-tang-nano-20k"
        ],
        [
          "Tang Nano 20K · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-tang-nano-20k"
        ],
        [
          "Tang Nano · datasheet",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-tang-nano"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "0.91inch OLED Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-9a5a6596f5ff"
        ],
        [
          "0.95inch RGB OLED (A) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-5ac502d2453f"
        ],
        [
          "0.95inch RGB OLED (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-ccb8a9d6d370"
        ],
        [
          "0.96inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-919a4c1e2397"
        ],
        [
          "0.96inch OLED (A) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-373c12f5f380"
        ],
        [
          "0.96inch OLED (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-5275c80a3c4f"
        ],
        [
          "1.14inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-a8bb3247b32e"
        ],
        [
          "1.28inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-9926a68263bc"
        ],
        [
          "1.3inch OLED (A) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-34cae83a82fb"
        ],
        [
          "1.3inch OLED (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-85832ce2eb1a"
        ],
        [
          "1.3inch OLED Module (C) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-cfe7acc968c7"
        ],
        [
          "1.54inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-41d89c7fc84c"
        ],
        [
          "1.54inch e-Paper Module (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-d0854e2e3aac"
        ],
        [
          "1.54inch e-Paper Module (C) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-b620a7fafe92"
        ],
        [
          "1.54inch e-Paper Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-650eb3657ddc"
        ],
        [
          "1.5inch OLED Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-ace990e37982"
        ],
        [
          "1.5inch RGB OLED Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-570622d23479"
        ],
        [
          "1.64inch e-Paper Module (G) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-215ef83b82ed"
        ],
        [
          "10.3inch e-Paper HAT (D) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-550c10c9a80a"
        ],
        [
          "10.3inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-1108cb7746dd"
        ],
        [
          "12.48inch e-Paper Module (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-7f5c496e7ca7"
        ],
        [
          "12.48inch e-Paper Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-24322c40a629"
        ],
        [
          "13.3inch e-Paper HAT (K) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-2321eac99561"
        ],
        [
          "13.3inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-0a7b41d142f9"
        ],
        [
          "2.13inch e-Paper Cloud Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-d97e93508b6f"
        ],
        [
          "2.13inch e-Paper HAT (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-3345ab94c78d"
        ],
        [
          "2.13inch e-Paper HAT (D) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-16f7dc0a1d9b"
        ],
        [
          "2.13inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-bd07805881af"
        ],
        [
          "2.23inch OLED HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-2442ca9ad5a2"
        ],
        [
          "2.4inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-ab108237da08"
        ],
        [
          "2.66inch e-Paper Module (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-8039850471d4"
        ],
        [
          "2.66inch e-Paper Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-6773e8d3e990"
        ],
        [
          "2.7inch e-Paper HAT (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-7bf8c5902568"
        ],
        [
          "2.7inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-4471a6117c04"
        ],
        [
          "2.8inch Resistive Touch LCD · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-91a5be63d277"
        ],
        [
          "2.9inch Touch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-faad3351cbb4"
        ],
        [
          "2.9inch e-Paper HAT (D) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-95878eb54795"
        ],
        [
          "2.9inch e-Paper Module (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-ad87a11a3c9b"
        ],
        [
          "2.9inch e-Paper Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-d69b009b4393"
        ],
        [
          "2inch LCD Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-1cd781a89574"
        ],
        [
          "3.52inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-e2262dadb5e8"
        ],
        [
          "3.7inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-f052759af7bf"
        ],
        [
          "3inch e-Paper Module (G) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-6861e5e11fc6"
        ],
        [
          "4.01inch e-Paper HAT (F) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-95f16767c5b0"
        ],
        [
          "4.2inch e-Paper Module (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-1ce8fb9f0b76"
        ],
        [
          "4.2inch e-Paper Module (C) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-4b51a4011fe6"
        ],
        [
          "4.2inch e-Paper Module · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-7ad311da1c26"
        ],
        [
          "5.65inch e-Paper Module (F) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-dda30e9fd090"
        ],
        [
          "5.83inch e-Paper HAT (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-6a6c3a42824b"
        ],
        [
          "5.83inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-84506f22447b"
        ],
        [
          "6inch HD e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-227ca87dad49"
        ],
        [
          "6inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-476460b2cfcd"
        ],
        [
          "7.3inch e-Paper HAT (G) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-c1e1bc056690"
        ],
        [
          "7.5inch HD e-Paper HAT (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-b350e0bcb5a6"
        ],
        [
          "7.5inch HD e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-79b43c26938d"
        ],
        [
          "7.5inch e-Paper HAT (B) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-b98c577cb381"
        ],
        [
          "7.5inch e-Paper HAT (C) · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-cd213f214956"
        ],
        [
          "7.5inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-e35cd3f2ab4a"
        ],
        [
          "7.8inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-57eb73e46ab7"
        ],
        [
          "9.7inch e-Paper HAT · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-1323e6016990"
        ],
        [
          "E-Paper ESP32 Driver Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-e-paper-esp32-driver-board"
        ],
        [
          "E-Paper ESP8266 Driver Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-e-paper-esp8266-driver-board"
        ],
        [
          "ESP32-C6-GEEK",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-geek"
        ],
        [
          "ESP32-C6-LCD-2.73",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-lcd-2-73"
        ],
        [
          "ESP32-C6-ePaper-1.54",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c6-epaper-1-54"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-3.4C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-3-4c"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-4C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-4c"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-7B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-7b"
        ],
        [
          "ESP32-P4-WIFI6-Touch-LCD-XC",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-p4-wifi6-touch-lcd-xc"
        ],
        [
          "ESP32-S3-DualEye-LCD-1.28",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-dualeye-lcd-1-28"
        ],
        [
          "ESP32-S3-DualEye-Touch-LCD-1.28",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-dualeye-touch-lcd-1-28"
        ],
        [
          "ESP32-S3-LCD-3.16",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-lcd-3-16"
        ],
        [
          "ESP32-S3-RGB-Matrix",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-rgb-matrix"
        ],
        [
          "ESP32-S3-Touch-AMOLED-1.75",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-amoled-1-75"
        ],
        [
          "ESP32-S3-Touch-LCD-1.85B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-1-85b"
        ],
        [
          "ESP32-S3-Touch-LCD-3.49",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-3-49"
        ],
        [
          "ESP32-S3-Touch-LCD-4",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-4"
        ],
        [
          "ESP32-S3-Touch-LCD-4.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-4-3"
        ],
        [
          "ESP32-S3-Touch-LCD-7",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-7"
        ],
        [
          "ESP32-S3-Touch-LCD-7B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-touch-lcd-7b"
        ],
        [
          "ESP32-S3-ePaper-1.54",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-epaper-1-54"
        ],
        [
          "ESP32-S3-ePaper-13.3E6",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-s3-epaper-13-3e6"
        ],
        [
          "Open051C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open051c"
        ],
        [
          "Open103V",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open103v"
        ],
        [
          "Open103Z",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open103z"
        ],
        [
          "Open107V",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open107v"
        ],
        [
          "Open1114",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open1114"
        ],
        [
          "Open205R-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open205r-c"
        ],
        [
          "Open32F3-D",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open32f3-d"
        ],
        [
          "Open405R-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open405r-c"
        ],
        [
          "Open407I-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open407i-c"
        ],
        [
          "Open407Z-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open407z-c"
        ],
        [
          "Open429I-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open429i-c"
        ],
        [
          "Open429Z-D",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-open429z-d"
        ],
        [
          "RP2040-GEEK",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2040-rp2040-geek"
        ],
        [
          "RP2040-PiZero",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2040-rp2040-pizero"
        ],
        [
          "RP2350-GEEK",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-geek"
        ],
        [
          "RP2350-PiZero",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-pizero"
        ],
        [
          "RP2350-Touch-AMOLED-1.75",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-touch-amoled-1-75"
        ],
        [
          "RP2350-Touch-LCD-4",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-touch-lcd-4"
        ],
        [
          "RP2350-Touch-LCD-7",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-touch-lcd-7"
        ],
        [
          "RP2350-Touch-ePaper-1.54",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-rp2350-rp2350-touch-epaper-1-54"
        ],
        [
          "Servo Driver with ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-servo-driver-with-esp32"
        ],
        [
          "UNO PLUS",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-other-uno-plus"
        ],
        [
          "UPS Module Mini · Maker parts",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=maker-waveshare-f9cdecc7e49d"
        ]
      ]
    }
  ]
},
 {
  "slug": "c5-recovery-and-header-maps",
  "title": "C5 recovery and header maps",
  "description": "First Edition / 2026 · Digital collection 2026.12.9",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds physical connector maps to 70 existing listings and introduces the GLYPH S3 Lucid and GLYPH S3 Motor Driver. The 76 distinct physical pinout drawings include 42 original Black Wire diagrams available offline and 34 drawings hosted by manufacturers. Find 34 FriendlyELEC header maps, 25 WeAct Studio models and Seeed Studio module and carrier connections. Use the 54 tables accompanying these maps to look up 1,478 contact positions. Check the connector and revision on each sheet. One header does not cover a whole board. The guide now identifies board or module datasheets for 434 of 4,093 listings, up 43. Manuals, product briefs and chip datasheets are listed separately.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.9/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.9/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.9/docs/EXPANSION-2026.12.9.md"
        ]
      ]
    },
    {
      "heading": "Match the board revision",
      "text": "Six additional ESP32-C5 listings have a connector map. Check the GLYPH C5 label corrections, the ToughC5 main-board JP3 socket and the Waveshare 3.5-C J3 selector notes before wiring. On the Espressif ESP32-P4X-C5 and both Wireless-Tag boards, check which processor owns each connector. High Boy V2_03 has 18 schematic contacts for the P4. The manufacturer has not confirmed the physical pin 1 end. Do not infer the wiring order from the tables.",
      "links": [
        [
          "High Boy V2_03 · schematic numbers only",
          "https://valleytech-black-wire-guide.pages.dev/?board=high-code-gpio-device-high-boy-production-version"
        ],
        [
          "High Code · connector orientation warning",
          "https://github.com/HighCodeh/TentacleOS/blob/d52521c5c0ee61c44200503ec56a3fd70c8f9728/docs/pins/README.md#v203-external-module-header"
        ]
      ]
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP32-P4X-C5-Function-EV-Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-p4x-c5-function-ev-board"
        ]
      ]
    },
    {
      "heading": "FriendlyELEC",
      "links": [
        [
          "NanoPC-T2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t2"
        ],
        [
          "NanoPC-T3",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t3"
        ],
        [
          "NanoPC-T3 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t3-plus"
        ],
        [
          "NanoPC-T4",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t4"
        ],
        [
          "NanoPC-T6",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopc-t6"
        ],
        [
          "NanoPi 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-2"
        ],
        [
          "NanoPi 2 Fire",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-2-fire"
        ],
        [
          "NanoPi Fire2A",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-fire2a"
        ],
        [
          "NanoPi Fire3",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-fire3"
        ],
        [
          "NanoPi K1 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-k1-plus"
        ],
        [
          "NanoPi K2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-k2"
        ],
        [
          "NanoPi M1",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m1"
        ],
        [
          "NanoPi M1 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m1-plus"
        ],
        [
          "NanoPi M2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m2"
        ],
        [
          "NanoPi M2A",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m2a"
        ],
        [
          "NanoPi M3",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m3"
        ],
        [
          "NanoPi M4 2GB",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m4-2gb"
        ],
        [
          "NanoPi M4 4GB",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m4-4gb"
        ],
        [
          "NanoPi M4B",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m4b"
        ],
        [
          "NanoPi M4V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m4v2"
        ],
        [
          "NanoPi M5 LPDDR4X",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m5-lpddr4x"
        ],
        [
          "NanoPi M5 LPDDR5",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m5-lpddr5"
        ],
        [
          "NanoPi M6",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m6"
        ],
        [
          "NanoPi M6V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-m6v2"
        ],
        [
          "NanoPi NEO2 Black",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-neo2-black"
        ],
        [
          "NanoPi NEO3",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-neo3"
        ],
        [
          "NanoPi NEO3 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-neo3-plus"
        ],
        [
          "NanoPi NEO4",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-neo4"
        ],
        [
          "NanoPi R2C",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r2c"
        ],
        [
          "NanoPi R4S 1GB",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r4s-1gb"
        ],
        [
          "NanoPi R4S 4GB",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r4s-4gb"
        ],
        [
          "NanoPi R6C",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-r6c"
        ],
        [
          "NanoPi S2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-s2"
        ],
        [
          "NanoPi Zero2",
          "https://valleytech-black-wire-guide.pages.dev/?board=friendlyelec-nanopi-zero2"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "ToughC5",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-toughc5"
        ]
      ]
    },
    {
      "heading": "PCB Cupid",
      "links": [
        [
          "GLYPH C5",
          "https://valleytech-black-wire-guide.pages.dev/?board=pcbcupid-esp32-glyph-c5"
        ],
        [
          "GLYPH S3 Lucid",
          "https://valleytech-black-wire-guide.pages.dev/?board=pcbcupid-glyph-s3-lucid-gd008"
        ],
        [
          "GLYPH S3 Motor Driver",
          "https://valleytech-black-wire-guide.pages.dev/?board=pcbcupid-glyph-s3-motor-driver-gd011"
        ],
        [
          "Glyph Mini 2040",
          "https://valleytech-black-wire-guide.pages.dev/?board=pcbcupid-rp2040-glyph-mini-2040"
        ],
        [
          "Pcbcupid GLYPH S3",
          "https://valleytech-black-wire-guide.pages.dev/?board=pcbcupid-esp32-glyph-s3"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "Mini J501 Carrier Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-452a66d3eb8fbd3417"
        ],
        [
          "Wio-E5 STM32WLE5JC Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-other-wio-e5-stm32wle5jc-module"
        ],
        [
          "Wio-WM1110 Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bea007a7950ac7b820"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-C5-Touch-LCD-3.5",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c5-touch-lcd-3-5"
        ]
      ]
    },
    {
      "heading": "WeAct Studio",
      "links": [
        [
          "AT32F405 48Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-at32f405-48pin-core-board"
        ],
        [
          "CH32V003 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ch32v003-core-board"
        ],
        [
          "CH32V00x Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ch32v00x-core-board"
        ],
        [
          "CH32X035 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ch32x035-core-board"
        ],
        [
          "CH552 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ch552-core-board"
        ],
        [
          "MSPM0G3507 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-mspm0g3507-core-board"
        ],
        [
          "MiniSTM32H723",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ministm32h723"
        ],
        [
          "MiniSTM32H7xx",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ministm32h7xx"
        ],
        [
          "RA4M1 64Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-ra4m1-64pin-core-board"
        ],
        [
          "STM32C5 100Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32c5-100pin-core-board"
        ],
        [
          "STM32C5 48Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32c5-48pin-core-board"
        ],
        [
          "STM32F4 64Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32f4-64pin-core-board"
        ],
        [
          "STM32G0B1 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32g0b1-core-board"
        ],
        [
          "STM32G0xxC0xx Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32g0xxc0xx-core-board"
        ],
        [
          "STM32G4 100Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32g4-100pin-core-board"
        ],
        [
          "STM32G431 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32g431-core-board"
        ],
        [
          "STM32G474 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32g474-core-board"
        ],
        [
          "STM32H5 100Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32h5-100pin-core-board"
        ],
        [
          "STM32H5 64Pin Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32h5-64pin-core-board"
        ],
        [
          "STM32H503 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32h503-core-board"
        ],
        [
          "STM32H523 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32h523-core-board"
        ],
        [
          "STM32H7R3Zx Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32h7r3zx-core-board"
        ],
        [
          "STM32U585Cx Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32u585cx-core-board"
        ],
        [
          "STM32WB55 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32wb55-core-board"
        ],
        [
          "STM32WBA6xCx Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-other-stm32wba6xcx-core-board"
        ]
      ]
    },
    {
      "heading": "Wireless-Tag",
      "links": [
        [
          "WT99P4C5-S1",
          "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt99p4c5-s1"
        ],
        [
          "WTDKP4C5-S1",
          "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wtdkp4c5-s1"
        ]
      ]
    }
  ]
},
 {
  "slug": "esp32-s31-and-c5-pinouts",
  "title": "ESP32-S31 and C5 pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.8",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds 23 listings and revises 21 others across ten brands. The 44 distinct physical pinout drawings include 14 original Black Wire sheets available offline and 30 diagrams hosted by manufacturers. Browse WeAct Studio, ESP32-S31 and ESP32-C5 boards alongside 16 RAKwireless WisBlock modules. Search 815 positions across 49 connector tables. The WeAct ESP32-S31-A V1.0 sheet covers H1, H2 and H3. Some sheets cover one connector only. Check the scope beside each drawing. The guide now lists board or module datasheets for 391 of 4,091 entries. The links panel puts model documentation first and identifies chip datasheets separately.",
      "links": [
        [
          "Family index and remaining gaps",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.8/docs/ESP32-S31-C5.md"
        ],
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.8/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.8/docs/EXPANSION-2026.12.8.md"
        ]
      ]
    },
    {
      "heading": "Match the board revision",
      "text": "Match the module suffix before using GPIO15. On the Espressif ESP32-C5-DevKitC-1 with SPI PSRAM, J3 pin 6 is reserved. On the WeAct ESP32-C5-A, read H1 and H3 from the antenna toward the USB connectors. The image transcription counts up from the USB end, so H3 pin 6 appears as Entry 11 on the right header. N/15 is reserved on the N16R8 module. For ESP-Mosaico, choose the correct CoreBoard revision and follow the rear view. H1 is rotated 180° relative to H2. Both sheets leave the disputed alternate function of H2 pin 3 unassigned."
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP-Mosaico V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp-mosaico"
        ],
        [
          "ESP-Mosaico V1.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp-mosaico-v1-2"
        ],
        [
          "ESP32-C5-DevKitC-1-N8R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-c5-devkitc-1-n8r8"
        ],
        [
          "ESP32-S31-FUNCTION-COREBOARD-1",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s31-function-coreboard-1"
        ],
        [
          "ESP32-S31-KORVO-1",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s31-korvo-1"
        ]
      ]
    },
    {
      "heading": "Lifex",
      "links": [
        [
          "ESP32-C5 Tux Dev Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=lifex-esp32-c5-tux-mini-v03"
        ]
      ]
    },
    {
      "heading": "MuseLab",
      "links": [
        [
          "nanoESP32-C5",
          "https://valleytech-black-wire-guide.pages.dev/?board=muselab-esp32-nanoesp32-c5"
        ]
      ]
    },
    {
      "heading": "NiceMCU",
      "links": [
        [
          "NiceMCU-C5-2.8IPS",
          "https://valleytech-black-wire-guide.pages.dev/?board=nicemcu-c5-2-8ips-v1-0"
        ]
      ]
    },
    {
      "heading": "RAKwireless",
      "links": [
        [
          "RAK12027 WisBlock Earthquake Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12027"
        ],
        [
          "RAK12028 WisBlock T-Beam-Fork Connector Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12028"
        ],
        [
          "RAK12029 WisBlock Inductive Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12029"
        ],
        [
          "RAK12031 WisBlock T-Beam-Fork Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12031"
        ],
        [
          "RAK12033 WisBlock 6-Axis Accelerometer Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12033"
        ],
        [
          "RAK12034 WisBlock 9-Axis Accelerometer Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12034"
        ],
        [
          "RAK12037 WisBlock CO2 Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12037"
        ],
        [
          "RAK12047 WisBlock VOC Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12047"
        ],
        [
          "RAK12052 WisBlock Thermal IR Array Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12052"
        ],
        [
          "RAK13101 WisBlock GSM/GPRS Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13101"
        ],
        [
          "RAK13300 WisBlock LPWAN Wireless Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13300"
        ],
        [
          "RAK17000 WisBlock Motor Control Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak17000"
        ],
        [
          "RAK18001 WisBlock Buzzer Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak18001"
        ],
        [
          "RAK18040 WisBlock Audio Analog Microphone to I2S Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak18040"
        ],
        [
          "RAK19002 WisBlock Boost Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak19002"
        ],
        [
          "RAK19006 WisBlock Wireless Charge Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak19006"
        ]
      ]
    },
    {
      "heading": "Soldered",
      "links": [
        [
          "NULA Dual ESP32-C5",
          "https://valleytech-black-wire-guide.pages.dev/?board=soldered-esp32-nula-dual-esp32-c5"
        ]
      ]
    },
    {
      "heading": "SparkFun",
      "links": [
        [
          "Thing Plus ESP32-C5",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-esp32-thing-plus-esp32-c5"
        ]
      ]
    },
    {
      "heading": "VIEWE",
      "links": [
        [
          "PLCM-UES31S043H800V480C-U",
          "https://valleytech-black-wire-guide.pages.dev/?board=viewe-plcm-ues31s043h800v480c-u"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-C5-LCD-2.73",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c5-lcd-2-73"
        ]
      ]
    },
    {
      "heading": "WeAct Studio",
      "links": [
        [
          "CAN485DevBoardV1 ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-can485devboardv1-esp32"
        ],
        [
          "CANFD DevBoard V1 ESP32-C5",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32c5-canfd-devboard-v1"
        ],
        [
          "ESP32 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-core-board"
        ],
        [
          "ESP32-C5-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c5-a"
        ],
        [
          "ESP32-C6-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-a"
        ],
        [
          "ESP32-S31-A Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-s31-a-v1-0"
        ],
        [
          "ESP32C3 Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32c3-core-board"
        ],
        [
          "ESP32C6-MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32c6-mini"
        ],
        [
          "ESP32H2-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32h2-a"
        ],
        [
          "ESP32S3-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32s3-a"
        ],
        [
          "ESP32S3-B",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32s3-b"
        ],
        [
          "ESP32S3-MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32s3-mini"
        ],
        [
          "Quad UART USB Bridge CH9114F",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=weact-studio-quad-uart-usb-bridge-ch9114f"
        ],
        [
          "USB2CANFD V2",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=weact-studio-usb2canfd-v2"
        ],
        [
          "WeAct Studio ESP32-C6 N4",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-n4"
        ],
        [
          "WeAct Studio ESP32-C6 N8",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-esp32-c6-n8"
        ]
      ]
    }
  ]
},
 {
  "slug": "motor-drivers-sensors-and-development-boards",
  "title": "Motor drivers, sensors and development boards",
  "description": "First Edition / 2026 · Digital collection 2026.12.7",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds 111 listings across five brands and 109 distinct physical pinout drawings. Browse 53 RAKwireless WisBlock modules, 31 Pololu boards and carriers, 12 Adafruit breakouts, eight George Robotics boards and seven Pycom boards. Nine Adafruit drawings are included for offline use. The other 100 drawings open at the source. Use Pin sheet on supported Adafruit and Pololu modules to search 212 connector positions across 35 rows and headers. The Romi 32U4 has separate AVR and Raspberry Pi views. Some manufacturers supply the same drawing for two models. Verify the model and revision in the linked documentation.",
      "links": [
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.7/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.7/docs/EXPANSION-2026.12.7.md"
        ]
      ]
    },
    {
      "heading": "Match the board revision",
      "text": "Check the suffix on the motor driver before connecting it. On the Pololu DRV8256E carrier the control pair reads EN and PH. The DRV8256P has IN1 and IN2 at those positions. For a WisBlock module, match the connector view and pin 1 to its own diagram before reading the numbered key."
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "AS5600 Magnetic Angle Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-as5600-6357"
        ],
        [
          "ENS160 MOX Gas Sensor Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-ens160-5606"
        ],
        [
          "ENS161 MOX Gas Sensor Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-ens161-6431"
        ],
        [
          "MAX31856 Universal Thermocouple Amplifier Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-max31856-3263"
        ],
        [
          "MMA8451 Triple-Axis Accelerometer Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-mma8451-2019"
        ],
        [
          "SEN54 or SEN55 Adapter Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sen5x-5964"
        ],
        [
          "SEN6x Breakout for Sensirion SEN66",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sen6x-6331"
        ],
        [
          "SGP40 Air Quality Sensor Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sgp40-4829"
        ],
        [
          "SGP41 Multi-Pixel Gas Sensor Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sgp41-6455"
        ],
        [
          "STEMMA Reflective Photo Interrupt Sensor – TCRT1000",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-tcrt1000-5913"
        ],
        [
          "Simple Soil Moisture Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-simple-soil-moisture-6362"
        ],
        [
          "TSC2046 SPI Resistive Touch Screen Controller",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-tsc2046-5767"
        ]
      ]
    },
    {
      "heading": "George Robotics",
      "links": [
        [
          "MicroPython Pyboard D-series PYBD-SF2-W4F2",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pybd-sf2-w4f2"
        ],
        [
          "MicroPython Pyboard D-series PYBD-SF6-W4F2",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pybd-sf6-w4f2"
        ],
        [
          "MicroPython Pyboard Lite v1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pyblitev10"
        ],
        [
          "MicroPython Pyboard Lite v1.0-AC",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pyblitev10-ac"
        ],
        [
          "MicroPython Pyboard v1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pybv10"
        ],
        [
          "MicroPython Pyboard v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-pybv11"
        ],
        [
          "WBUS-DIP28",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-wbus-dip28"
        ],
        [
          "WBUS-DIP68",
          "https://valleytech-black-wire-guide.pages.dev/?board=george-robotics-wbus-dip68"
        ]
      ]
    },
    {
      "heading": "Pololu",
      "links": [
        [
          "ACS711KEXLT-31AB-T Current Sensor Carrier -31A to +31A",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2453-acs711kexlt-31ab-t"
        ],
        [
          "AMIS-30543 Stepper Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2970-amis-30543"
        ],
        [
          "Carrier for Sharp/Socle GP2Y0A60SZLF Analog Distance Sensor, 3V",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2477-gp2y0a60szlf"
        ],
        [
          "Carrier for Sharp/Socle GP2Y0A60SZLF Analog Distance Sensor, 5V",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2475-gp2y0a60szlf"
        ],
        [
          "DRV8256E Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4038-drv8256e"
        ],
        [
          "DRV8256P Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4039-drv8256p"
        ],
        [
          "DRV8263H Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-5238-drv8263h"
        ],
        [
          "DRV8835 Dual Motor Driver Kit for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2753-drv8835"
        ],
        [
          "DRV8874 Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4035-drv8874"
        ],
        [
          "DRV8876 (QFN) Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4037-drv8876"
        ],
        [
          "DRV8876 Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4036-drv8876"
        ],
        [
          "Dual MAX14870 Motor Driver for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-3758-max14870"
        ],
        [
          "FPF1320 Power Multiplexer Carrier with USB Micro-B Connector",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2594-fpf1320"
        ],
        [
          "High-Power Stepper Motor Driver 36v4",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-3730-drv8711"
        ],
        [
          "High-Power Stepper Motor Driver 36v8",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-3731-drv8711"
        ],
        [
          "MP6550 Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4733-mp6550"
        ],
        [
          "MPQ6612A Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-5285-mpq6612a"
        ],
        [
          "MPQ6612A Single Brushed DC Motor Driver Carrier (Soldered Connectors)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-5286-mpq6612a"
        ],
        [
          "Romi 32U4 Control Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=pololu-3544-atmega32u4"
        ],
        [
          "TB67H420FTG Dual/Single Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2999-tb67h420ftg"
        ],
        [
          "TB67H453FNG Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4971-tb67h453fng"
        ],
        [
          "TB67H453FTG (QFN) Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-4972-tb67h453ftg"
        ],
        [
          "TB67S128FTG Stepper Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2998-tb67s128ftg"
        ],
        [
          "TB67S249FTG Stepper Motor Driver Carrier - Full Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2973-tb67s249ftg"
        ],
        [
          "TB67S279FTG Stepper Motor Driver Carrier - Full Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2974-tb67s279ftg"
        ],
        [
          "TB67S579FTG Stepper Motor Driver Carrier - Full Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-5249-tb67s579ftg"
        ],
        [
          "TB67S581FNG Stepper Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2988-tb67s581fng"
        ],
        [
          "TB9051FTG Single Brushed DC Motor Driver Carrier",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2997-tb9051ftg"
        ],
        [
          "TPS2113A Power Multiplexer Carrier with USB Micro-B Connector",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2596-tps2113a"
        ],
        [
          "VL53L0X Time-of-Flight Distance Sensor Carrier with Voltage Regulator, 200cm Max",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2490-vl53l0x"
        ],
        [
          "VL6180X Time-of-Flight Distance Sensor Carrier with Voltage Regulator, 60cm max",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=pololu-2489-vl6180x"
        ]
      ]
    },
    {
      "heading": "Pycom",
      "links": [
        [
          "FiPy",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-fipy"
        ],
        [
          "GPy",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-gpy"
        ],
        [
          "LoPy",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-lopy"
        ],
        [
          "SiPy",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-sipy"
        ],
        [
          "WiPy (CC3200)",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-wipy-cc3200"
        ],
        [
          "WiPy 2.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-wipy2"
        ],
        [
          "WiPy 3.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=pycom-wipy3"
        ]
      ]
    },
    {
      "heading": "RAKwireless",
      "links": [
        [
          "RAK12001 WisBlock Fingerprint Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12001"
        ],
        [
          "RAK12002 WisBlock RTC Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12002"
        ],
        [
          "RAK12003 WisBlock Infrared Temperature Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12003"
        ],
        [
          "RAK12004 WisBlock MQ2 Gas Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12004"
        ],
        [
          "RAK12005 WisBlock Rain Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12005"
        ],
        [
          "RAK12006 WisBlock PIR Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12006"
        ],
        [
          "RAK12007 WisBlock Ultrasonic Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12007"
        ],
        [
          "RAK12009 WisBlock MQ3 Alcohol Gas Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12009"
        ],
        [
          "RAK12010 WisBlock Ambient Light Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12010"
        ],
        [
          "RAK12011 WisBlock Barometer WT Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12011"
        ],
        [
          "RAK12012 WisBlock Heart Rate Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12012"
        ],
        [
          "RAK12013 WisBlock Radar Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12013"
        ],
        [
          "RAK12014 WisBlock ToF Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12014"
        ],
        [
          "RAK12015 WisBlock Vibration Detection Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12015"
        ],
        [
          "RAK12016 WisBlock Flex Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12016"
        ],
        [
          "RAK12017 WisBlock IR Detection Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12017"
        ],
        [
          "RAK12018 WisBlock Code Scanner Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12018"
        ],
        [
          "RAK12019 WisBlock UV Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12019"
        ],
        [
          "RAK12021 WisBlock RGB Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12021"
        ],
        [
          "RAK12022 WisBlock PT100 Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12022"
        ],
        [
          "RAK12023 WisBlock Soil Moisture Sensor Connector Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12023"
        ],
        [
          "RAK12025 WisBlock Gyroscope Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12025"
        ],
        [
          "RAK12500 WisBlock GNSS Location Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak12500"
        ],
        [
          "RAK13001 WisBlock Relay IO Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13001"
        ],
        [
          "RAK13004 WisBlock PWM Expander Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13004"
        ],
        [
          "RAK13005 WisBlock LIN Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13005"
        ],
        [
          "RAK13006 WisBlock CAN Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13006"
        ],
        [
          "RAK13007 WisBlock Relay Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13007"
        ],
        [
          "RAK13009 WisBlock QWIIC Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13009"
        ],
        [
          "RAK13010 WisBlock SDI-12 Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13010"
        ],
        [
          "RAK13011 WisBlock Magnetic Switch Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13011"
        ],
        [
          "RAK14001 WisBlock RGB LED Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14001"
        ],
        [
          "RAK14002 WisBlock Touch Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14002"
        ],
        [
          "RAK14004 WisBlock Keypad Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14004"
        ],
        [
          "RAK14006 WisBlock Rotary Encoder Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14006"
        ],
        [
          "RAK14008 WisBlock Gesture Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14008"
        ],
        [
          "RAK14012 WisBlock LED Matrix",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14012"
        ],
        [
          "RAK14014 WisBlock TFT LCD Display Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak14014"
        ],
        [
          "RAK15001 WisBlock Flash Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak15001"
        ],
        [
          "RAK15002 WisBlock Micro SD Card Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak15002"
        ],
        [
          "RAK15004 WisBlock FRAM Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak15004"
        ],
        [
          "RAK16000 WisBlock DC Current Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak16000"
        ],
        [
          "RAK16001 WisBlock ADC Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak16001"
        ],
        [
          "RAK1901 WisBlock Temperature and Humidity Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1901"
        ],
        [
          "RAK1902 WisBlock Barometer Pressure Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1902"
        ],
        [
          "RAK1903 WisBlock Ambient Light Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1903"
        ],
        [
          "RAK1904 WisBlock 3-Axis Acceleration Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1904"
        ],
        [
          "RAK1905 WisBlock 9-Axis Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1905"
        ],
        [
          "RAK1906 WisBlock Environmental Sensor Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1906"
        ],
        [
          "RAK1910 WisBlock GNSS Location Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1910"
        ],
        [
          "RAK1921 WisBlock OLED Display",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak1921"
        ],
        [
          "RAK5801 WisBlock 4-20mA Interface Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak5801"
        ],
        [
          "RAK5811 WisBlock 0-5V Interface Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak5811"
        ]
      ]
    }
  ]
},
 {
  "slug": "december-14-hardware-pinouts",
  "title": "December 14 hardware pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.6",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds 114 listings and revises three across 11 brands. The 116 distinct physical pinout drawings cover boards, accessories and individual connectors. Five Adafruit layouts are available offline. Another 113 references open on their publishers’ sites, including a supporting locator for the Banana Pi M2 Zero. Select Pin sheet on a supported listing to enlarge labels and find a connector or signal. The seven Adafruit listings include searchable labels for 68 positions. Check orientation against the drawing and use the manufacturer’s documentation for electrical limits.",
      "links": [
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.6/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.6/docs/EXPANSION-2026.12.6.md"
        ]
      ]
    },
    {
      "heading": "Match the board revision",
      "text": "The new maps include PINE64 single-board computers, LILYGO boards, DFRobot modules and Waveshare Pico accessories. Match the PCB revision before wiring. The two Adafruit QT Py ESP32-S3 memory variants share a header drawing. The Banana Pi M2 Zero update covers only the four Ethernet pads."
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "A4988 Stepper Motor Driver Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-a4988-6109"
        ],
        [
          "Adafruit QT Py ESP32-S3 4MB Flash/2MB PSRAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-qt-py-esp32-s3-4mb-flash-2mb-psram"
        ],
        [
          "Adafruit QT Py ESP32-S3 8MB Flash No PSRAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=adafruit-esp32-qt-py-esp32-s3-8mb-flash-no-psram"
        ],
        [
          "DRV2605L Haptic Motor Controller – Original",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-drv2605l-2305-original"
        ],
        [
          "DRV2605L Haptic Motor Controller – STEMMA QT",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-drv2605l-2305-qt"
        ],
        [
          "DRV8871 Brushed DC Motor Driver Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-drv8871-3190"
        ],
        [
          "EMC2101 Fan Controller and Temperature Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-emc2101-4808"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-M2 Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m2-zero"
        ]
      ]
    },
    {
      "heading": "DFRobot",
      "links": [
        [
          "A9G GSM/GPRS+GPS Module (TEL0134)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0134"
        ],
        [
          "AD9837 DDS Waveform Generator Module (DFR0973)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0973"
        ],
        [
          "BME680 4-in-1 Environmental Sensor (SEN0375)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0375"
        ],
        [
          "BMX160 9-Axis Sensor Module (SEN0373)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0373"
        ],
        [
          "B_LUX_V30B Ambient Light Sensor (SEN0390)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0390"
        ],
        [
          "ESP8266 Serial-to-WIFI Module (TEL0092)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0092"
        ],
        [
          "Fermion: 1.8\" 128x160 IPS TFT LCD Display Module (DFR0928)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0928"
        ],
        [
          "Fermion: AS7341 11-Channel Visible Light Sensor (SEN0365)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0365"
        ],
        [
          "Fermion: BMM150 3-Axis Digital Geomagnetic Sensor (SEN0419)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0419"
        ],
        [
          "Fermion: BMP280 Digital Pressure Sensor (SEN0372)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0372"
        ],
        [
          "Fermion: BMP388 Digital Pressure Sensor (SEN0371)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0371"
        ],
        [
          "Fermion: BNO055 Intelligent 9-axis Sensor (SEN0374)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0374"
        ],
        [
          "Fermion: CCS811 Air Quality Sensor (SEN0339)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0339"
        ],
        [
          "Fermion: LWLP5000 Differential Pressure Sensor (SEN0343)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0343"
        ],
        [
          "Fermion: MAX30102 Heart Rate and Oximeter Sensor (SEN0344)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0344"
        ],
        [
          "Fermion: MCP9808 High Accuracy Digital Temperature Sensor (SEN0435)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0435"
        ],
        [
          "Fermion: SD3031 RTC Module (DFR0998)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0998"
        ],
        [
          "Fermion: SHT30 Digital Temperature & Humidity Sensor (SEN0330)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0330"
        ],
        [
          "Fermion: SHT31 Digital Temperature & Humidity Sensor (SEN0331)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0331"
        ],
        [
          "Fermion: SHT31-F Temperature and Humidity Sensor (SEN0332)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0332"
        ],
        [
          "Fermion: SHT35 Temperature and Humidity Sensor (SEN0333)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0333"
        ],
        [
          "Fermion: SHT40 Temperature & Humidity Sensor (SEN0428)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0428"
        ],
        [
          "Fermion: SHTC3 Temperature & Humidity Sensor (SEN0414)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0414"
        ],
        [
          "Fermion: STS35 High Accuracy Digital Temperature Sensor (SEN0434)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0434"
        ],
        [
          "Fermion: TCS3430 Tristimulus Color Sensor (SEN0403)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0403"
        ],
        [
          "Fermion: TMF8701 ToF Distance Ranging Sensor (10cm-60cm) (SEN0429)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0429"
        ],
        [
          "Fermion: TXS0104E 4-Bit Level Translator (DFR0843)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0843"
        ],
        [
          "Fermion: TXS0108E 8-Bit Level Translator (DFR0844)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0844"
        ],
        [
          "Fermion: VL53L3CX ToF Distance Ranging Sensor (SEN0378)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0378"
        ],
        [
          "Fermion: VL6180X ToF Distance Ranging Sensor (5-100mm) (SEN0427)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0427"
        ],
        [
          "FireBeetle SX1276 LoRa 868MHz Wireless Transmission Module (TEL0125)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0125"
        ],
        [
          "FireBeetle SX127x LoRa 433MHz Wireless Transmission Module (TEL0121)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0121"
        ],
        [
          "FireBeetle SX127x LoRa 915MHz Wireless Transmission Module (TEL0122)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0122"
        ],
        [
          "GPS + BDS BeiDou Dual Module (TEL0132)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0132"
        ],
        [
          "Gravity: CCS811 Air Quality Sensor (SEN0318)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0318"
        ],
        [
          "Gravity: CH423 I2C 24 Digital IO Expansion Module (DFR0979)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0979"
        ],
        [
          "Gravity: GP8302 I2C to 0-25mA Analog Current Module (DFR0972)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0972"
        ],
        [
          "Gravity: GP8403 2-Channel I2C 0-10V DAC Module (DFR0971)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0971"
        ],
        [
          "Gravity: I2C RGB LED Button Module (DFR0991)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0991"
        ],
        [
          "Gravity: TCS3430 Tristimulus Color Sensor (SEN0404)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0404"
        ],
        [
          "MAX98357A I2S Digital Amplifier Module (DFR0954)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0954"
        ],
        [
          "MT7681 WiFi Bee Module (TEL0107)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0107"
        ],
        [
          "Raspberry Pi 4B GPIO Terminal Block HAT (DFR0918)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0918"
        ],
        [
          "ST7735 0.96\" 160x80 Color Display Module (DFR0847)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0847"
        ],
        [
          "Terminal Block Shield for Arduino (DFR0920)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0920"
        ],
        [
          "Terminal Block Shield for Arduino Mega (DFR0921)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr0921"
        ]
      ]
    },
    {
      "heading": "LILYGO",
      "links": [
        [
          "T-Beam Shield Display V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=lilygo-t-beam-shield-display-v1-0"
        ],
        [
          "T-Display Keyboard Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=lilygo-t-display-keyboard-module"
        ],
        [
          "T-Display TF Card Shield",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=lilygo-t-display-tf-card-shield"
        ],
        [
          "T-FPGA Shield",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=lilygo-t-fpga-shield"
        ],
        [
          "T-FPGA V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-fpga-v1-0"
        ],
        [
          "T-RSS3",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-rss3"
        ],
        [
          "T-TV",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-tv"
        ],
        [
          "T-Touch Bar AMOLED",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-touch-bar-amoled"
        ],
        [
          "T-Touch Bar LCD",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-touch-bar-lcd"
        ],
        [
          "T-Vending",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-vending"
        ],
        [
          "Watch-Keyboard-C3 V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-watch-keyboard-c3-v1-0"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "AtomS3R AI Chatbot Kit V1B",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-k147-v1b"
        ],
        [
          "CoreS3-Lite V1B",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-k128-lite-v1b"
        ],
        [
          "Stamp-S3 Mini",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-s018"
        ],
        [
          "Stamp-S3 Mini DIP",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-s018-dip"
        ]
      ]
    },
    {
      "heading": "PINE64",
      "links": [
        [
          "Ox64",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-ox64"
        ],
        [
          "PineCube",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-pinecube"
        ],
        [
          "Quartz64 Model A",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-quartz64-model-a"
        ],
        [
          "Quartz64 Model B",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-quartz64-model-b"
        ],
        [
          "STAR64",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-star64"
        ],
        [
          "StarPro64",
          "https://valleytech-black-wire-guide.pages.dev/?board=pine64-starpro64"
        ]
      ]
    },
    {
      "heading": "Pimoroni",
      "links": [
        [
          "Yukon",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-yukon"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "PICO-Cam-A",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-pico-cam-a"
        ],
        [
          "PICO-DVI-7inch",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-dvi-7inch"
        ],
        [
          "Pico-10DOF-IMU",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-10dof-imu"
        ],
        [
          "Pico-2CH-RS232",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-2ch-rs232"
        ],
        [
          "Pico-2CH-RS485",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-2ch-rs485"
        ],
        [
          "Pico-8SEG-LED",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-8seg-led"
        ],
        [
          "Pico-Audio",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-audio"
        ],
        [
          "Pico-BLE",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-ble"
        ],
        [
          "Pico-CAN-A",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-can-a"
        ],
        [
          "Pico-CAN-B",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-can-b"
        ],
        [
          "Pico-DALI2",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-dali2"
        ],
        [
          "Pico-ESP8266",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-esp8266"
        ],
        [
          "Pico-ETH-CH9121",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-eth-ch9121"
        ],
        [
          "Pico-Environment-Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-environment-sensor"
        ],
        [
          "Pico-Eval-Board",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-eval-board"
        ],
        [
          "Pico-GPS-L76B",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-gps-l76b"
        ],
        [
          "Pico-GPS-L76K",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-gps-l76k"
        ],
        [
          "Pico-LCD-0.96",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-0-96"
        ],
        [
          "Pico-LCD-1.14",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-1-14"
        ],
        [
          "Pico-LCD-1.3",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-1-3"
        ],
        [
          "Pico-LCD-1.44",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-1-44"
        ],
        [
          "Pico-LCD-1.8",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-1-8"
        ],
        [
          "Pico-LCD-2",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lcd-2"
        ],
        [
          "Pico-LoRa-SX1262",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-lora-sx1262"
        ],
        [
          "Pico-Motor-Driver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-motor-driver"
        ],
        [
          "Pico-OLED-1.3",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-oled-1-3"
        ],
        [
          "Pico-OLED-2.23",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-oled-2-23"
        ],
        [
          "Pico-RGB-LED",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-rgb-led"
        ],
        [
          "Pico-RTC-DS3231",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-rtc-ds3231"
        ],
        [
          "Pico-Relay-B",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-relay-b"
        ],
        [
          "Pico-ResTouch-LCD-2.8",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-restouch-lcd-2-8"
        ],
        [
          "Pico-ResTouch-LCD-3.5",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-restouch-lcd-3-5"
        ],
        [
          "Pico-SIM7020E-NB-IoT",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-sim7020e-nb-iot"
        ],
        [
          "Pico-SIM7080G-Cat-M/NB-IoT",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-sim7080g-cat-m-nb-iot"
        ],
        [
          "Pico-SIM868-GSM/GPRS/GNSS",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-sim868-gsm-gprs-gnss"
        ],
        [
          "Pico-UPS-A",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-ups-a"
        ],
        [
          "Pico-UPS-B",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=waveshare-pico-ups-b"
        ]
      ]
    },
    {
      "heading": "Wemos",
      "links": [
        [
          "8x8 RGB Shield",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wemos-d1-mini-8x8-rgb-shield"
        ],
        [
          "TFT I2C Connector Shield",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wemos-d1-mini-tft-i2c-connector-shield"
        ]
      ]
    },
    {
      "heading": "Yuzuki",
      "links": [
        [
          "Avaota A1",
          "https://valleytech-black-wire-guide.pages.dev/?board=yuzuki-avaota-a1"
        ]
      ]
    },
    {
      "heading": "tinyVision.ai",
      "links": [
        [
          "pico2-ice",
          "https://valleytech-black-wire-guide.pages.dev/?board=tinyvision-ai-pico2-ice"
        ]
      ]
    }
  ]
},
 {
  "slug": "december-13-gpio-pinouts",
  "title": "December 13 GPIO pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.5",
  "sections": [
    {
      "heading": "Read the connector labels",
      "text": "This update adds 45 listings and revises 91 across 11 brands. It includes 140 distinct physical pinout drawings and one supporting location diagram. The offline library gains 90 Black Wire connector maps and seven Adafruit drawings. Another 44 references open on their publishers’ sites. Select Pin sheet on a supported listing to enlarge the labels or search by wire color, signal or connector. The guide also makes 595 existing board transcriptions readable outside the breadboard tool. An entry number shows reading order. Use the source drawing to find pin 1 and confirm orientation.",
      "links": [
        [
          "Board pin sheets",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.5/docs/PIN-SHEETS.md"
        ],
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.5/docs/EXPANSION-2026.12.5.md"
        ],
        [
          "Source recovery",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.5/docs/SOURCE-RECOVERY-2026.12.5.md"
        ]
      ]
    },
    {
      "heading": "Identify your Cardputer",
      "text": "Choose the Cardputer model printed on your device. The original and v1.1 sheets separate the external cable from onboard signals. The Adv and Zero use different assignments on their 14-contact headers. For the Mesh Kit, compare the host pins with the separate Cap LoRa-1262 sheet.",
      "links": [
        [
          "Cap LoRa-1262",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-58b723a0e6d0c4f9f5"
        ],
        [
          "Cardputer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b1a05b454e3b933e4e"
        ],
        [
          "Cardputer Mesh Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d77e014d519192bc08"
        ],
        [
          "Cardputer v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-cardputer-v1-1"
        ],
        [
          "Cardputer-Adv",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputer-adv"
        ],
        [
          "CardputerZero",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputerzero"
        ],
        [
          "M5Stack CardPuter - M5StampS3 powered mini computer",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cardputer-m5stamps3-powered-mini-computer"
        ],
        [
          "M5Stack CardPuter - M5StampS3 powered mini computer (MicroROS)",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-esp32-cardputer-m5stamps3-powered-mini-computer-microros"
        ]
      ]
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "CCS811 Air Quality Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-ccs811-breakout"
        ],
        [
          "LPS28 Pressure Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-lps28dfw-breakout"
        ],
        [
          "MCP9808 Precision I2C Temperature Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-mcp9808-breakout"
        ],
        [
          "OPT4048 XYZ Color Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-opt4048-breakout"
        ],
        [
          "SPA06-003 Temperature and Pressure Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-spa06-003-breakout"
        ],
        [
          "STHS34PF80 IR Presence / Motion Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-sths34pf80-breakout"
        ],
        [
          "TMP007 Contact-less Infrared Thermopile Sensor Breakout (PID 2023)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-tmp007-2023"
        ],
        [
          "VCNL4040 Proximity Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-vcnl4040-breakout"
        ]
      ]
    },
    {
      "heading": "Ai-Thinker",
      "links": [
        [
          "EC-01G-Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=ai-thinker-ec-01g-kit"
        ],
        [
          "TB-04-KIT",
          "https://valleytech-black-wire-guide.pages.dev/?board=ai-thinker-tb-04-kit"
        ]
      ]
    },
    {
      "heading": "Cytron Technologies",
      "links": [
        [
          "Maker ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=cytron-technologies-maker-esp32"
        ],
        [
          "Maker Pi Pico",
          "https://valleytech-black-wire-guide.pages.dev/?board=cytron-technologies-maker-pi-pico"
        ]
      ]
    },
    {
      "heading": "Elecrow",
      "links": [
        [
          "ThinkNode M6 Outdoor Solar Power for LoRa (LMM14606D)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-thinknode-m6-lmm14606d"
        ],
        [
          "nRF24L01+ PA + LNA Wireless Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-nrf24l01-pa-lna"
        ],
        [
          "nRFLR2012 LoRa Module V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-nrflr2012-v1"
        ]
      ]
    },
    {
      "heading": "M5Stack · Units",
      "links": [
        [
          "Unit 4Relay",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7a1c360932c2af5e64"
        ],
        [
          "Unit 8Angle",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0711046c6ae397d072"
        ],
        [
          "Unit 8Encoder",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-834f40b2126ac18fbc"
        ],
        [
          "Unit 8Servos",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-aac83aba13e5a6ef0c"
        ],
        [
          "Unit ACSSR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5ed3e9384fdd5e49f7"
        ],
        [
          "Unit AIN4-20mA",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6f842c1018055cc899"
        ],
        [
          "Unit AMeter",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a7f71367218db84e3a"
        ],
        [
          "Unit ASR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8d4a15e405a597d1dd"
        ],
        [
          "Unit Accel",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c9be29dd4aabd2546e"
        ],
        [
          "Unit Angle",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-17bd07bc39eefffb8d"
        ],
        [
          "Unit BLDC Driver",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a428555279fa49793a"
        ],
        [
          "Unit Button",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-93f8f5b86b82e353c4"
        ],
        [
          "Unit Buzzer",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-801de8099af0a1c5c4"
        ],
        [
          "Unit ByteButton",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a5c1c864be6e705563"
        ],
        [
          "Unit C6L",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4cbd9ff0b6a21ef607"
        ],
        [
          "Unit CO2L",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-db86e14f80111eba4c"
        ],
        [
          "Unit CardKB",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-unit-cardkb"
        ],
        [
          "Unit CardKB v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-unit-cardkb-v1-1"
        ],
        [
          "Unit CatM GNSS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4d02ce62687c830d61"
        ],
        [
          "Unit Catch",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6383c92a87a114d737"
        ],
        [
          "Unit DAC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8ce1cf3d0ee0a51ed1"
        ],
        [
          "Unit DLight",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d890bd2a0d89c86ad4"
        ],
        [
          "Unit Dual Button",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-943d0b181f92dbfc8e"
        ],
        [
          "Unit ENV-III",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0473b4084149e1e41f"
        ],
        [
          "Unit EXT.IO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7d1e4ea106c3456c6e"
        ],
        [
          "Unit Earth",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-695142eef6e58984e3"
        ],
        [
          "Unit Encoder",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a70dad63858e101475"
        ],
        [
          "Unit ExtEncoder",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-57db784a8a3386d537"
        ],
        [
          "Unit Fader",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f9da2d5a1b80c5b285"
        ],
        [
          "Unit Fan",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-48f3df202a3e5ba049"
        ],
        [
          "Unit Finger",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8535ed7db495c46a54"
        ],
        [
          "Unit Fingerprint2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6f6f329bfe576d3657"
        ],
        [
          "Unit FlashLight",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c41af7f5f00e2de084"
        ],
        [
          "Unit GPS",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4469908e23dfc1079d"
        ],
        [
          "Unit Gateway H2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-19e3832e05505eee62"
        ],
        [
          "Unit Gesture",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-46e754cf4dc301964c"
        ],
        [
          "Unit Glass",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0f797f4fc6408ab69e"
        ],
        [
          "Unit Grove to Grove",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7cb5c281a1564e4e60"
        ],
        [
          "Unit HEX",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6d75103d33b3617063"
        ],
        [
          "Unit Heart",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-7b051a6f89f7b3a4ec"
        ],
        [
          "Unit ID",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-160e2efda6b63a95da"
        ],
        [
          "Unit IR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d82cd9b4c678a7e51d"
        ],
        [
          "Unit Joystick v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-8b464318f392fbaf9c"
        ],
        [
          "Unit Joystick2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-637ca1de735dc5e859"
        ],
        [
          "Unit KMeter-ISO",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-37fa4c27be8e1e21b0"
        ],
        [
          "Unit Key",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-91a88779058500669a"
        ],
        [
          "Unit LCD",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-583a02cdb5e4a40a07"
        ],
        [
          "Unit Light",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-13ce62af46e87a241c"
        ],
        [
          "Unit LoRaE220-433",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cfb352c345e0ddda30"
        ],
        [
          "Unit MIDI",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-6d9ef7d2c385a09d32"
        ],
        [
          "Unit MQTT",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-5b1db598f87b36cea5"
        ],
        [
          "Unit Mini BPS v1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-470857140b66a94f21"
        ],
        [
          "Unit Mini CAN",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3a474e2b3486b9fc9a"
        ],
        [
          "Unit Mini IMU-Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-58a3464523a4a2c02e"
        ],
        [
          "Unit Mini OLED",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-006d629d6c06146f9f"
        ],
        [
          "Unit Mini Scales",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ca806d76c33d111205"
        ],
        [
          "Unit Mini ToF-90°",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-ae1823dbebbc124a83"
        ],
        [
          "Unit NBIoT2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1e341275ea454a4761"
        ],
        [
          "Unit NCIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e91ee02407ca7da244"
        ],
        [
          "Unit NCIR2",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-41bab4646e04facc82"
        ],
        [
          "Unit NFC",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-78a7dee46ac529b42e"
        ],
        [
          "Unit Neco",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-70d2c75f72335b6063"
        ],
        [
          "Unit NeoHEX",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-71358175817868c0a7"
        ],
        [
          "Unit OP180",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f9ca4d6557f8a63eb1"
        ],
        [
          "Unit OP90",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-d8ff421aaf3fa9b688"
        ],
        [
          "Unit PbHub",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-unit-pbhub"
        ],
        [
          "Unit PoE-P4",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-unit-poe-p4"
        ],
        [
          "Unit RGB",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f9bf0afb3681ad50aa"
        ],
        [
          "Unit Roller485",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-2f8863fd57f131c6f0"
        ],
        [
          "Unit SSR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-0deb3cc52909696465"
        ],
        [
          "Unit Scroll",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-be68305d414b05d2df"
        ],
        [
          "Unit Step16",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bcfccaf958283fb56a"
        ],
        [
          "Unit TMOS PIR",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-310aca6f9b5384b17b"
        ],
        [
          "Unit ToF",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-b435576274d054c7ef"
        ],
        [
          "Unit ToF4M",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e19808c11c1b09dfd3"
        ],
        [
          "Unit Trace",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-expansion-unit-trace"
        ],
        [
          "Unit Tube Pressure",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-f128bcb679828e9993"
        ],
        [
          "Unit UHF-RFID",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-c360f4f6b8e1f0310a"
        ],
        [
          "Unit UWB",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-fd2e7091a16298609a"
        ],
        [
          "Unit Ultrasonic",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a2285d667efa547c38"
        ],
        [
          "Unit Ultrasonic-I2C",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1944bd7d1e9fc877a6"
        ],
        [
          "Unit Vibrator",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-cc26469cbed814787b"
        ],
        [
          "Unit Watering",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-4828539aa387945544"
        ],
        [
          "Unit Weight",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-12e23574aab03d88d0"
        ]
      ]
    },
    {
      "heading": "Makerfabs",
      "links": [
        [
          "ESP32-S3 4G LTE CAT1 SIM7670G",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-esp32-s3-4g-lte-cat1-sim7670g"
        ],
        [
          "ESP32-S3 SPI TFT with Touch 2.8-inch",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-esp32-s3-spi-tft-touch-2-8"
        ],
        [
          "MaESP ESP8266 OLED",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-maesp-esp8266-oled"
        ],
        [
          "MaTouch 1.9-inch TFT Breakout",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-matouch-1-9-tft-breakout"
        ],
        [
          "MaTouch ESP32-P4 TFT with Touch 10.1-inch MIPI",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-matouch-esp32-p4-10-1-mipi"
        ],
        [
          "MaTouch Lite ESP32-S3 SPI with Touch 3.95-inch ST7796",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-matouch-lite-3-95-st7796"
        ],
        [
          "Maduino LoRa Radio",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-maduino-lora-radio"
        ],
        [
          "Maduino Zero WiFi HaLow",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerfabs-maduino-zero-wifi-halow"
        ]
      ]
    },
    {
      "heading": "Milk-V",
      "links": [
        [
          "Jupiter",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-jupiter"
        ]
      ]
    },
    {
      "heading": "NHB Systems",
      "links": [
        [
          "6 Channel, 24-bit FeatherWing",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=nhb-systems-6-channel-24-bit-featherwing"
        ],
        [
          "JLogger 601",
          "https://valleytech-black-wire-guide.pages.dev/?board=nhb-systems-jlogger-601"
        ]
      ]
    },
    {
      "heading": "StudioLab",
      "links": [
        [
          "Bitsy Expander M4",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=studiolab-bitsy-expander-m4"
        ],
        [
          "Bitsy Expander RP2040",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=studiolab-bitsy-expander-rp2040"
        ]
      ]
    },
    {
      "heading": "Texas Instruments",
      "links": [
        [
          "MSPM0L1306 LaunchPad (LP-MSPM0L1306)",
          "https://valleytech-black-wire-guide.pages.dev/?board=texas-instruments-lp-mspm0l1306"
        ]
      ]
    },
    {
      "heading": "WIZnet",
      "links": [
        [
          "W5500-EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=wiznet-w5500-evb"
        ],
        [
          "W55MH32L-EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=wiznet-w55mh32l-evb"
        ],
        [
          "W55MH32Q-EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=wiznet-w55mh32q-evb"
        ],
        [
          "W6100-EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=wiznet-w6100-evb"
        ],
        [
          "WIZ107SR",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz107sr"
        ],
        [
          "WIZ108SR",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz108sr"
        ],
        [
          "WIZ120SR",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz120sr"
        ],
        [
          "WIZ140SR",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz140sr"
        ],
        [
          "WIZ145SR",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz145sr"
        ],
        [
          "WIZ550io",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz550io"
        ],
        [
          "WIZ550web",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz550web"
        ],
        [
          "WIZ610io",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz610io"
        ],
        [
          "WIZ630io",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz630io"
        ],
        [
          "WIZ820io",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz820io"
        ],
        [
          "WIZ850io",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wiznet-wiz850io"
        ]
      ]
    }
  ]
},
 {
  "slug": "december-12-board-pinouts",
  "title": "December 12 board pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.4",
  "sections": [
    {
      "heading": "Find the diagram for your revision",
      "text": "This update adds 172 listings across 10 brands and revises the REYAX RYLR998 entry. It includes 168 distinct physical pinout drawings and nine supporting connector references. The offline library gains 24 original files. Another 154 references open on publisher and documentation sites. Each entry gives the page, figure or connector scope where available. Particle drawings © Particle and the Pitaya Go V1.0 diagram by makerdiary are licensed under CC BY-SA 3.0. Originals are unchanged. Size-reduced previews use the same terms.",
      "links": [
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.4/docs/EXPANSION-2026.12.4.md"
        ],
        [
          "Artwork license",
          "https://creativecommons.org/licenses/by-sa/3.0/"
        ]
      ]
    },
    {
      "heading": "DFRobot · Air and environment",
      "links": [
        [
          "Fermion: BME688 AI Environmental Sensor (SEN0629)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0629"
        ],
        [
          "Fermion: ENS160 Smart Air Quality Sensor (SEN0515)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0515"
        ],
        [
          "Gravity: AO2 Oxygen Concentration Sensor (SEN0496)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0496"
        ],
        [
          "Gravity: BME280 Environmental Sensor (SEN0236)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0236"
        ],
        [
          "Gravity: BME680 Environmental Sensor (SEN0248)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0248"
        ],
        [
          "Gravity: ENS160 Air Quality Sensor (SEN0514)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0514"
        ],
        [
          "Gravity: SCD41 Infrared Carbon Dioxide / CO2 Sensor (SEN0536)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0536"
        ]
      ]
    },
    {
      "heading": "DFRobot · Audio",
      "links": [
        [
          "Fermion: MEMS Microphone Module (SEN0487)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0487"
        ],
        [
          "MP3 Voice Prompt Module (DFR1173)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1173"
        ]
      ]
    },
    {
      "heading": "DFRobot · Communication",
      "links": [
        [
          "Gravity: Air780E 4G CAT1 Communication Module (TEL0179)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0179"
        ],
        [
          "Gravity: Air780EU 4G CAT1 Communication Module (TEL0177)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0177"
        ],
        [
          "Gravity: CAT1 A7670G Global 4G IoT Communication Module (TEL0163)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0163"
        ],
        [
          "Gravity: CAT1 SIM7600G Global 4G Communication Module (TEL0161)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0161"
        ],
        [
          "Gravity: CAT4 SIM7600G-H Global 4G Communication Module (TEL0162)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0162"
        ],
        [
          "Gravity: GNSS GPS BeiDou Receiver Module (TEL0157)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0157"
        ],
        [
          "Gravity: IN100 BLE Sensor Data Broadcasting Module (TEL0149)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0149"
        ],
        [
          "Gravity: SIM7070G NBIoT Communication and GNSS Positioning Module (TEL0182)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0182"
        ],
        [
          "Gravity: Serial Data Logger Module (TEL0147)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0147"
        ],
        [
          "Gravity: WiFi IoT Module For SCI (TEL0180)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0180"
        ],
        [
          "RainbowLink 4-Channel USB RS485/RS232/UART Protocol Converter (TEL0185)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0185"
        ],
        [
          "RainbowLink-V2 USB Protocol Converter Module (TEL0190)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-tel0190"
        ]
      ]
    },
    {
      "heading": "DFRobot · Distance and liquid level",
      "links": [
        [
          "4m Laser Range Sensor (SEN0491)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0491"
        ],
        [
          "Gravity: RP2040 8x8 Matrix LiDAR Ranging Sensor (SEN0628)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0628"
        ],
        [
          "Intelligent Non-contact Liquid Level Sensor (SEN0716)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0716"
        ],
        [
          "Miniature Non-contact Liquid Level Sensor (SEN0715)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0715"
        ],
        [
          "RS485 Laser Ranging Sensor (SEN0492)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0492"
        ],
        [
          "TF-UW500 Underwater Single-Point LiDAR (SEN0755)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0755"
        ],
        [
          "Ultrasonic Liquid Level Monitoring Sensor (SEN0754)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0754"
        ],
        [
          "VLS-H5 Underwater 360° Single-Line Scanning LiDAR (SEN0756)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0756"
        ]
      ]
    },
    {
      "heading": "DFRobot · Interface & expansion",
      "links": [
        [
          "Gravity 2-Channel 15Bit 0-10V ADC Module (DFR1184)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1184"
        ],
        [
          "Gravity to Qwiic Adapter (DFR1271)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1271"
        ],
        [
          "Gravity: LTC4316 I2C Address Shifter Module (DFR1193)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1193"
        ],
        [
          "Multi Function Expansion Board for UNIHIKER K10 and micro:bit (DFR1216)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1216"
        ],
        [
          "Robotics & Power IO Extender for UNIHIKER K10 / micro:bit (DFR1231)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1231"
        ],
        [
          "UNIHIKER M10 Dual DC Motor Driver Expansion Board (DFR1136)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1136"
        ]
      ]
    },
    {
      "heading": "DFRobot · Light and UV",
      "links": [
        [
          "Gravity: 240–370 nm Ultraviolet Index Sensor (SEN0636)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0636"
        ],
        [
          "Gravity: AS7341 Visible Light Sensor (SEN0364)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0364"
        ],
        [
          "Gravity: Color Temperature Illuminance Sensor (SEN0611)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0611"
        ],
        [
          "Gravity: Infrared Light Photo Interrupter Module (DFR1129)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1129"
        ],
        [
          "Gravity: LTR390 UV Light Sensor (SEN0540)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0540"
        ],
        [
          "Gravity: VEML7700 Ambient Light Sensor (SEN0228)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0228"
        ]
      ]
    },
    {
      "heading": "DFRobot · Motion and magnetic field",
      "links": [
        [
          "Fermion: BMI323 6 DOF IMU Sensor (SEN0693)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0693"
        ],
        [
          "Fermion: BMI323 BMM350 9 DOF IMU Sensor (SEN0695)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0695"
        ],
        [
          "Fermion: BMI323 BMM350 BMP581 10 DOF IMU Sensor (SEN0697)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0697"
        ],
        [
          "Gravity: 10 DOF IMU Sensor (SEN0696)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0696"
        ],
        [
          "Gravity: 6 DOF IMU Sensor (SEN0692)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0692"
        ],
        [
          "Gravity: 9 DOF IMU Sensor (SEN0694)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0694"
        ],
        [
          "Gravity: BMM150 Triple Axis Magnetometer Sensor (SEN0529)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0529"
        ],
        [
          "Gravity: BMM350 3-axis Geomagnetic Sensor (SEN0619)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0619"
        ],
        [
          "Gravity: Linear / Analog Hall Effect Sensor (DFR1132)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1132"
        ]
      ]
    },
    {
      "heading": "DFRobot · Outputs & drivers",
      "links": [
        [
          "Gravity: GP8501 2-Channel PWM to 0-2.5V/VCC DAC Module (DFR1037)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1037"
        ],
        [
          "Gravity: GP8600 1-Channel I2C & PWM to 0-5V / 0-10V / 4-20mA DAC Module (DFR1229)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-dfr1229"
        ]
      ]
    },
    {
      "heading": "DFRobot · Presence and identification",
      "links": [
        [
          "AI Binocular Face, Palm Vein & QR Code Recognition Sensor (SEN0677)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0677"
        ],
        [
          "C1001 mmWave Human Detection Sensor(11 Meters) (SEN0623)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0623"
        ],
        [
          "Gravity: GR10-30 Gesture Recognition Sensor (SEN0561)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0561"
        ],
        [
          "Gravity: Ring 2D QR Code Scanner Module (SEN0486)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0486"
        ],
        [
          "LD2410 24GHz Human Presence Sensing Module (SEN0557)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0557"
        ],
        [
          "UART Capacitive Fingerprint Sensor (SEN0542)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0542"
        ]
      ]
    },
    {
      "heading": "DFRobot · Weather and pressure",
      "links": [
        [
          "Fermion: AHT20 Temperature and Humidity Sensor (SEN0527)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0527"
        ],
        [
          "Fermion: ICP-10111 Pressure Sensor (SEN0516)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0516"
        ],
        [
          "Gravity: AHT20 Temperature and Humidity Sensor (SEN0528)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0528"
        ],
        [
          "Gravity: BMP581 Barometric Pressure Sensor (SEN0665)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0665"
        ],
        [
          "Gravity: BMP585 High-Precision Barometric Pressure Sensor (SEN0664)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0664"
        ],
        [
          "Gravity: DHT20 Temperature & Humidity Sensor (SEN0497)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0497"
        ],
        [
          "Gravity: I2C BMP280 Barometer Sensor (SEN0226)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0226"
        ],
        [
          "Gravity: Tipping Bucket Rainfall Sensor (SEN0575)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0575"
        ],
        [
          "I2C Digital Temperature & Humidity Sensor (SEN0546)",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0546"
        ]
      ]
    },
    {
      "heading": "OrangeCrab",
      "links": [
        [
          "OrangeCrab r0.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=orangecrab-r0-2"
        ]
      ]
    },
    {
      "heading": "Particle · Boards and devices",
      "links": [
        [
          "Argon",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-argon"
        ],
        [
          "Boron",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-boron"
        ],
        [
          "Boron BRN404X",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-boron-brn404x"
        ],
        [
          "Electron",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-electron"
        ],
        [
          "Monitor One",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-monitor-one"
        ],
        [
          "Muon",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-muon"
        ],
        [
          "Photon",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-photon"
        ],
        [
          "Photon 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-photon-2"
        ],
        [
          "Tachyon",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-tachyon"
        ]
      ]
    },
    {
      "heading": "Particle · Breakouts and evaluation boards",
      "links": [
        [
          "B-Series Evaluation Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b-series-evaluation"
        ],
        [
          "E-Series Evaluation Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-e-series-evaluation"
        ],
        [
          "M-HAT for Raspberry Pi",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-m-hat"
        ],
        [
          "M.2 Breakout Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-m2-breakout"
        ],
        [
          "Shield Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-shield-shield"
        ],
        [
          "Tracker SoM Evaluation Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-tracker-som-eval"
        ]
      ]
    },
    {
      "heading": "Particle · Modules",
      "links": [
        [
          "B-SoM B404 / B402",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b404-b402"
        ],
        [
          "B-SoM B404X",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b404x"
        ],
        [
          "B-SoM B504e",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b504e"
        ],
        [
          "B-SoM B524 / B523",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-b524-b523"
        ],
        [
          "E-Series cellular module",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-e-series"
        ],
        [
          "E404X cellular module",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-e404x"
        ],
        [
          "M-SoM M404 / M524",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-m404-m524"
        ],
        [
          "M-SoM M635e",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-m635e"
        ],
        [
          "P2 Wi-Fi module",
          "https://valleytech-black-wire-guide.pages.dev/?board=particle-p2"
        ]
      ]
    },
    {
      "heading": "REYAX · Audio, power, UWB and RF",
      "links": [
        [
          "RYA8000 2.4 GHz audio module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rya8000"
        ],
        [
          "RYFP433 433.92 MHz receiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryfp433"
        ],
        [
          "RYP2850 programmable power module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryp2850"
        ],
        [
          "RYUW122 UWB antenna transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryuw122"
        ]
      ]
    },
    {
      "heading": "REYAX · Bluetooth and Wi-Fi",
      "links": [
        [
          "RYB070I Bluetooth LE module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryb070i"
        ],
        [
          "RYB080I Bluetooth LE module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryb080i"
        ],
        [
          "RYB2340 Bluetooth LE module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryb2340"
        ],
        [
          "RYB5510 Bluetooth LE, Thread and Zigbee module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryb5510"
        ],
        [
          "RYBG210 Bluetooth 5.1 module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rybg210"
        ],
        [
          "RYBG211 Bluetooth 5.1 module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rybg211"
        ],
        [
          "RYWB116 Wi-Fi and Bluetooth module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rywb116"
        ],
        [
          "RYWB117 Wi-Fi and Bluetooth module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rywb117"
        ],
        [
          "RYWDB51 dual-band Wi-Fi and Bluetooth module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rywdb51"
        ],
        [
          "RYWDB55 Wi-Fi 6 and BLE module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rywdb55"
        ]
      ]
    },
    {
      "heading": "REYAX · GNSS",
      "links": [
        [
          "RYS3520 UART GNSS module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys3520"
        ],
        [
          "RYS3521 UART GNSS module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys3521"
        ],
        [
          "RYS352A GNSS antenna module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys352a"
        ],
        [
          "RYS8830 GNSS module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys8830"
        ],
        [
          "RYS8833 GNSS module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys8833"
        ],
        [
          "RYS8838 GNSS dead reckoning module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys8838"
        ],
        [
          "RYS8839 GNSS module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rys8839"
        ]
      ]
    },
    {
      "heading": "REYAX · LoRa",
      "links": [
        [
          "RYLR330 LoRaWAN gateway mini PCIe card",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr330"
        ],
        [
          "RYLR428 multiband LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr428"
        ],
        [
          "RYLR42F multiband LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr42f"
        ],
        [
          "RYLR498 UART LoRa antenna module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr498"
        ],
        [
          "RYLR684 426/433/490 MHz LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr684"
        ],
        [
          "RYLR689 868/915 MHz LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr689"
        ],
        [
          "RYLR890 LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr890"
        ],
        [
          "RYLR896 UART LoRa antenna module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr896"
        ],
        [
          "RYLR924 multiband LoRa transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr924"
        ],
        [
          "RYLR948 LoRa transceiver with Cortex-M4",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr948"
        ],
        [
          "RYLR993 LoRaWAN and LoRa module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr993"
        ],
        [
          "RYLR998 UART LoRa transceiver module",
          "https://valleytech-black-wire-guide.pages.dev/?board=reyax-rylr998"
        ],
        [
          "RYLR999 LoRa and BLE transceiver",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-rylr999"
        ]
      ]
    },
    {
      "heading": "REYAX · RFID and NFC",
      "links": [
        [
          "RYRR10S 13.56 MHz RFID and NFC antenna module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryrr10s"
        ],
        [
          "RYRR30I 13.56 MHz RFID and NFC module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryrr30i"
        ],
        [
          "RYRR39U four-port UHF RFID reader",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryrr39u"
        ],
        [
          "RYRR50S 13.56 MHz RFID and NFC module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=reyax-ryrr50s"
        ]
      ]
    },
    {
      "heading": "Radxa",
      "links": [
        [
          "CM-A7 development kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm-a7-development-kit"
        ],
        [
          "CM4 IO Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-cm4-io-board"
        ]
      ]
    },
    {
      "heading": "Sipeed · Boards and compute modules",
      "links": [
        [
          "Lichee Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-lichee-nano"
        ],
        [
          "Lichee Pi 4A",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-lichee-pi-4a"
        ],
        [
          "LicheeRV Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-licheerv-nano"
        ],
        [
          "Longan Pi 3H",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-longan-pi-3h"
        ],
        [
          "M0P Dock",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m0p-dock"
        ],
        [
          "M0S module",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m0s-module"
        ],
        [
          "M0sense",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m0sense"
        ],
        [
          "M1s Dock",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-m1s-dock"
        ],
        [
          "Maix M1 / M1W modules",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-maix-m1-m1w"
        ],
        [
          "Maix-II Dock",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-maix-ii-dock-v831"
        ]
      ]
    },
    {
      "heading": "Sipeed · FPGA boards",
      "links": [
        [
          "Tang Nano 1K",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-tang-nano-1k"
        ],
        [
          "Tang Primer (EG4S20)",
          "https://valleytech-black-wire-guide.pages.dev/?board=sipeed-tang-primer-eg4s20"
        ]
      ]
    },
    {
      "heading": "Sipeed · Modules and displays",
      "links": [
        [
          "MaixSense-A010",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-maixsense-a010"
        ],
        [
          "SPMOD BT",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-bt"
        ],
        [
          "SPMOD Eink 1.54",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-eink"
        ],
        [
          "SPMOD LCD 1.14",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-lcd1-14"
        ],
        [
          "SPMOD LoRa",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-lora"
        ],
        [
          "SPMOD RFID",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-rfid"
        ],
        [
          "SPMOD Servo",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-servo"
        ],
        [
          "SPMOD ToF",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-tof"
        ],
        [
          "SPMOD Weather",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=sipeed-spmod-weather"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-C5-Relay-1CH-U",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-c5-relay-1ch-u"
        ],
        [
          "ESP32-S3-Touch-RLCD-4.2B",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-s3-touch-rlcd-4-2b"
        ]
      ]
    },
    {
      "heading": "makerdiary",
      "links": [
        [
          "M.2 Dock",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-m2-dock"
        ],
        [
          "Pitaya Go",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-pitaya-go"
        ],
        [
          "Pitaya-Link",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-pitaya-link"
        ],
        [
          "iMX RT1011 Nano Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-imxrt1011-nanokit"
        ],
        [
          "nRF52832-MDK V1",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52832-mdk-v1"
        ],
        [
          "nRF52832-MDK V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52832-mdk-v2"
        ],
        [
          "nRF52840 Connect Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52840-connectkit"
        ],
        [
          "nRF52840 M.2 Developer Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52840-m2-devkit"
        ],
        [
          "nRF52840 M.2 Module",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52840-m2"
        ],
        [
          "nRF52840 MDK USB Dongle",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52840-mdk-usb-dongle"
        ],
        [
          "nRF52840-MDK",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf52840-mdk"
        ],
        [
          "nRF9151 Connect Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=makerdiary-nrf9151-connectkit"
        ]
      ]
    },
    {
      "heading": "tinyVision.ai",
      "links": [
        [
          "pico-ice",
          "https://valleytech-black-wire-guide.pages.dev/?board=tinyvision-ai-pico-ice"
        ]
      ]
    },
    {
      "heading": "uPesy",
      "links": [
        [
          "ESP32 Wroom DevKit V1",
          "https://valleytech-black-wire-guide.pages.dev/?board=upesy-esp32-wroom-devkit-v1"
        ],
        [
          "ESP32 Wroom DevKit V2",
          "https://valleytech-black-wire-guide.pages.dev/?board=upesy-esp32-wroom-devkit-v2"
        ],
        [
          "ESP32 Wroom Low Power DevKit",
          "https://valleytech-black-wire-guide.pages.dev/?board=upesy-esp32-wroom-low-power-devkit"
        ],
        [
          "ESP32 Wrover DevKit",
          "https://valleytech-black-wire-guide.pages.dev/?board=upesy-esp32-wrover-devkit"
        ],
        [
          "RP2040 DevKit",
          "https://valleytech-black-wire-guide.pages.dev/?board=upesy-rp2040-devkit"
        ]
      ]
    }
  ]
},
 {
  "slug": "december-7-board-pinouts",
  "title": "December 7 board pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.3",
  "sections": [
    {
      "heading": "Find the diagram for your revision",
      "text": "21 new listings and 13 updated listings have references from 15 maker brands. The update includes 35 distinct physical pinout drawings. 30 references open at the original publisher or a documentation host. Six Seeed Studio drawings already in the offline library now identify the exposed pads on their matching XIAO display assemblies. Each entry gives the page, figure or connector scope where available.",
      "links": [
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.3/docs/EXPANSION-2026.12.3.md"
        ]
      ]
    },
    {
      "heading": "Adafruit",
      "links": [
        [
          "Fruit Jam Touch Deck Rev A",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=adafruit-fruit-jam-touch-deck-rev-a"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-M7S",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-m7s"
        ]
      ]
    },
    {
      "heading": "DFRobot",
      "links": [
        [
          "HUSKYLENS 2 K230 AI Vision Sensor",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0638-huskylens-2"
        ]
      ]
    },
    {
      "heading": "Elecrow",
      "links": [
        [
          "LR2012 LoRa Module V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-lr2012-v1"
        ],
        [
          "LR2021 LoRa Module V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-lr2021-v1"
        ],
        [
          "nRFLR2021 LoRa Module V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elecrow-nrflr2021-v1"
        ]
      ]
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP32-S3 Box 3",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp32-esp32-s3-box-3"
        ]
      ]
    },
    {
      "heading": "Khadas",
      "links": [
        [
          "VIM1",
          "https://valleytech-black-wire-guide.pages.dev/?board=khadas-vim1"
        ],
        [
          "VIM1S",
          "https://valleytech-black-wire-guide.pages.dev/?board=khadas-vim1s"
        ],
        [
          "VIM4",
          "https://valleytech-black-wire-guide.pages.dev/?board=khadas-vim4"
        ]
      ]
    },
    {
      "heading": "Libre Computer",
      "links": [
        [
          "Alta (AML-A311D-CC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-aml-a311d-cc"
        ],
        [
          "La Frite (AML-S805X-AC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-aml-s805x-ac"
        ],
        [
          "Le Potato (AML-S905X-CC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-aml-s905x-cc"
        ],
        [
          "Renegade (ROC-RK3328-CC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-roc-rk3328-cc"
        ],
        [
          "Renegade Elite (ROC-RK3399-PC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-roc-rk3399-pc"
        ],
        [
          "Tartiflette (AML-S905D-PC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-aml-s905d-pc"
        ],
        [
          "Tritium (ALL-H3-CC)",
          "https://valleytech-black-wire-guide.pages.dev/?board=libre-computer-all-h3-cc"
        ]
      ]
    },
    {
      "heading": "M5Stack",
      "links": [
        [
          "CoreP4X",
          "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-corep4x-c157"
        ]
      ]
    },
    {
      "heading": "NiceMCU",
      "links": [
        [
          "NiceMCU-C3F V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=nicemcu-c3f-v1-0"
        ]
      ]
    },
    {
      "heading": "Orange Pi",
      "links": [
        [
          "Orange Pi 4 LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4-lts"
        ],
        [
          "Orange Pi 6 Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-6-plus"
        ]
      ]
    },
    {
      "heading": "Radxa",
      "links": [
        [
          "SiRider S1",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-sirider-s1"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "XIAO 0.96inch IPS Display (ESP32S3)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-3a832a8f02c1f6a4cd"
        ],
        [
          "XIAO 0.96inch IPS Display (nRF52840)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-52ca232e284ac4b5e6"
        ],
        [
          "XIAO 1.14inch IPS Display (ESP32S3)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-e7082eb182f614652b"
        ],
        [
          "XIAO 1.14inch IPS Display (nRF52840)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-bd5e884db0b986f040"
        ],
        [
          "XIAO 1.47inch IPS Touch Display (ESP32S3)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-a7c495d474ce74ef6d"
        ],
        [
          "XIAO 1.47inch IPS Touch Display (nRF52840)",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1120ad25cf95f165f8"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-S3-LR1121-ePaper-2.13",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-s3-lr1121-epaper-2-13"
        ]
      ]
    },
    {
      "heading": "WeAct Studio",
      "links": [
        [
          "ESP32-S31-A Core Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-esp32-s31-a-v1-0"
        ]
      ]
    },
    {
      "heading": "Wemos",
      "links": [
        [
          "LOLIN S2 Mini",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-esp32-lolin-s2-mini"
        ],
        [
          "LOLIN S2 Pico",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-esp32-lolin-s2-pico"
        ],
        [
          "LOLIN S3 MINI",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-esp32-lolin-s3-mini"
        ],
        [
          "LOLIN S3 MINI PRO",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-esp32-lolin-s3-mini-pro"
        ]
      ]
    }
  ]
},
 {
  "slug": "recovered-manufacturer-pinouts",
  "title": "Recovered manufacturer pinouts",
  "description": "First Edition / 2026 · Digital collection 2026.12.2",
  "sections": [
    {
      "heading": "Find the diagram for your revision",
      "text": "43 new listings and 58 updated listings have references from 31 maker brands. The update includes 99 distinct physical pinout drawings. There are 15 original files available through the offline library. Additional references open at the manufacturer or its documentation host. Each entry gives the page, figure or connector scope where available.",
      "links": [
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.2/docs/EXPANSION-2026.12.2.md"
        ],
        ["Recovery results for all 55 original pages", "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.2/docs/SOURCE-RECOVERY-2026.12.2.md"]
      ]
    },
    {
      "heading": "2231puppy",
      "links": [
        [
          "E-Fidget (ATtiny841)",
          "https://valleytech-black-wire-guide.pages.dev/?board=2231puppy-e-fidget-attiny841"
        ]
      ]
    },
    {
      "heading": "Ai-Thinker",
      "links": [
        [
          "Ai Thinker ESP32-CAM",
          "https://valleytech-black-wire-guide.pages.dev/?board=ai-thinker-esp32-ai-thinker-esp32-cam"
        ]
      ]
    },
    {
      "heading": "Banana Pi",
      "links": [
        [
          "BPI-Bit",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-esp32-bpi-bit"
        ],
        [
          "BPI-Centi-S3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-esp32-bpi-centi-s3"
        ],
        [
          "BPI-Leaf-S3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-esp32-bpi-leaf-s3"
        ],
        [
          "BPI-Pico-2040",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-rp2040-bpi-pico-2040"
        ],
        [
          "BPI-PicoW-S3",
          "https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-esp32-bpi-picow-s3"
        ]
      ]
    },
    {
      "heading": "Cytron Technologies",
      "links": [
        [
          "EDU PICO 2 for Pico 2 W",
          "https://valleytech-black-wire-guide.pages.dev/?board=cytron-technologies-rp2350-edu-pico-2-for-pico-2-w"
        ],
        [
          "EDU PICO for Pico W",
          "https://valleytech-black-wire-guide.pages.dev/?board=cytron-technologies-rp2040-edu-pico-for-pico-w"
        ],
        [
          "Maker Nano RP2040",
          "https://valleytech-black-wire-guide.pages.dev/?board=cytron-technologies-rp2040-maker-nano-rp2040"
        ]
      ]
    },
    {
      "heading": "Dangerous Prototypes",
      "links": [
        [
          "Bus Pirate v3",
          "https://valleytech-black-wire-guide.pages.dev/?board=dangerous-prototypes-gpio-device-bus-pirate-v3"
        ]
      ]
    },
    {
      "heading": "Electronic Cats",
      "links": [
        [
          "Bast BLE V1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=electronic-cats-bast-ble"
        ],
        [
          "Bast Pro Mini M0",
          "https://valleytech-black-wire-guide.pages.dev/?board=electronic-cats-bast-pro-mini-m0"
        ]
      ]
    },
    {
      "heading": "Fablab Barcelona",
      "links": [
        [
          "Barduino",
          "https://valleytech-black-wire-guide.pages.dev/?board=fablab-barcelona-esp32-barduino"
        ]
      ]
    },
    {
      "heading": "Flipper Zero",
      "links": [
        [
          "Flipper Zero WiFi Dev",
          "https://valleytech-black-wire-guide.pages.dev/?board=flipper-zero-esp32-wifi-dev"
        ]
      ]
    },
    {
      "heading": "LILYGO",
      "links": [
        [
          "TTGO T8 V1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-ttgo-t8-v1-1"
        ],
        [
          "TTGO T8 V1.3",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-ttgo-t8-v1-3"
        ],
        [
          "TTGO T8 V1.7 ESP32",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-esp32-ttgo-t8-v1-7-esp32"
        ]
      ]
    },
    {
      "heading": "Longan Labs",
      "links": [
        [
          "Wio-E5 CAN FD Development Kit",
          "https://valleytech-black-wire-guide.pages.dev/?board=longan-labs-wio-e5-can-fd-dev-kit"
        ]
      ]
    },
    {
      "heading": "Luatos",
      "links": [
        [
          "Luatos ESP32-C3 Core Board – CH343 USB UART",
          "https://valleytech-black-wire-guide.pages.dev/?board=luatos-esp32-esp32-c3-core-board-ch343-usb-uart"
        ]
      ]
    },
    {
      "heading": "Micro Center",
      "links": [
        [
          "TS3095 ESP32 Core Board – USB-C",
          "https://valleytech-black-wire-guide.pages.dev/?board=micro-center-ts3095-usb-c"
        ]
      ]
    },
    {
      "heading": "MicroDev",
      "links": [
        [
          "MicroDev microS2",
          "https://valleytech-black-wire-guide.pages.dev/?board=microdev-esp32-micros2"
        ]
      ]
    },
    {
      "heading": "Microchip",
      "links": [
        [
          "AVR128DB48 Curiosity Nano",
          "https://valleytech-black-wire-guide.pages.dev/?board=microchip-avr128db48-curiosity-nano"
        ]
      ]
    },
    {
      "heading": "Milk-V",
      "links": [
        [
          "Duo Module 01 EVB",
          "https://valleytech-black-wire-guide.pages.dev/?board=milk-v-other-sbc-duo-module-01-evb"
        ]
      ]
    },
    {
      "heading": "Nologo",
      "links": [
        [
          "ESP32 Do",
          "https://valleytech-black-wire-guide.pages.dev/?board=nologo-esp32-esp32-do"
        ]
      ]
    },
    {
      "heading": "Olimex",
      "links": [
        [
          "ESP32-C3-DevKit-Lipo",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-esp32-c3-devkit-lipo"
        ],
        [
          "ESP32-C6-DevKit-Lipo",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-esp32-c6-devkit-lipo"
        ],
        [
          "ESP32-H2-DevKit-Lipo",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-esp32-h2-devkit-lipo"
        ],
        [
          "ESP32-S2-DevKit-Lipo",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-esp32-s2-devkit-lipo"
        ],
        [
          "ESP32-S3-DevKit-Lipo",
          "https://valleytech-black-wire-guide.pages.dev/?board=olimex-esp32-s3-devkit-lipo"
        ]
      ]
    },
    {
      "heading": "Orange Pi",
      "links": [
        [
          "Orange Pi 3",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3"
        ],
        [
          "Orange Pi 3 LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-3-lts"
        ],
        [
          "Orange Pi 3B V1.1.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-3b-v1-1-1"
        ],
        [
          "Orange Pi 3B V2.1",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-3b-v2-1"
        ],
        [
          "Orange Pi 4",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4"
        ],
        [
          "Orange Pi 4 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-4-pro"
        ],
        [
          "Orange Pi 4B",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-4b"
        ],
        [
          "Orange Pi 5 Max",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-5-max"
        ],
        [
          "Orange Pi 5 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-5-pro"
        ],
        [
          "Orange Pi 5B",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-5b"
        ],
        [
          "Orange Pi CM5 Base Board",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-cm5-base-board"
        ],
        [
          "Orange Pi Lite 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-lite-2"
        ],
        [
          "Orange Pi One",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-one"
        ],
        [
          "Orange Pi One Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-one-plus"
        ],
        [
          "Orange Pi PC",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-pc"
        ],
        [
          "Orange Pi PC Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-pc-plus"
        ],
        [
          "Orange Pi Plus 2E",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-plus-2e"
        ],
        [
          "Orange Pi Prime",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-prime"
        ],
        [
          "Orange Pi R1 Plus LTS",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-r1-plus-lts"
        ],
        [
          "Orange Pi R2S",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-r2s"
        ],
        [
          "Orange Pi Win",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-win"
        ],
        [
          "Orange Pi Win Plus",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-win-plus"
        ],
        [
          "Orange Pi Zero",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero"
        ],
        [
          "Orange Pi Zero 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-other-sbc-zero-2"
        ],
        [
          "Orange Pi Zero 3W",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-zero-3w"
        ],
        [
          "Orange Pi Zero 4",
          "https://valleytech-black-wire-guide.pages.dev/?board=orange-pi-zero-4"
        ]
      ]
    },
    {
      "heading": "Pololu",
      "links": [
        [
          "A-Star 32U4 Micro",
          "https://valleytech-black-wire-guide.pages.dev/?board=pololu-a-star-32u4-micro"
        ],
        [
          "A-Star 32U4 Mini",
          "https://valleytech-black-wire-guide.pages.dev/?board=pololu-a-star-32u4-mini"
        ],
        [
          "A-Star 32U4 Prime",
          "https://valleytech-black-wire-guide.pages.dev/?board=pololu-a-star-32u4-prime"
        ]
      ]
    },
    {
      "heading": "Radxa",
      "links": [
        [
          "Display 8 HD 15-to-40-pin FPC adapter",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=radxa-display-8-hd-15-to-40-pin-fpc"
        ],
        [
          "ROCK 5B",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-rock-5b"
        ],
        [
          "ROCK 5B+",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-rock-5b-plus"
        ],
        [
          "Radxa X2L",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-x2l"
        ],
        [
          "Radxa X4",
          "https://valleytech-black-wire-guide.pages.dev/?board=radxa-x4"
        ]
      ]
    },
    {
      "heading": "Raspberry Pi",
      "links": [
        [
          "Raspberry Pi Pico 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2350-pico-2"
        ],
        [
          "Raspberry Pi Pico 2 W",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2350-pico-2-w"
        ]
      ]
    },
    {
      "heading": "Renesas",
      "links": [
        [
          "EK-RA6M5 v1",
          "https://valleytech-black-wire-guide.pages.dev/?board=renesas-ek-ra6m5-v1"
        ]
      ]
    },
    {
      "heading": "STMicroelectronics",
      "links": [
        [
          "NUCLEO-F030R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f030r8"
        ],
        [
          "NUCLEO-F070RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f070rb"
        ],
        [
          "NUCLEO-F072RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f072rb"
        ],
        [
          "NUCLEO-F091RC",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f091rc"
        ],
        [
          "NUCLEO-F103RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f103rb"
        ],
        [
          "NUCLEO-F302R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f302r8"
        ],
        [
          "NUCLEO-F303RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f303re"
        ],
        [
          "NUCLEO-F334R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f334r8"
        ],
        [
          "NUCLEO-F401RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f401re"
        ],
        [
          "NUCLEO-F410RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f410rb"
        ],
        [
          "NUCLEO-F411RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f411re"
        ],
        [
          "NUCLEO-F446RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-f446re"
        ],
        [
          "NUCLEO-G070RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-nucleo-g070rb"
        ],
        [
          "NUCLEO-L010RB",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-nucleo-l010rb"
        ],
        [
          "NUCLEO-L053R8",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-l053r8"
        ],
        [
          "NUCLEO-L073RZ",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-l073rz"
        ],
        [
          "NUCLEO-L152RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-l152re"
        ],
        [
          "NUCLEO-L452RE",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-nucleo-l452re"
        ],
        [
          "NUCLEO-L476RG",
          "https://valleytech-black-wire-guide.pages.dev/?board=stmicroelectronics-other-nucleo-l476rg"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "BeagleBone Green Gateway",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-92925ce4377c66f0c9"
        ],
        [
          "reComputer J4012",
          "https://valleytech-black-wire-guide.pages.dev/?board=source-board-1a27b9220305d01d61"
        ]
      ]
    },
    {
      "heading": "Silicon Labs",
      "links": [
        [
          "EFR32xG28 Explorer Kit (xG28-EK2705A)",
          "https://valleytech-black-wire-guide.pages.dev/?board=silicon-labs-xg28-ek2705a"
        ]
      ]
    },
    {
      "heading": "Smart Panlee",
      "links": [
        [
          "ETH01 EVO",
          "https://valleytech-black-wire-guide.pages.dev/?board=smart-panlee-eth01-evo"
        ]
      ]
    },
    {
      "heading": "SparkFun",
      "links": [
        [
          "Artemis Thing Plus (WRL-15574)",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-artemis-thing-plus-wrl-15574"
        ]
      ]
    },
    {
      "heading": "StudioLab",
      "links": [
        [
          "Pico Expander (Pico 2 W carrier)",
          "https://valleytech-black-wire-guide.pages.dev/?board=studiolab-pico-expander-carrier"
        ]
      ]
    },
    {
      "heading": "Texas Instruments",
      "links": [
        [
          "MSPM0G3507 LaunchPad (LP-MSPM0G3507)",
          "https://valleytech-black-wire-guide.pages.dev/?board=texas-instruments-lp-mspm0g3507"
        ]
      ]
    },
    {
      "heading": "Turkish Technology Team Foundation",
      "links": [
        [
          "Deneyap Kart",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-kart"
        ],
        [
          "Deneyap Kart 1A",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-kart-1a"
        ],
        [
          "Deneyap Kart 1A v2",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-kart-1a-v2"
        ],
        [
          "Deneyap Kart G",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-kart-g"
        ],
        [
          "Deneyap Kart v2",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-kart-v2"
        ],
        [
          "Deneyap Mini",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-mini"
        ],
        [
          "Deneyap Mini v2",
          "https://valleytech-black-wire-guide.pages.dev/?board=turkish-technology-team-foundation-esp32-deneyap-mini-v2"
        ]
      ]
    },
    {
      "heading": "WIZnet",
      "links": [
        [
          "W232N serial-to-Ethernet module",
          "https://valleytech-black-wire-guide.pages.dev/?board=wiznet-w232n"
        ]
      ]
    }
  ]
},
 {
  "slug": "december-gpio-references",
  "title": "December GPIO references",
  "description": "First Edition / 2026 · Digital collection 2026.12.1",
  "sections": [
    {
      "heading": "Choosing the matching diagram",
      "text": "The December 3 scan added 17 listings and updated one existing listing. The entries include 16 distinct physical pinout drawings. 6 references are available offline and 12 open at their publishers. Check the revision printed on the PCB. On the ESP-VoCat magnetic connector, even the two UART GPIO numbers change between V1.0 and V1.2.",
      "links": [
        [
          "Manufacturer sources and review notes",
          "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.12.1/docs/EXPANSION-2026.12.1.md"
        ]
      ]
    },
    {
      "heading": "DFRobot",
      "links": [
        [
          "Gravity: SGP40 Air Quality Sensor / SEN0394",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0394"
        ],
        [
          "Gravity: PM2.5 Air Quality Sensor / SEN0460",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=dfrobot-sen0460"
        ]
      ]
    },
    {
      "heading": "Espressif",
      "links": [
        [
          "ESP-VoCat V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp-vocat-v1-0"
        ],
        [
          "ESP-VoCat V1.2",
          "https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp-vocat-v1-2"
        ]
      ]
    },
    {
      "heading": "LILYGO",
      "links": [
        [
          "T-ETH Elite LoRa Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-eth-elite-lora-shield"
        ],
        [
          "T-ETH Elite LTE Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-eth-elite-lte-shield"
        ],
        [
          "T-ETH Elite Gateway Shield",
          "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-eth-elite-gateway-shield"
        ]
      ]
    },
    {
      "heading": "Pimoroni",
      "links": [
        [
          "Pimoroni Pico LiPo 2",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-pico-lipo-2"
        ],
        [
          "Pimoroni Pico LiPo 2 XL W",
          "https://valleytech-black-wire-guide.pages.dev/?board=pimoroni-pico-lipo-2-xl-w"
        ]
      ]
    },
    {
      "heading": "RAKwireless",
      "links": [
        [
          "RAK13003 WisBlock IO Expansion Module",
          "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=rakwireless-rak13003-wisblock-io-expansion-module"
        ]
      ]
    },
    {
      "heading": "Raspberry Pi",
      "links": [
        [
          "Raspberry Pi Pico",
          "https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-rp2040-pico"
        ]
      ]
    },
    {
      "heading": "Seeed Studio",
      "links": [
        [
          "XIAO Robot Board V1.0",
          "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-xiao-robot-board-v1-0"
        ]
      ]
    },
    {
      "heading": "SparkFun",
      "links": [
        [
          "MicroMod nRF52840 Processor",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-micromod-nrf52840-processor"
        ],
        [
          "Artemis Module – Engineering Version (WRL-15376)",
          "https://valleytech-black-wire-guide.pages.dev/?board=sparkfun-artemis-module-wrl-15376"
        ]
      ]
    },
    {
      "heading": "Waveshare",
      "links": [
        [
          "ESP32-S3-RS485-RS232",
          "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-s3-rs485-rs232"
        ]
      ]
    },
    {
      "heading": "WeAct Studio",
      "links": [
        [
          "CH32L103Cx Development Board (CH32L103C8T6)",
          "https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-ch32l103c8t6-v1-1"
        ]
      ]
    },
    {
      "heading": "Wemos",
      "links": [
        [
          "LOLIN D32 Pro",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-d32-pro-v2-0-0"
        ],
        [
          "W600-PICO",
          "https://valleytech-black-wire-guide.pages.dev/?board=wemos-w600-pico-v1-0-0"
        ]
      ]
    }
  ]
},
 {
   "slug": "wireless-tag-board-and-module-references",
   "title": "Wireless-Tag board and module references",
   "description": "First Edition / 2026 · Digital collection 2026.11.5",
   "sections": [
     {
       "heading": "Find the model and source",
       "text": "Collection 2026.11.5 adds 114 listings and expands 2 existing listings. The Wireless-Tag register links 83 distinct original files with physical pinouts and 28 supporting reference files across 62 board or device listings and 54 maker parts. The new source drawings open at the manufacturer. Use an internet connection to follow them from the desktop app.",
       "links": [
         [
           "Wireless-Tag register and original sources",
           "https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.11.5/docs/EXPANSION-2026.11.5.md"
         ]
       ]
     },
     {
       "heading": "Identify Ethernet and Cx board revisions",
       "text": "The original WT32-ETH01 and WT32-ETH01 PRO have different processors and header layouts. The PRO interface drawing shows both faces, with the contact labels on the rear view. The SN2 drawing uses separate C2 and C3 columns. One left-side pad is ground on C2 and IO19 on C3.",
       "links": [
         [
           "WT32-ETH01",
           "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt32-eth01"
         ],
         [
           "WT32-ETH01 PRO",
           "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt32-eth01-pro"
         ],
         [
           "SN2 C2 board",
           "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt9932c2-sn2"
         ],
         [
           "SN2 C3 board",
           "https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt9932c3-sn2"
         ]
       ]
     },
     {
       "heading": "Match the expansion accessory",
       "text": "The WTP4MINI-POE and WTP4MINI-PWR guides show the host and accessory sides of each mating connector. Open Figure 4 on page 7 of the guide for the accessory fitted to your board.",
       "links": [
         [
           "PoE accessory",
           "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-wtp4mini-poe"
         ],
         [
           "Power accessory",
           "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-wtp4mini-pwr"
         ]
       ]
     },
     {
       "heading": "Check the WT01P461-S1 module revision",
       "text": "The module entry includes the V1.1 datasheet. Its 88-pad drawing matches the earlier source already in the guide.",
       "links": [
         [
           "WT01P461-S1 module",
           "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-wt01p461-s1"
         ]
       ]
     },
     {
       "heading": "Identify the 7-inch LCD flex tail",
       "text": "The ZX7D00G1060RH024-A and ZX7D00G1060RH001-A each have a manufacturer PDF under their exact part number. Both PDFs reproduce the same drawing and 50-contact signal table. Check the panel marking and the contact orientation in Figure 1. The signal table starts on PDF page 6.",
       "links": [
         [
           "ZX7D00G1060RH024-A",
           "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-zx7d00g1060rh024-a"
         ],
         [
           "ZX7D00G1060RH001-A",
           "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-zx7d00g1060rh001-a"
         ]
       ]
     }
   ]
 },
 {
  slug: 'november-29-board-and-module-pinouts',
  title: 'November 29 board and module pinouts',
  description: 'First Edition / 2026 · Digital collection 2026.11.4 · 21 new listings and 24 physical diagrams',
  sections: [
   {heading: 'Find the original drawing', text: 'Search Board library for the 12 boards and Displays & modules for the 9 maker modules. Three Wireless-Tag header maps are included in the offline library. The other 21 drawings open at their publishers and require internet access. Each entry identifies the reviewed view or connector.', links: [['All 21 listings, revisions and drawing sources', 'https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.11.4/docs/EXPANSION-2026.11.4.md']]},
   {heading: 'Wireless-Tag TINY headers and the WT01P461-S1 module', text: 'Read the full model name on the board. The WT9932C2-TINY and WT9932C3-TINY drawings are both V1.0 and have different left-edge contacts. The WT9932C61-TINY uses the V1.1 map and its matching January 2026 schematic. These are drawing revisions. The WT9932S3-NANO has its own manufacturer-hosted map, with USB-C at the top and the Arduino labels aligned to the ESP GPIOs. The separate WT01P461-S1 module datasheet locates all 88 perimeter pads in figure 7 on page 10 and gives their functions in section 3.2.', links: [['WT9932C61-TINY header map', 'https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt9932c61-tiny'], ['WT9932S3-NANO header map', 'https://valleytech-black-wire-guide.pages.dev/?board=wireless-tag-wt9932s3-nano'], ['WT01P461-S1 module drawing', 'https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=wireless-tag-wt01p461-s1']]},
   {heading: 'Choose the matching WeAct layout', text: 'The compact STM32G473 Core Board has double-row headers. The STM32G473 Core Board Long has one row on each side. Each drawing shows its own layout on page 1. On the CANFD DevBoard V1 ESP32-C5, choose the drawing for the terminal-block or OBD2 assembly fitted to the board.', links: [['Compact STM32G473 board', 'https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-stm32g473-core-board'], ['Long STM32G473 board', 'https://valleytech-black-wire-guide.pages.dev/?board=weact-studio-stm32g473-core-board-long']]},
   {heading: 'Match the connector and viewing side', text: 'M5Stack’s single-channel Unit EncoderMotor Driver U232 has separate front and rear views. Use the front view for the supply and motor/encoder contacts and the rear view for the four-contact Grove port. On Waveshare’s ESP32-S3-RS485-2CH, the PCB header map and enclosure terminal view cover different connectors. The Adafruit VL53L5CX breakout drawing identifies its six edge pads, while makerdiary’s nRF54L15 Connect Kit Rev.A drawing shows both board faces.', links: [['Unit EncoderMotor Driver U232', 'https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=m5stack-unit-encodermotor-driver-u232'], ['Waveshare ESP32-S3-RS485-2CH', 'https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-s3-rs485-2ch']]}
  ]
 },
 {
  slug: 'tindie-pinouts-november-2026',
  title: 'Tindie board and carrier pinouts',
  description: 'First Edition / 2026 · Digital collection 2026.11.3 · 24 physical pinout references across 22 listings',
  sections: [
   {heading: 'Find the matching drawing', text: 'Seventeen listings add boards or carrier variants. Seven drawings fill gaps for the GLYPH C3, C6 and H2, the HiiBot IoTs2 and the RP2040 PicoADK. The digital collection includes four licensed originals. Twenty references open at the original source.', links: [['Model register and original sources', 'https://github.com/valleytechsolutions/black-wire-pinouts/blob/v2026.11.3/docs/EXPANSION-2026.11.3.md']]},
   {heading: 'HiiBot IoTs2 V1 and V2', text: 'Match the marking on the PCB. SPI clock moves from GPIO40 on V1 to GPIO39 on V2. The user button moves from GPIO21 to GPIO0.', links: [['Open the HiiBot IoTs2 record','https://valleytech-black-wire-guide.pages.dev/?board=hangzhou-leban-esp32-hiibot-iots2']]},
   {heading: 'Tall Dog carrier revisions', text: 'Select the Teensy host version and the carrier printed on your board. The Standard, DIP-64, Uno and Due carriers for Teensy 3.5/3.6 have distinct header layouts. Each entry points to the seller PDF and identifies its pinout page.'},
   {heading: 'Drawings on hold', text: 'The Achiraware ESP32-S3 map conflicts with the seller schematic on native USB D− and D+. The RP2350B BellsNWhistles map labels J8 ground as pin 6, while the maker schematic and PCB place it on pin 8. Both drawings remain on hold.'}
  ]
 },
 {"slug": "november-25-gpio-pinouts", "title": "November 25 GPIO pinouts and revised boards", "description": "First Edition / 2026 • Collection 2026.11.2 • App 0.16.5", "sections": [{"heading": "New GPIO references", "text": "The guide adds 23 boards and devices and 17 maker modules. It includes 28 distinct original pinout images, two printable Arduino PDFs, and manufacturer links to 11 physical diagrams and three peripheral signal references.", "links": [["Model register, source links and release dates", "https://github.com/valleytechsolutions/black-wire-pinouts/blob/fa77c6738a6cdf6b16f7ea51dade7e3b3420bc38/docs/EXPANSION-2026.11.2.md"]]}, {"heading": "Match the revision printed on the board", "text": "Look for v1.2 on the back of the Seeed XIAO nRF54L15 or Sense before using the rear pad map. The 3V3, RST2, SWCLK2 and SWDIO2 pads moved. Both V1.2 models use the same rear drawing. On Arduino Modulino Thermo, match the PCB marking and sensor to the HS3003 or GXHT30C diagram.", "links": [["XIAO nRF54L15 Sense V1.2", "https://valleytech-black-wire-guide.pages.dev/?board=seeed-studio-xiao-nrf54l15-sense-v1-2"], ["Arduino Nano XL Link pinouts", "https://valleytech-black-wire-guide.pages.dev/?board=arduino-nano-xl-link"]]}, {"heading": "Manufacturer-hosted diagrams", "text": "Search for T-Display CM0, T-CAN485 C5, LP-EM-CC2341R10 or Waveshare ESP32-S31-Touch-LCD-4.3C. Open Online diagrams for the manufacturer’s original. Each entry identifies the connector or view, review date, rights and file hash. These links require internet access. The offline library includes the licensed source files.", "links": [["LILYGO T-Display CM0", "https://valleytech-black-wire-guide.pages.dev/?board=lilygo-t-display-cm0"]]}, {"heading": "Desktop library update", "text": "In Updates & offline library, choose Check for updates. Once the 0.16.5 release is available, download the update, restart, and choose Download offline library to save the new originals.", "links": [["Installer downloads and validation", "https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/tag/v0.16.5"]]}]},
 {"slug": "november-3-hardware-update", "title": "November 3: new pinouts, sensors and hardware documentation", "description": "Collection 2026.11.1 adds 15 listings, updates three existing listings and saves 33 references, including nine physical pinout images. Includes the November 7 Cerberus addition.", "sections": [{"heading": "November 7: Cerberus by 463n7.io", "text": "The supplied Cerberus hardware pinout is now searchable by Cerberus, 463n7.io, ESP32-S3 and ESP32-C5, with a Devices & IoT listing. The original 1638 × 1091 image maps the physical J1/J2 headers, component side with antennas up. Manufacturer specifications are linked separately; the supplied artwork has no identified PCB revision or independently established diagram license. Alternate-function badges and shared onboard signals do not establish unused peripheral pins.", "links": [["Open Cerberus in the guide", "https://valleytech-black-wire-guide.pages.dev/?board=463n7-io-cerberus"], ["463n7.io manufacturer specifications", "https://463n7.io/products/cerberus-development-board"]]}, {"heading": "Physical board pinouts", "text": "Waveshare ESP32-S31-Zero, Wireless-Tag WT9932P4C61-TINY and WT9932P4-TINY, Unexpected Maker TinyC6[D] and TinyPICO[D], and Sipeed Tang Nano and Tang Nano 9K now have original physical pinout images. The existing TinyPICO Nano listing gained a clearly V4-scoped pad map. Revision notes, creator attribution and source links accompany each reference. Images are source references, not independent approval of every electrical limit or connector."}, {"heading": "Sensors, NFC and expansion boards", "text": "SparkFun BMI330 and BMA456 breakouts, Adafruit RV-8803, and ELECHOUSE ST25R3916B Mini V2 have supporting labels and hardware documentation. Mini V2 ships in I2C mode; its manual includes older V1 current measurements that must not be treated as V2 tested limits. Milk-V Titan V2.1, Antmicro Jetson Orin PCIe expansion and Electronic Cats CAN bus add-on references retain their supporting-only scope. Schematics, port labels and cable diagrams are not counted as complete board pinouts."}, {"heading": "New kits and documented gaps", "text": "The November 3 Seeed OpenDisplay 4.26-inch Mono and 7.3-inch Color kit names now find their existing EN05 and EN04 board records. The source pass attempted all 163 existing brand labels and 256 seed URLs, with 49 initial retrieval failures. Selected follow-ups found both fresh documentation and older omissions; this is not an exhaustive inventory. Heltec RadioCore rights/source conflicts, Orange Pi 6 Plus retrieval failures and the Si5351C/older-Si5351A guide mismatch remain explicit research gaps.", "links": [["Detailed findings, dates and source register", "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/EXPANSION-2026.11.1.md"]]}, {"heading": "Updating your desktop library", "text": "Collection 2026.11.1 is bundled with app 0.16.4. Check the release page for validated installers. In a supported installed app, open Updates & offline library, choose Check for updates, Download update, then Restart & update. After restart, Download offline library saves the new references and reuses unchanged verified files. Windows and Linux package validation is reported with the release; no macOS binary or publisher signing is implied.", "links": [["Desktop releases and validation", "https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest"]]}, {"heading": "Edition and original creators", "text": "This remains First Edition / 2026. Digital collection snapshots and application versions are independent of future printed editions. Manufacturer and original creator rights remain separate from Black Wire editorial/code licenses. Required notices are included; unresolved artwork redistribution and print permissions remain recorded. No new independent power measurements were added."}]},
 {"slug": "october-30-hardware-update", "title": "October 30: new hardware references and desktop collection update", "description": "Collection 2026.10.6 adds 13 listings, updates one board and saves 39 references.", "sections": [{"heading": "New physical pinouts", "text": "Wireless-Tag WT9932S31-TINY, Adafruit Metro ESP32-P4 Hydra, Waveshare ESP32-S3-LR1121-ePaper-2.9, Waveshare ESP32-P4-Core and M5Stack Stamp Timer Power2 have original physical pinout references. Manufacturer manuals, schematics and exact model/revision notes accompany the maps. ESP32-S31 remains distinct from ESP32-S3 in search."}, {"heading": "Sensors and single-board computers", "text": "M5Stack Unit DoF6, DoF9, DoF10 and BMM350 were released on October 23 according to the manufacturer. Manuals, connector labels and component datasheet links are available. LattePanda Sigma 2 has ten connector/switch diagrams and manufacturer specifications. Supporting connector labels and diagrams are not counted as complete physical board maps."}, {"heading": "Earlier omissions and open gaps", "text": "Wireless-Tag WTDKP4C5-S1, WT99P461-S1 and WT9932P4-MINI-A1 manuals and schematics are now saved. The existing Waveshare ESP32-DEV-KIT-XX gained its schematic without duplicating an unchanged pinout. Source discovery reached all 163 existing brand labels; inaccessible sources and missing physical maps remain explicit. This is not a complete worldwide inventory.", "links": [["Detailed source register and gaps", "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/EXPANSION-2026.10.6.md"], ["Gitea mirror", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.10.6.md"]]}, {"heading": "Desktop updates and offline use", "text": "Desktop 0.16.3 includes collection 2026.10.6 and the preceding 2026.10.5 additions. Check the release page for published packages and their native installation and updater validation. Supported installed apps use Updates & offline library, then Check for updates, Download update and Restart & update. Use Download offline library afterward to cache new references; unchanged verified files are reused.", "links": [["Desktop releases and validation", "https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest"]]}, {"heading": "Edition and attribution", "text": "First Edition / 2026 stays unchanged. Adafruit Hydra references retain Limor Fried/Ladyada and Adafruit attribution under CC BY-SA 3.0, with the original README and license included. Other original manufacturer rights remain as recorded. No independent electrical tests or complete-device approvals are claimed."}]},
 {"slug": "october-brand-sweep", "title": "October brand sweep: new references and open gaps", "description": "Collection 2026.10.5 adds 16 board/device records and 16 maker records with original manufacturer references.", "sections": [{"heading": "New physical maps", "text": "XIAO STM32C5 front and back maps, PaperDIY FPC connector references, three 01space development boards, and W6100-EVB-Pico/Pico2 are now searchable. These contribute nine physical-pinout image entries. Some additions are older omissions, not newly launched hardware."}, {"heading": "More useful board documentation", "text": "Sixteen Adafruit sensor and interface breakouts include saved hardware-guide PDFs, schematics and labeled PCB layouts. Additional records cover W6300 Pico variants, LILYGO T-Dongle-S3-Dual/Plus, Raspberry Pi Compute Module Zero, Radxa X5/Cubie A7S, Inventor 2350 W and SparkFun IoT RedBoard RP2350. Physical maps still need verification for those supporting-document records. Search by exact model and check the reference-type label."}, {"heading": "What the sweep establishes", "text": "Source discovery was attempted for all 163 existing brand labels. That includes aliases, resellers and unidentified manufacturers; it is not proof of a complete worldwide inventory. The public register records retrieval gaps and follow-up work. W6300 physical maps are explicitly marked coming soon by WIZnet. A chip datasheet or photograph never substitutes for a board pinout.", "links": [["Read the additions and brand register", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.10.5.md"], ["GitHub mirror of the audit", "https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/docs/EXPANSION-2026.10.5.md"]]}, {"heading": "Edition, rights and desktop availability", "text": "First Edition / 2026 remains unchanged. Manufacturer artwork retains its original rights; collected references are not independent electrical tests or complete-device approvals. This is a collection and browser update on the 0.16.2 source tree. Existing desktop installers remain version 0.16.1 until a separately tested installer release is published."}]},
 {"slug": "vendor-documentation-recovery", "title": "Manufacturer manuals, schematics and pinout gaps", "description": "Collection 2026.10.4 expands Waveshare, M5Stack and NodeMCU documentation while keeping the limits of each source clear.", "sections": [{"heading": "More source documents beside each board", "text": "571 reference attachments enrich 416 existing listings: 555 PDFs, nine physical-pinout entries, five GPIO function diagrams and two full-page connector tables. The collection now contains 4,457 board reference entries and 1,599 physical-pinout entries. Listing counts include historical and assembly aliases, not unique hardware."}, {"heading": "Read the exact document scope", "text": "NodeMCU DevKit 0.9 and 1.0 gain official board schematics. ToughC5 and Unit 8Servos2-I2C have saved manufacturer hardware guides. ATOM Lite, StampS3A, Nesso N1 connectors and several Waveshare boards gain physical maps. A module within a kit, a connector table and a full-device map are labeled separately. Match the pictured revision before wiring.", "links": [["Review additions and remaining gaps", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.10.4.md"]]}, {"heading": "Datasheets are not interchangeable", "text": "A manufacturer manual may provide specifications without being a separate board datasheet. The ESP32-C5 chip datasheet is identified as component documentation, never as a board power specification. A Waveshare file named ESP32-P4-Pico-datasheet.pdf contains a schematic and is classified by its contents. ToughC5 still lacks a verified whole-device physical map; NodeMCU ESP32-C2 hardware provenance remains unresolved."}, {"heading": "Originals and viewing performance", "text": "The four Nesso N1 images are unusually large. Smaller screen previews make them practical to browse; Save original retains their full source resolution. All new originals have recorded source URLs, SHA-256 hashes and review/rights labels. Electrical verification and permission to print manufacturer artwork remain separate work. First Edition / 2026 is unchanged."}]},
 {"slug": "waveshare-c5-and-support", "title": "C5 boards, new references and project support", "description": "Waveshare C5 pinouts, M5Stack and NodeMCU reference updates, and the optional Patreon link.", "sections": [{"heading": "Find your C5 board", "text": "ESP32-C5-Pico and ESP32-C5-MINI-KIT each already had two pinout images. Their current manufacturer pinout images match the saved hashes. Original board schematics and M/U/UM variant aliases are now included. Search ESP32-C5 Mini or the full model name, then match the exact PCB revision.", "links": [["ESP32-C5-Pico", "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c5-pico"], ["ESP32-C5-MINI-KIT", "https://valleytech-black-wire-guide.pages.dev/?board=waveshare-esp32-esp32-c5-mini-kit"]]}, {"heading": "New and expanded references", "text": "Collection 2026.10.3 adds Waveshare ESP32-S3-LR1121-OLED-1.54, ESP32-S3-RS485-WLED and the older M5Stack Base PLC-M12 v1.1 revision. ToughC5, Unit 8Servos2-I2C and NodeMCU DevKit 0.9/1.0 gain references. Eleven attachments include two partial physical pinouts, six PDFs, two label images and a function sheet. WLED terminal functions distinguish 5 V level-shifted LED outputs from 3.3 V GPIOs."}, {"heading": "Coverage stays explicit", "text": "All nine products in the current Waveshare C5 documentation category are tracked; complete pinout approval is separate. M5Stack releases through the latest listed October 9 entries were checked. No new official NodeMCU hardware release was established. Failed downloads and unresolved revision/alias leads remain recorded. Source artwork retains its own rights. First Edition / 2026 and the book draft are unchanged.", "links": [["Review scope and remaining gaps", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.10.3.md"]]}, {"heading": "Support the project", "text": "The small card near the bottom of the sidebar and the footer link open Valleytech Solutions on Patreon. Supporting the project is optional. The guide loads no Patreon widget or tracker; the external site opens only when you choose the link.", "links": [["Support Valleytech Solutions", "https://www.patreon.com/valleytechsolutions"]]}]},
 {"slug": "vendor-reference-update", "title": "New vendor pin and schematic references", "description": "Find the October additions from Seeed, M5Stack, Waveshare, Arduino, Adafruit, DFRobot and Renesas.", "sections": [{"heading": "Find the exact model", "text": "Search ToughC5, Chain MIC, Chain Switch, Chain RGB, PaperMono-Lite, StackChan Core, DinMeter v1.1, AI Pyramid-Pro, UNO Breakout Carrier or EK-RA8P1 v1. These ten new records join expanded references for 124 existing records. Variant names and source revisions remain separate.", "links": [["ToughC5", "https://valleytech-black-wire-guide.pages.dev/?board=m5stack-toughc5"], ["UNO Breakout Carrier", "https://valleytech-black-wire-guide.pages.dev/?board=arduino-uno-breakout-carrier"], ["EK-RA8P1 v1", "https://valleytech-black-wire-guide.pages.dev/?board=renesas-ek-ra8p1-v1"]]}, {"heading": "Read the connector and its purpose", "text": "Selected XIAO edge contacts and M5Stack HY2.0, Hat2-Bus and Cardputer-Adv EXT connectors have searchable source-backed pin-purpose tables. They cover 159 external contacts; internal GPIO allocation tables are not presented as exposed terminals. Use the matching manufacturer image for physical orientation and check all voltage and configuration requirements."}, {"heading": "Keep reference types distinct", "text": "The 232 added references include 14 physical pinout images, 152 original PDFs, 13 pin-function sheets and 53 supporting label, GPIO or connector references. Arduino carrier pages distinguish 3.3 V MCU signals from 1.8 V MPU signals. Renesas manual pages retain jumper, switch and unpopulated-header notes. Source photos, block diagrams and schematics do not establish a complete physical pinout."}, {"heading": "Coverage and publication", "text": "Collection 2026.10.2 is within First Edition / 2026. This targeted pass is not a complete worldwide inventory. Failed downloads, exact-variant leads and electrical-review gaps remain recorded. Original artwork retains its own rights. Existing desktop installers retain their published catalogs; the expanded references are available in the browser guide and current source.", "links": [["Full intake and remaining work", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.10.2.md"]]}]},
 {slug:'highboy-schematic',title:'High Boy V2_03 schematic',description:'The eight-page schematic dated September 29, 2026, with the older MVP revision kept separate.',sections:[
  {heading:'Open the updated schematic',text:'The High Boy V2_03 record contains the user-supplied original PDF, dated September 29, 2026. It covers power, ESP32-P4/C5 processors, radio, RFID/NFC, display and audio peripherals, GPIO/microSD connectors, and USB/UART. Search Highboy or High Boy V2_03 in the guide. Use PDF page 7 for the GPIO/microSD connector sheet and page 8 for USB/UART.',links:[['Open High Boy V2_03','https://valleytech-black-wire-guide.pages.dev/?board=high-code-gpio-device-high-boy-production-version'],['Source and checksum','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/HIGHBOY-2026.10.1.md']]},
  {heading:'Match the hardware revision',text:'V2_03 comes from the supplied filename; the drawing revision boxes are blank. Original sheet totals are inconsistent, and prototype annotations remain present. Final production status and electrical correctness have not been independently verified. The historical REV 2.2 MVP uses ESP32-S3 and has a separate connector-label image. Do not transfer pin assignments between the two revisions.'},
  {heading:'Coverage and rights',text:'This is a circuit schematic, not a complete physical connector-location map. All eight pages were visually reviewed, and the original PDF bytes are preserved. Manufacturer artwork retains its own rights; guide inclusion does not establish permission for commercial printing or reuse. This content update is collection snapshot 2026.10.1 within First Edition / 2026. Previously published desktop installers retain their bundled catalogs; the updated schematic is available here in the browser guide.'}
 ]},
 {slug:'desktop-updates',title:'Install and update the desktop app',description:'One installer, a persistent offline library and updates inside Black Wire.',sections:[
  {heading:'Install once',text:'On Windows x64, run Setup and open Black Wire Technical Reference Guide from the desktop or Start menu. Run Setup again to restore a missing desktop shortcut. On an Intel or AMD 64-bit Parrot OS laptop, run the one-line installer from your desktop terminal to add the app to the desktop and Applications menu. Other Debian-compatible desktops can install the amd64 DEB from the release.',links:[['Parrot OS install command','https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/blob/main/docs/DOWNLOADS.md#parrot-os-on-intel-or-amd-64-bit'],['GitHub downloads','https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest']]},
  {heading:'Prepare for offline work',text:'Search, previews and wiring guides are included. Original reference files download when opened. Choose Updates & offline library, then Download offline library to save the whole collection before going offline. Wait for Ready for offline use. Downloads are verified against the bundled hashes, and completed files are reused if you pause, restart or update.'},
  {heading:'Update without starting over',steps:['Open Updates & offline library and choose Check for updates.','Choose Download update when a newer release is available.','Choose Restart & update when ready. Bookmarks, measurements and downloaded references remain on this computer. Linux DEB updates may request administrator authentication.']},
  {heading:'Requirements and release status',text:'Downloads require internet access and free disk space. The Windows installer is unsigned. The Linux package supports amd64. The browser guide also works on other architectures.',links:[['Platform details and troubleshooting','https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/blob/main/docs/DOWNLOADS.md']]}
 ]},
 {"slug": "reference-viewer", "title": "Zoom and pan a reference", "description": "Pinch, drag and use keyboard controls on original images and PDF pages.", "sections": [{"heading": "Choose your control", "items": ["Touch: pinch with two fingers to zoom; drag with one finger to pan. Double-tap toggles between 100% and 200%.", "Mouse: drag to pan, double-click to toggle zoom, or use the zoom buttons.", "Trackpad: pinch uses Ctrl+wheel where the browser exposes it; ordinary scrolling pans the sheet.", "Keyboard: focus the reference pane, then press + or - to zoom and 0 to return to 100%."]}, {"heading": "Keep the drawing in context", "text": "Zoom ranges from 25% to 600%. Pinching changes the reference inside its pane, not the rest of the page. New references start at their default scale. Image pixels cannot reveal detail absent from the original source; use the original PDF or vector companion when available."}, {"heading": "Read a PDF", "text": "Page and rotation controls remain available. At high zoom, the viewer limits canvas memory and briefly scales the previous rendering while a sharper page is prepared. Download the original for printing or another PDF reader. Browser-emulated touch is regression-tested; physical touch and Safari behavior can vary."}]},
 {"slug": "radio-and-gpio-references", "title": "LoRa radios and GPIO devices", "description": "Match the radio module, carrier, region and board revision before using a connector reference.", "sections": [{"heading": "Start with the exact model", "text": "Search RAK11161, RAK3212, HT-N5262M, Mesh Node T096, nRFLR1121, H4M Pro, ESP32-MDK, HALMET, HALPI2 or SH-ESP32. Radio modules, host boards and enclosed nodes are separate records. A firmware target or shared radio chip does not establish a common connector order."}, {"heading": "Module and carrier numbering differ", "text": "RAK WisConnector tables use 40 numbered contacts plus F contacts, separate from module castellations. Elecrow module pin maps do not establish carrier header positions. Wio-SX1262-LF is a separate 28-contact module from the similarly named HF add-on. D1 mini Lite uses ESP8285; standard and Pro references are revision-specific ESP8266 boards."}, {"heading": "Keep GPIO gaps visible", "text": "H4M Pro has original source schematics and identification photography; a complete physical GPIO map is still needed. The older H4M connector image in the MDK project is not asserted to apply to H4M Pro. Heltec T1 preliminary documentation and missing HT-N5262M datasheet links retain their source notes. Label photos and block diagrams are supporting references, not complete pinouts."}, {"heading": "Study a practical example", "text": "Random Nerd Tutorials provides an ESP32/RFM95 LoRa wiring project. Follow the exact hardware, radio band, logic levels and software assignments used by that project; do not treat its wiring as a universal ESP32 map. The original tutorial and illustrations belong to their authors.", "links": [["Random Nerd Tutorials: ESP32 with RFM95", "https://randomnerdtutorials.com/esp32-lora-rfm95-transceiver-arduino-ide/"]]}, {"heading": "Coverage and credits", "text": "This snapshot adds 34 records, enriches 12 and saves 104 reference attachments, including 25 physical pinout images and 164 sourced pin-function rows. More RAK, Heltec, Seeed, Elecrow and distributor leads remain open; no complete worldwide inventory is claimed. Manufacturer artwork retains its own rights. The editorial edition remains First Edition / 2026.", "links": [["Intake and remaining gaps", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.09.13.md"]]}]},
 {"slug": "halehound-and-elechouse-hardware", "title": "HaleHound and Elechouse hardware references", "description": "Find CYD assembly diagrams, exact NFC module variants and original connector documentation.", "sections": [{"heading": "Start with the exact hardware", "text": "HaleHound kit assemblies, their QDtech display boards and individual Elechouse modules have separate records. Search HaleHound, E32R28T, E32R35T, Elechouse or a complete module code. The original non-SPI CYD differs from the SPI-exposed CYD. An assembly wiring diagram is not a complete board pinout.", "links": [["HaleHound 2.8 SPI build", "https://valleytech-black-wire-guide.pages.dev/?board=halehound-cyd-spi-28"], ["Elechouse modules", "https://valleytech-black-wire-guide.pages.dev/?tab=makers&q=elechouse"]]}, {"heading": "Read the saved guide with its revision notes", "text": "Build Guide v1.4.1 is retained with its original pages, source hash and credits. The galleries include wiring, radio-carrier connections, PN532 connections and partial GPIO labels. Its 3.5-inch instructions are marked work in progress in places. Conflicting CS assignments and ambiguous GPS TX/RX labels require exact-board clarification. Its regulator terminology and power claims were not added as verified Power Desk ratings.", "links": [["Original HaleHound build guide", "https://halehound.com/cdn/shop/t/4/assets/HaleHound-CYD-Build-Guide-v141.pdf?v=157209395051550384641781748372"]]}, {"heading": "Connector families are not interchangeable", "text": "PN532 V3, V4, Evolution, external-antenna, USB and MINI are separate records. PN7160 MINI I2C uses a different connector from the standard PN7160/PN7161 I2C boards, and PN7161 MINI SPI has its own wiring reference. The full-size and MINI ST25R3916B boards remain separate. Selected manufacturer connector tables include searchable per-pin purposes beside their source images.", "links": [["PN7160 MINI I2C", "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elechouse-pn7160-mini-v1-i2c"], ["ST25R3916B", "https://valleytech-black-wire-guide.pages.dev/?tab=makers&part=elechouse-st25r3916b"]]}, {"heading": "Known source differences and remaining gaps", "text": "The serial RFID V5 product links a legacy V3 manual. PN5321 MINI web and PDF specifications disagree on supply range and protocol support; both the conflict and the saved PDF revision are recorded. Manufacturer current measurements are not Black Wire bench tests. Some products still have only labels, tables or photos. Exact Ebyte E07 and Cinder Ferret carrier revisions need further review.", "links": [["Intake evidence and exclusions", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/catalog/halehound-elechouse-research-2026.09.11.json"]]}, {"heading": "Credits and reuse", "text": "HaleHound, Bkbroiler, Elechouse, LCDwiki / QDtech and the original diagram and hardware contributors retain their artwork rights. Black Wire provides the organization, metadata and review notes. Asset-specific redistribution and print permissions are not established by our editorial license. First Edition / 2026 remains unchanged; the book draft is not part of this update."}]},
 {"slug": "inland-and-manufacturer-coverage", "title": "Inland and manufacturer coverage", "description": "Match Inland SKUs and DFRobot variants, inspect the original diagrams and see what remains missing.", "sections": [{"heading": "Find Inland by model or SKU", "text": "Search Inland, Pro Micro, UNO Plus, ESP32, RC522 or the six-digit Micro Center SKU. The current sweep records 67 Inland boards, modules, shields, sensors and kits from 48 support articles, 49 retail listings and an additional archived kit guide. Eight physical pinout images are saved. The remaining records distinguish connector labels, wiring examples, photographs and missing sheets."}, {"heading": "Similar names can hide different hardware", "text": "The USB-C ESP32 and 2.8-inch display are separate from older ESP32 and generic CYD boards. Current PIR and breadboard power-module photos differ from the old support articles linked by the retailer. Match the pictured PCB before using a reference. The ESP-01 source contains a reset-label conflict; it is not a validated wiring instruction."}, {"heading": "DFRobot models and original documents", "text": "The 50 official MCU-category SKU pages include RP2040, RP2350, C5, C5-U, C6, S3, P4, AVR and other families. Component datasheets remain separate from board manuals and schematics. DFR1139 has conflicting N16R8/N16R2 labels in the manufacturer page. The broader 807-product wiki inventory is a queue for further research."}, {"heading": "Inspect coverage rather than assume completion", "text": "Distributor leads are attributed to the actual hardware manufacturer. TI LaunchPad, Microchip AVR-IoT WG and Silicon Labs references include their source PDF pages. An available document does not prove every pin is covered. No worldwide or entire-brand completeness is claimed.", "links": [["Inland SKU/source checklist", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/catalog/inland-coverage.json"], ["DFRobot coverage", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/catalog/dfrobot-coverage.json"], ["Intake report", "https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.09.10.md"]]}]},
 {slug:'new-hardware-and-source-checks',title:'New hardware and source checks',description:'Find ESP-Mosaico, P4X boards and FPGA references while keeping availability, revisions and unresolved evidence visible.',sections:[
  {heading:'The September source sweep',text:'Collection 2026.09.9 adds ESP-Mosaico CoreBoard V1.0, ESP32-P4X-C5-Function-EV-Board, ESP32-P4X-EYE, ELM11 Feather, Atum A3 Nano and CycloMod, and fills the P4X-Function-EV-Board record. It corrects nine processor categories, two malformed import labels and retired documentation paths. Old links to merged records still resolve.'},
  {heading:'ESP-Mosaico needs a revision check',text:'The guide retains Espressif’s CoreBoard V1.0 schematic, H1/H2 connector schematics and pin-function tables. These connector symbols are supporting references, not physical board pinout photographs. H1 is rotated relative to H2 and shares audio signals. The H2 GPIO19 analog capability differs between the source table and connector schematic; that conflict remains visible for manufacturer clarification.',links:[['Open ESP-Mosaico','https://valleytech-black-wire-guide.pages.dev/?board=espressif-esp-mosaico'],['Espressif hardware guide','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/esp-mosaico/user_guide.html']]},
  {heading:'Upcoming is not guaranteed availability',text:'ELM11 Feather is listed for pre-order by its creator. Its three pinout images apply to different FPGA overlays: 00002, 00003 and 00013. Match the configured overlay as well as the physical board. CycloMod’s campaign is gathering interest; its board image and block diagram are saved, but a physical MicroMod connector pinout and board datasheet still need collection. Atum A3 Nano’s JP1 map is a manufacturer manual reference, not an upcoming-release claim.',links:[['ELM11 Feather source campaign','https://www.crowdsupply.com/brisbanesilicon/elm11-feather'],['CycloMod source repository','https://github.com/gsteiert/cyclomod']]},
  {heading:'Read link availability precisely',text:'The endpoint audit records HTTP responses separately from model and revision review. A responding URL does not prove the correct datasheet was returned. Restricted access, timeouts and deferred checks remain unverified; they are not called broken links. Saved documents remain available offline when a publisher page disappears.',links:[['Endpoint results and limitations','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/LINK-AUDIT.md'],['Intake and audit report','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.09.9.md']]}
 ]},
 {slug:'datasheets-and-io-boards',title:'Datasheets, I/O boards and carrier revisions',description:'Find the original device documentation and understand which connector a reference actually covers.',sections:[
  {heading:'Read the documentation status',text:'Every listing shows board-datasheet, original-website and visual-reference status. Recorded means evidence has been attached; missing means more research or classification is needed. A legacy source URL is not a newly checked manufacturer page. All source links remain available in the expanded document list.'},
  {heading:'Choose the right document',text:'A board datasheet describes a specific physical product. A chip datasheet cannot establish the breakout board pin order, regulator limits or connector polarity. Hardware manuals, carrier specifications, schematics and physical pinouts are linked separately. Saved documents open in the guide; online links require internet access.'},
  {heading:'Match the carrier as well as the module',text:'Jetson and compute-module systems combine a processor module with a carrier board. A header diagram for one carrier does not establish the pinout of a third-party carrier. Thor expansion connectors differ from the Orin 40-pin headers. Match the printed PCB revision and connector designator before following a diagram.'},
  {heading:'Know what a visual establishes',text:'A photograph or labeled board layout helps identify a device and locate connectors. A schematic symbol or signal table may not show the physical mating orientation. Physical connector maps are labeled separately; partial references are not approval of every contact on a device.'},
  {heading:'Inspect the gaps',text:'The audit covers every listing, including undocumented and generic records, without claiming that every device or datasheet in existence has been found.',links:[['Documentation inventory and gaps','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/DOCUMENTATION.md'],['Jetson, NanoPi and I/O additions','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/EXPANSION-2026.09.8.md'],['I/O and expansion directory','https://valleytech-black-wire-guide.pages.dev/wiki/boards/expansion/']]}
 ]},
 {slug:'single-board-computers',title:'ARM, x86 and RISC-V computers',description:'Find SBC references by architecture, manufacturer and exact model, including LattePanda and Milk-V.',sections:[
  {heading:'Start with the board, then the architecture',text:'Choose SBC in the board library to combine Raspberry Pi and other single-board computers. Open More filters and choose Architecture to narrow documented ARM, x86 or RISC-V records. Architecture describes the processor ecosystem; it does not determine connector wiring. Records without a verified architecture remain available in the unfiltered library.'},
  {heading:'LattePanda models stay separate',text:'The collection includes IOTA, Sigma, Alpha, Delta, V1, 3 Delta, Mu and Mu Ultra. Alpha and Delta share a manufacturer diagram with model-specific colors. Mu and Mu Ultra include connector orientation drawings and original signal-definition spreadsheets. An orientation drawing alone does not locate every signal and is not counted as a physical pinout source.'},
  {heading:'Check the connector scope',text:'A 40-pin GPIO image, such as the Milk-V Mars reference, covers that connector only. It does not document every connector on the computer. Compare physical numbering, signal functions, orientation and electrical limits with the exact model documentation before connecting a peripheral.'},
  {heading:'Keep specifications close',text:'Board records now expose Specifications & hardware documentation links. A dedicated specification link is distinguished from general source documentation. Missing specifications remain explicit. Source availability does not establish independent electrical testing or complete pin coverage.',links:[['Browse Raspberry Pi computers','https://valleytech-black-wire-guide.pages.dev/wiki/boards/raspberry-pi-sbc/'],['Browse other SBCs','https://valleytech-black-wire-guide.pages.dev/wiki/boards/other-sbc/']]}
 ]},
 {slug:'getting-started',title:'Start at the workbench',description:'Find the exact board, open a useful pinout and keep its source and revision close.',sections:[
  {heading:'Identify the hardware first',text:'Read the model and revision printed on the PCB, including suffixes. A controller name such as ESP32 or SSD1306 identifies a family of silicon, not a unique physical board. Compare the connectors, USB port and silkscreen with the reference.'},
  {heading:'Find the reference',steps:['Start with the printed model code in the top search bar. Add a manufacturer to narrow similar names.','Choose Entire catalog, Boards & devices, or Displays, sensors & modules. Use Pinout sources only when you need a physical map.','Open a result and read its coverage label. A product photo helps identify a device; it does not establish a pin assignment.','Open the pinout at a useful size. Follow the source link for the exact revision and electrical limits.']},
  {heading:'Keep useful references close',text:'Bookmark boards with Save board. The browser keeps favorites and measurements on that browser profile; the Windows app keeps them locally. Export a workbench backup before moving computers or clearing browser data. A backup stores workbench records, not the complete image library.'},
  {heading:'Choose where to work',text:'The browser edition loads references as needed and requires an internet connection. The desktop edition includes search and previews; download the original references in Updates & offline library before relying on complete offline use. Source links and this public wiki open online. Windows x64 and Linux x64 packages are provided in release 0.14. macOS source remains available, without a new verified installer.'}
 ]},
 {slug:'reading-pinouts',title:'How to read a pinout reference',description:'Distinguish physical connector positions, GPIO names and alternate functions before wiring.',sections:[
  {heading:'Position and signal name are different',text:'A physical position tells you where a contact is on a particular connector. A signal name tells you what it connects to. GPIO numbers, Arduino-style labels and connector positions can all differ. Do not assume a label such as D4 means the fourth physical pin.'},
  {heading:'Orient the board',steps:['Match the model and revision. Check whether the drawing shows the top, bottom, connector mating face or cable side.','Locate pin 1, USB, antenna and other landmarks. A view from the opposite side can reverse the apparent order.','Locate power and ground before signals. Read supply ranges and logic levels from the manufacturer documentation.','Check alternate functions, startup restrictions and pins already used by onboard hardware.','Trace each wire against the reference and verify the disconnected circuit before applying power.']},
  {heading:'Understand the reference type',text:'Physical pinout sources may cover only one connector. Pin-function tables explain signal names and purposes, but do not always locate contacts on the PCB. Package maps refer to the chip itself. Board labels, product photos and block diagrams are supporting references, not substitutes for physical board pinouts.'},
  {heading:'Read Black Wire callouts',text:'Some annotated manufacturer-model sheets use K callouts. K01 connects the illustration to its table; it is not an inferred GPIO number or header position. The sheet states the model and scope. Unmodeled contacts and other family members remain outside that sheet’s coverage.'}
 ]},
 {slug:'gpio-and-interfaces',title:'GPIO, I²C, SPI and UART',description:'A quick introduction to the signal names you will meet in maker pinout sheets.',sections:[
  {heading:'GPIO: a configurable digital connection',text:'A general-purpose input/output pin can read or drive a digital logic state when configured by software. Many pins can also connect to a peripheral function. Power and ground pins are not interchangeable with GPIO. Check the exact board specifications for logic levels, current limits, startup behavior and alternate functions. Raspberry Pi computer GPIO uses 3.3 V logic; a 5 V power contact on its header does not make its GPIO 5 V tolerant.',links:[['Raspberry Pi GPIO documentation','https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#gpio']]},
  {heading:'I²C: addressed devices on a bus',text:'SDA carries data and SCL carries the clock. Devices share the bus and are selected by address. Pull-up resistors are part of the interface; their voltage and the combined resistance of multiple breakout boards matter. Check available addresses, bus voltage and the board’s pin assignment. The connector order is not guaranteed by the fact that it carries I²C.',links:[['Arduino I²C guide','https://docs.arduino.cc/learn/communication/wire/']]},
  {heading:'SPI: clocked data and device selection',text:'Common labels include SCK or SCLK for clock, MOSI or COPI for controller output, MISO or CIPO for controller input, and CS for device selection. Displays may add DC, RESET and backlight controls. Some devices use only one data direction. Match the documented clock mode, voltage, selection and pin mapping; a shared controller chip does not guarantee a shared module connector.',links:[['Arduino SPI guide','https://docs.arduino.cc/learn/communication/spi/']]},
  {heading:'UART: asynchronous transmit and receive',text:'TX is the transmitting signal and RX is the receiving signal. For a typical logic-level UART link, one device’s TX connects to the other’s RX, with compatible voltage and a shared reference ground. Both ends must agree on baud rate and framing. UART pins are not automatically compatible with RS-232 or RS-485 electrical signaling; those interfaces need appropriate transceivers.',links:[['Arduino UART guide','https://docs.arduino.cc/learn/communication/uart/']]},
  {heading:'Make a project connection table',text:'For each wire, record the source connector and position, signal name, destination connector and position, logic or supply voltage, and documentation used. Record the firmware pin assignment alongside the physical connection. The interface name alone is not enough to select a safe pin.'}
 ]},
 {slug:'displays-and-sensors',title:'Identify displays and sensors',description:'Use controller, interface, board revision and physical connectors to distinguish similar modules.',sections:[
  {heading:'Start with what you can identify',text:'Search by the printed model, manufacturer, controller and interface. Displays & modules also filters display technology, size and resolution. OLED, LCD and e-paper describe technologies; they do not specify wiring. The same diagonal size can appear with different controllers, connectors and required support hardware.'},
  {heading:'Compare more than the front face',steps:['Compare the back of the PCB, header labels, connector count and revision.','Check whether you have a bare panel, a breakout, a controller board or a complete display device.','Read the pinout for that module and interface variant.','Keep touch, backlight and power connections separate from the main display data bus in your notes.']},
  {heading:'Generic names need identification',text:'Generic and clone listings are included because makers encounter them. A family record or controller code does not guarantee a particular pin order. If identity or documentation is missing, follow the source leads and compare the actual hardware. Do not copy another vendor’s connection order simply because the modules look similar.'},
  {heading:'Search by the connection you need',text:'The unified search includes documented pin labels and purpose text where available. Try BME280, SSD1306, SDA, a model suffix or a brand. Pinout sources only narrows to records with a physical source map; it does not mean every contact or electrical limit has been independently approved.'}
 ]},
 {slug:'power-desk',title:'Use the Power Desk carefully',description:'Read supply requirements, compare adapter labels and estimate battery runtime without confusing a calculation with a hardware test.',sections:[
  {heading:'Start with exact hardware',steps:['Match the board revision and the input connector. USB, VIN, VSYS, battery contacts and GPIO can have different limits.','Open the voltage-chart row to read its notes and manufacturer sources. A nominal voltage alone is not an allowed voltage range.','Distinguish recommended adapter capacity from observed current. Published operating examples retain their workload and source; they are not measurements made by Black Wire.']},
  {heading:'Compare an adapter',text:'Read the OUTPUT label, select A or mA, and enter the exact input operating range and complete load requirement. 1 A equals 1,000 mA. Check DC regulation, polarity, connector, negotiated USB-PD mode and simultaneous power connections. Known profile bounds are locked. Changing a rating clears confirmations. Entered ratings align means only that the submitted comparison passes; it does not certify the hardware.',links:[['Arduino UNO Rev3 power inputs','https://store.arduino.cc/products/arduino-uno-rev3'],['PJRC external power and USB isolation','https://www.pjrc.com/teensy/external_power.html']]},
  {heading:'Estimate battery runtime',text:'Supply chemistry-specific cell ratings, series and parallel counts, load power, conversion efficiency and usable nominal energy. Runtime is nominal Wh multiplied by efficiency and usable-energy fraction, divided by load watts. An optional minimum cell voltage estimates the higher input current at low pack voltage. This constant-load estimate excludes unmodeled peaks and cell imbalance. It does not establish charging, protection, thermal or discharge suitability.',links:[['Adafruit battery protection guidance','https://learn.adafruit.com/li-ion-and-lipoly-batteries/protection-circuitry']]},
  {heading:'Budget a multi-board project',text:'Enter each final load once at its rail voltage. The tool adds watts, accounts for each conversion path and applies your planning margin. Use the lowest upstream voltage for a conservative constant-power current estimate. Include quiescent loads and peaks. Do not count a regulator output and its downstream loads twice. Check each rail, regulator, wire and connector separately.'},
  {heading:'Keep uncertainty visible',text:'Blank ratings remain unknown. Invalid inputs and arithmetic overflow prevent a result. Thirteen profiles and 22 published observations were reviewed against manufacturer documentation in September 2026; this covers a small part of the catalog. None of these records is an independent Black Wire electrical certification.'}
 ]},
 {slug:'power-module-identification',title:'Find a power-module reference',description:'Distinguish buck, boost, buck-boost, charger and protection records before selecting a pinout.',sections:[
  {heading:'Separate the jobs',text:'The catalog groups voltage conversion, battery charging, protection, UPS and fuel-gauge references under Power & charging. These serve different functions. A familiar charger chip does not tell you whether the complete board includes protection, regulated output or a power path for running a load.'},
  {heading:'Search the actual variant',text:'Try buck, step-down, boost, step-up, buck-boost, TP4056 or TP4057. Match connector and terminal labels against the exact source drawing. A chip-package diagram identifies IC pins; it is not a physical terminal map for every inexpensive module using that chip.'},
  {heading:'Record the evidence you need',items:['Exact PCB model or clear identification of the generic variant.','Separate input, output and battery terminal labels, with polarity.','Documented input range, configured output and load limits.','Battery chemistry and charging requirements when applicable.','Documented protection and power-path behavior for that board.']},
  {heading:'Use the power desk',text:'The app has sourced profiles, adapter comparisons, runtime estimates and power budgets. Published observations, manufacturer requirements and your own measurements remain distinct. A typical observed current is not a maximum rating. Estimates depend on your inputs and do not establish compatibility for an unidentified module.'}
 ]},
 {slug:'search-and-shortcuts',title:'Search, themes and saved boards',description:'Use keyboard search, scope filters, dark or light mode, original downloads and workbench backups.',sections:[
  {heading:'Search from anywhere',text:'Press Ctrl K on Windows or Linux, Command K on macOS, or / when you are not typing in a field. Use arrow keys to choose a result and Enter to open it. Escape closes results. Exact model matches rank first; dashes, spaces and underscores can be used interchangeably.'},
  {heading:'Search the whole catalog',text:'The top search combines boards, devices and maker parts, including documentation gaps. Search in selects the scope. Pinout sources only filters for physical maps. The first 30 matches are shown; add a brand or model suffix to narrow a long list. Page filters below apply to that page’s library view.'},
  {heading:'Choose your reading environment',text:'Dark mode is the default, with warm charcoal and gold highlights. Choose Light mode in the top bar for a warm paper background. The preference is kept locally when storage is available. Pinout images and PDFs keep their original colors in both modes.'},
  {heading:'Read and save the source',text:'Open a reference to zoom or fit its image. Board references also support rotation and PDF page navigation. Save original downloads the stored source file. Thumbnails and preview renders are for browsing; source notes and hashes remain with the reference.'},
  {heading:'Back up your workbench',text:'Use the guide’s export and import backup controls to move saved boards and personal measurements. An embedded browser can have different storage permissions from a full-screen tab. If saving is unavailable, open the guide full screen and export your workbench.'}
 ]},
 {slug:'coverage-and-sources',title:'Coverage, sources and review status',description:'What each coverage label means and where the remaining documentation gaps are recorded.',sections:[
  {heading:'Read the label before the diagram',items:['Pinout source: a physical map is present. Read its scope and revision; this is not an all-pin approval.','Pin functions · map needed: signal-purpose information exists, but a physical map is still needed.','Pinout needed: supporting references exist without a qualifying physical pinout.','Documentation needed: no suitable local reference has yet been collected.']},
  {heading:'Evidence travels with the reference',text:'Records carry model and revision notes, source URLs, review status and hashes where recorded. Some maker records describe manufacturer families or unidentified generic variants. These distinctions stay visible. Original art is not silently relabeled to represent a different product.'},
  {heading:'An expanding collection',text:'Directory counts describe this catalog snapshot, including family records and shared references. They are not a worldwide inventory or a count of fully verified devices. The coverage audit records remaining work.',links:[['Current pinout coverage audit','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/PINOUT_COVERAGE.md']]},
  {heading:'Artwork and reuse',text:'Manufacturer images keep their source and rights notes. The app’s code license and the guide’s original-text license do not relicense third-party artwork. A public download or removed logo does not establish permission to reuse an image. Consult its recorded rights and original license before redistribution.'},
  {heading:'Edition and version',text:'First Edition / 2026 is the editorial edition. App releases and dated collection snapshots are versioned separately. Interface improvements do not create a new book edition.'}
 ]},
 {slug:'contributing',title:'Help improve the maker reference',description:'Report errors, contribute sources and request hardware with enough evidence to review.',sections:[
  {heading:'Report a reference problem',text:'Use the pinout collection for incorrect labels, wrong models, missing sources or missing boards. Include the exact device and revision, guide record link, what appears wrong and manufacturer evidence. Identify the connector, pin or callout involved. Exclude private measurements and personal information.',links:[['Report a reference issue','https://git.churchofmalware.org/Valleytech/black-wire-pinouts/issues']]},
  {heading:'Contribute a useful source',items:['Prefer manufacturer documentation, original schematics, maintained board repositories or clearly identified original hardware evidence.','State the model, revision, view orientation and connector scope.','Include the source URL, author, license and collection date where known.','Mark uncertainty and missing pins. Keep original image bytes and attribution.','For a custom diagram, provide editable source and a per-pin evidence trail.']},
  {heading:'Report an application problem',text:'For broken search, display issues or desktop bugs, state the app version, platform, exact steps and expected result. Include the theme and window size for layout problems. A minimal reproducible report helps test the correction.',links:[['Report an app issue','https://git.churchofmalware.org/Valleytech/BWM-Technical-Reference-Guide/issues']]},
  {heading:'Suggest a practical improvement',text:'Describe the workbench task and where the guide slows you down. Failed search terms, hard-to-read diagrams and missing revision distinctions are especially useful. Hardware requests join the research queue; a request does not mean its pinout is already verified.'}
 ]}
];
export const makerIntros={
 'FPGA':'FPGA development boards, with original connector maps and specifications. Check model, I/O bank and documented voltage before wiring.',
 'Displays':'OLED, LCD, e-paper and other display records. Compare controller, interface, diagonal size, resolution and exact module revision.',
 'Sensors':'Sensor breakouts and documented families. Compare the exact device code, power, interface and breakout revision.',
 'Power & charging':'Voltage converters, chargers, protection, UPS and power monitoring. Match TP4056 and TP4057 variants to their actual PCB and terminal labels.',
 'Input controls':'Buttons, switches, encoders and input modules. Compare contact arrangement and interface.',
 'Audio':'Amplifiers, microphones and audio interfaces. A controller family alone does not establish module wiring.',
 'Communication':'Radio and communication modules. Check revision, host interface and connector orientation.',
 'Interface & expansion':'Expanders and interface breakouts. Match the board and documented connector assignment.',
 'Outputs & drivers':'Driver and output modules. Keep logic, supply and load connections distinct.',
 'Other modules':'Additional maker modules and identification records. Coverage labels show entries needing physical documentation.'
};
