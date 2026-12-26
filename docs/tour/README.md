# Black Wire in pictures

[Back to the project](../../README.md) · [Open the web guide](https://valleytech-black-wire-guide.pages.dev/) · [Download the app](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest)

![Black Wire Technical Reference Guide, First Edition 2026](black-wire.png)

These stills show the browser edition of Black Wire 0.20.0 with [collection 2026.12.16](../../data/library-source.json). Select a screenshot to enlarge it. The links open the corresponding examples.

## 1. Read a connector

[Open CardputerZero](https://valleytech-black-wire-guide.pages.dev/?board=m5stack-gpio-device-cardputerzero) and select the EXT socket and JP3 sheet. Use the viewing instructions on the sheet to locate pin 1. Check the coverage label and board revision before wiring.

![CardputerZero reference and EXT connector](search.png)

## 2. Trace one signal

[Load the Pico 2 W project](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=pico-2-w&module=bme280&add=oled-091,adafruit-ds3231). In **Shared connections**, choose GP4 and then GP5 to see which contacts carry data and clock. Check the documentation and power limits of each module. The project has not been bench tested.

![Three modules sharing the Pico 2 W I²C bus](planner.png)

## 3. Try an LED circuit

[Open Breadboard maker](https://valleytech-black-wire-guide.pages.dev/?tab=breadboard). Select **Load inserted LED** and **Run DC test**. Choose **Probe**, then select D14. The reading comes from the DC simulation.

![Simulated supply, resistor and LED on a half-size breadboard](circuit.png)

## 4. Explore other tools

| [Devices and IoT](https://valleytech-black-wire-guide.pages.dev/?tab=devices) | [Power Desk guide](../wiki/power-desk.md) |
| --- | --- |
| ![Device records and coverage labels](devices.png) | ![Supply ratings and published test results](power.png) |
| [ESP-Mosaico V1.2 headers](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-2&h2=mosaico-camera-v1-4&h1=mosaico-interaction&header=h1) | [Ethernet contact numbers](https://valleytech-black-wire-guide.pages.dev/?tab=wiring&guide=ethernet-t568) |
| ![Interaction module on H1 and camera on H2](mosaico.png) | ![T568A and T568B conductor colors](ethernet.png) |

## Credits

Original banner illustration, interface and guide material by Kal / Valleytech Solutions. The decorative board in the banner is an illustration. Use the reference sheets for wiring. The animated demonstrations use screen captures with a pointer highlight and shortened pauses.

Hardware shown includes M5Stack, Flipper Devices and LILYGO products. Reference images belong to their respective creators. See [asset credits](https://github.com/valleytechsolutions/black-wire-pinouts/blob/main/catalog/attributions.csv), [brand assets](../brand/README.md), [attribution](../../ATTRIBUTION.md) and [license scope](../../LICENSING.md).
