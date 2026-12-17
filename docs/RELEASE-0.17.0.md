# Black Wire 0.17.0

First Edition / 2026 · Collection 2026.12.16

## Wire a board to a module

The [wiring planner](https://valleytech-black-wire-guide.pages.dev/?tab=planner) pairs a supported host board with one 3.3 V module. It shows which printed board label and GPIO correspond to each signal on the module.

1. Disconnect power. Select the exact board and module, including the model suffix. If either differs from your hardware, stop and compare the linked manufacturer references.
2. Zoom in on the diagram. Check the connector orientation and locate the ground and supply contacts on both devices.
3. Follow each signal from the host label to the module pin. Use the checklist to track each connection.
4. Check the power source, polarity, available current and signal voltage before powering up. Match the pin assignments in your software to the wiring.

## ESP32 examples

| Module | What to check |
| --- | --- |
| [I²C OLED](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=oled-091) | Follow SDA for data and SCL for the clock. Check the position of VCC and GND on your display. |
| [SPI IPS display](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=ips-154) | Check the interface and the display’s control signals before wiring. |
| [Ebyte E07-M1101D-SMA with CC1101](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=cc1101-sma) | In this plan the host reads GDO0 from header pin 3. [Ebyte pin table](https://www.ebyte.com/product/57.html) |
| [Ebyte E01-ML01D with nRF24L01+](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=nrf24) | The host drives CE on header pin 3. CSN is a separate control on pin 4. [Ebyte pin table](https://www.ebyte.com/product/46.html) |

The two radio headers look similar, but pin 3 changes direction. Match the part number and the pin 1 mark each time. The plans use manufacturer documentation and have not been bench tested. Combining plans can reuse pins or overload a supply.

## Update the desktop app

In **Updates & offline library**, choose **Check for updates**, then **Download update** and **Restart & update**.

[Installation and offline use](DOWNLOADS.md) · [Wiring and protocol guides](https://valleytech-black-wire-guide.pages.dev/wiki/wiring/)
