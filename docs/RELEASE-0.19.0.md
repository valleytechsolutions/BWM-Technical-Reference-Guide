# Black Wire 0.19.0 · One board, multiple modules

Start with the [Pico 2 W field station](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=bme280&add=oled-091,adafruit-ds3231,tel0157). The sensor, clock and OLED share two I²C lines. The GNSS receiver uses a separate UART. Select a line to see every connection on it, then tick the wires off as you go.

- Search 226 boards and devices and 115 modules. The planner adds 145 host profiles and 31 modules. There are 24,062 supported single-module plans across I²C, SPI and UART.
- Select **Add module** to combine up to six different modules. Choose a letter to edit a slot or remove it. **Compatible modules only** checks the rest of the project. Use **Save SVG** for the complete drawing.
- Try the [six-module ESP32 project](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp32&module=cc1101-sma&add=ips-154,bme280,oled-091,adafruit-ds3231,tel0157). The radio and SPI display share clock and data out. Each gets separate control pins. Confirm the pins in your firmware, including the second display's chip select.
- Unsupported combinations clear the diagram and explain the conflict. The planner supports one UART module. A second SPI device requires a reviewed set of control pins and a display without MISO. Some hosts support only one module.

## Before applying power

Disconnect power. Verify the exact revision, connector orientation, firmware configuration and onboard peripherals against the linked documentation. All signals use 3.3 V. The only 5 V supply plans use Cardputer-Adv or CardputerZero with the regulated Waveshare OLED SKU 14657. Never apply 5 V to a signal.

Enter the available rail current after other loads and the peak draw for each module. Allow headroom for startup and radio bursts. Confirm the pull-ups and address settings on the actual hardware. The planner checks known conflicts. Unknown loads, board modifications and unlisted pull-ups still need review. The diagrams use manufacturer documentation and software tests. They have not been bench tested.

## Windows update protection

The Windows updater checks free space before downloading and again before restart. Setup checks its working drives and installation location before removing the previous version. If a previous install was interrupted, free several GiB and run the verified Windows Setup again.

In **Updates & offline library**, select **Check for updates**, **Download update** and **Restart & update**. This software update keeps the 2026.12.16 pinout collection and First Edition / 2026.

[Installation and offline use](DOWNLOADS.md) · [Wiring and protocol guides](https://valleytech-black-wire-guide.pages.dev/wiki/wiring/)
