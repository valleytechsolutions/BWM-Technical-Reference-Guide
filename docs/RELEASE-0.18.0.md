# Black Wire 0.18.0

First Edition / 2026 · Collection 2026.12.16

## Wiring planner, phase 2

[Find a wiring plan](https://valleytech-black-wire-guide.pages.dev/?tab=planner) by model, part number or interface. Choose the exact host, then turn on **Compatible modules only**. When the planner cannot establish a supported connection, it clears the diagram and explains why.

There are 81 boards and devices, 84 modules and 6,066 supported single-module plans. The 3,757 I²C, 2,281 SPI and 28 UART plans include sensor breakouts, clocks, converters, GPIO expanders, e-paper, TFT and OLED displays, radios and GNSS.

| Example | What to look for |
| --- | --- |
| [Waveshare ESP32-C5-Pico and ADS1115](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=waveshare-c5-pico&module=adafruit-ads1115) | Match the GPIO numbers to the board labels. Check the I²C address before connecting. |
| [ESP32-S3 and Waveshare e-paper](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32-s3&module=ws-d0854e2e3aac) | BUSY carries status back to the host. Use the connector and panel revision shown. |
| [Pico 2 W and DFRobot TEL0157](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=tel0157) | Select UART on the receiver and follow the TX and RX arrows. |
| [CardputerZero and Waveshare OLED](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=cardputer-zero&module=oled-091) | Verify the exact OLED and the EXT numbering before connecting any wire. |

## Before applying power

Turn power off and verify the connector orientation, ground, peak current, address, pull-ups and driver settings. Use one plan at a time. A wiring plan documents pin connections. Software support, spare current and access to shared pins depend on the actual setup. The diagrams were checked against manufacturer documents and tested in software. They have not been bench tested.

Signals use 3.3 V. The only 5 V supply plans are the Cardputer-Adv and CardputerZero with Waveshare OLED SKU 14657. Use EXT.6 for VCC only. Verify the onboard regulator and 3.3 V pull-ups on the [module schematic](https://files.waveshare.com/upload/2/2a/0.91inch_OLED_Module_Schematic.pdf). Never connect 5 V to a signal.

## Update the desktop app

In **Updates & offline library**, choose **Check for updates**, then **Download update** and **Restart & update**. This software update includes the new planner. The pinout collection stays at 2026.12.16.

[Installation and offline use](DOWNLOADS.md) · [Wiring and protocol guides](https://valleytech-black-wire-guide.pages.dev/wiki/wiring/)
