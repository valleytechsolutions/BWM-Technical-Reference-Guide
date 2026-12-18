# Wiring & protocols

[Open the wiring planner](https://valleytech-black-wire-guide.pages.dev/?tab=planner), choose your exact host and select one compatible module. Hosts include selected ESP32 and ESP8266 boards, Raspberry Pi computers and Picos, Seeed XIAO, Teensy, M5Stack and Flipper Zero. Available plans vary by board, interface and power requirements.

Disconnect power and batteries before wiring. Zoom in to match the pin labels and check off each wire to highlight its path. Arrows show signal direction. Connect UART TX to RX and RX to TX. For e-paper, BUSY goes from the display to a host input.

Use a common ground and check the available current against peak demand. Plans use a 3.3 V supply except for the Cardputer pairing below. For I²C sensors and displays, check the combined pull-ups to 3.3 V and confirm the 7-bit address is free. On the Arduino Nano 33 IoT, the planner blocks factory addresses 0x60, 0x6A and 0x6B to avoid onboard conflicts.

Cardputer-Adv and CardputerZero support only the Waveshare 0.91″ OLED (SKU 14657) in this planner. Check that 0x3C is free. Connect EXT.6 (5VOUT) to OLED VCC only. Leave EXT.2 (5VIN) open. This OLED has onboard 3.3 V pull-ups. Never apply 5 V to the data or clock line.

Check the model, connector orientation, driver settings and linked manufacturer sources before applying power. These plans have been checked against documentation and have not been bench tested.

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
