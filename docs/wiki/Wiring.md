# Wiring & protocols

[Open the wiring planner](https://valleytech-black-wire-guide.pages.dev/?tab=planner) and choose your exact board and first module. Select “Add module” to combine up to 6 distinct modules where supported. Select a letter to change that module or use the × beside it to remove it. Turn on “Compatible modules only” to filter choices for that slot.

Supported hosts include selected ESP32 and ESP8266 boards, Raspberry Pi computers and Picos, Seeed XIAO, Teensy, M5Stack, LILYGO, Heltec and Flipper Zero. Check the hardware revision before choosing a plan.

For ESP-Mosaico, read the CoreBoard and camera revisions separately. Compare [ESP-Mosaico V1.0 with OV3640](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-0&h2=mosaico-camera-v1-2&header=h2) and [ESP-Mosaico V1.2 with SC101IOT and Interaction](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-2&h2=mosaico-camera-v1-4&h1=mosaico-interaction&header=h1). Choose H2 (front left) or H1 (front right) before selecting a card. Both camera versions require host H2. Interaction fits either slot. Turn off power first.

The rear drawing shows H1 on the left with pin 1 at lower right and H2 on the right with pin 1 at upper left. Keep BaseBoard-A upright. The square marks pin 1. Select a numbered contact to trace its GPIO. V1.0 shares I²C0 with onboard hardware. V1.2 uses external I²C1.

Driver signal references for the joystick, relay controls, thermal imager, LED matrix and two ranging sensors cover one socket only. Unknown module connections stay unassigned. Verify the PCB and supply separately before wiring.

[Pico 2 W field station](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=bme280&add=oled-091,adafruit-ds3231,tel0157) shares I²C across a BME280 sensor, OLED and DS3231 clock. A TEL0157 GNSS receiver uses UART. Select a shared connection to highlight every branch.

[ESP32 radio and display](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=nrf24&add=ips-154,adafruit-ads1115) pairs an nRF24L01+ radio and a write-only IPS display on SPI, with an ADS1115 on I²C. Use the display control pins shown in this project when configuring the driver. They differ from the single-display plan.

Disconnect power and batteries before wiring. Follow the printed labels and connector orientation. Zoom in and check off each wire. Arrows show signal direction. Cross UART TX and RX. For e-paper, BUSY goes from the display to a host input.

For a multi-module project, open “Check the power budget”. Enter the current available on the 3.3 V rail after the board’s own load and the peak draw of each module in mA. Missing values leave the estimate unverified. The diagram is hidden if the combined peaks reach or exceed the budget. Allow for startup peaks and regulator heating. Changing hardware resets these entries.

Use a common ground and keep regulator outputs separate. Confirm I²C addresses are free and check the combined pull-ups to 3.3 V. The planner checks factory addresses and known onboard conflicts. It reserves both 0x3C and 0x3D for OLED models with either setting.

Projects support one UART pair. Only boards with a second set of control pins can use two SPI devices. One must be a write-only display. Only one device may return data on MISO. Some boards have single-module plans only.

Cardputer-Adv and CardputerZero support only the Waveshare 0.91″ OLED (SKU 14657) in this planner. Check that 0x3C is free. Connect EXT.6 (5VOUT) to OLED VCC only. Leave EXT.2 (5VIN) open. This OLED has onboard 3.3 V pull-ups. Never apply 5 V to the data or clock line.

Check the linked manufacturer sources before applying power. The plans are based on documentation. The combinations have not been bench tested. Web project links share the hardware selection only.

Radio and display plans · [ESP32 + CC1101](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=cc1101-sma) · [ESP32 + nRF24L01+](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=nrf24) · [ESP32 + I²C OLED](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=oled-091) · [ESP32 + SPI IPS display](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=ips-154)

More wiring plans · [Raspberry Pi 4 B + ADS1115](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pi-4-model-b&module=adafruit-ads1115) · [Pico 2 W + TEL0157 GNSS](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=tel0157) · [ESP32-S3 + 1.54″ e-Paper (B)](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32-s3&module=ws-d0854e2e3aac) · [CardputerZero + Waveshare OLED](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=cardputer-zero&module=oled-091)

## Protocol guides

Original connection diagrams, signal tables, practical checks and manufacturer sources. These guides are distinct from physical board pinouts and are not bench certifications.

- [RJ45 / 8P8C Ethernet: T568A and T568B](wiring-ethernet-t568.md) — Match numbered contacts and twisted pairs when terminating Ethernet cable.
- [Phone jacks: RJ11, RJ14 and USOC terminals](wiring-telephone-jacks.md) — Recognize telephone connector families and a documented screw-terminal conversion.
- [UART: TX, RX and a shared reference](wiring-uart-logic.md) — Connect a logic-level serial adapter to a compatible board console.
- [RS-232: put a transceiver between UART and cable](wiring-rs232-interface.md) — Understand why an RS-232 port cannot connect straight to a logic-level UART.
- [RS-485: a half-duplex multidrop bus](wiring-rs485-bus.md) — Connect differential transceivers on a bus with controlled transmit direction.
- [CAN bus: controller, transceiver and termination](wiring-can-bus.md) — Separate the MCU's CAN signals from the two-wire physical bus.
- [I2C: two shared lines with pull-ups](wiring-i2c-bus.md) — Wire SDA and SCL for compatible sensors on a short local bus.
- [SPI: clock, data direction and chip select](wiring-spi-bus.md) — Connect a host to a four-wire SPI peripheral without crossing the data roles.
- [SWD: connect a Cortex debug probe](wiring-swd-debug.md) — Map the essential debug signals without confusing voltage sense with a power output.
- [JTAG: TCK, TMS, TDI and TDO](wiring-jtag-debug.md) — Understand the four core JTAG signals and their direction at a target.
- [RFID / NFC: reader, writer or emulator?](wiring-rfid-nfc-roles.md) — Choose the radio, supported tag protocol and host interface before choosing wires.
- [ELECHOUSE ST25R3916B: SPI wiring](wiring-st25r3916b-spi.md) — Signal connections for the seven-pin module in the V0.3 Draft datasheet.
- [ELECHOUSE ST25R3916B: I2C wiring](wiring-st25r3916b-i2c.md) — The same module changes pin functions after hardware mode selection.
- [ELECHOUSE PN7160 MINI V1: I2C wiring](wiring-pn7160-mini-i2c.md) — Wire the six-pin MINI module without borrowing the standard module's eight-pin map.
- [ELECHOUSE PN532 V3: choose the host mode](wiring-pn532-v3-modes.md) — Select UART, I2C or SPI before following that interface's wiring diagram.

[Open the wiring desk](https://valleytech-black-wire-guide.pages.dev/?tab=wiring)
