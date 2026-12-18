# Black Wire 0.20.0 · ESP-Mosaico expansion planner

Match the CoreBoard silkscreen first. Choose H2 or H1 in the Wiring Planner, then select the card fitted to that socket. Set the second slot separately. Select a contact in the table to highlight it on the diagram. Save SVG exports both headers, including their physical orientation, module assignments and revision.

- [CoreBoard V1.0 with Camera V1.2](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-0&h2=mosaico-camera-v1-2) uses the OV3640 camera and shared onboard I²C0.
- [CoreBoard V1.2 with Camera V1.4 and Interaction V1.0](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-2&h2=mosaico-camera-v1-4&h1=mosaico-interaction&header=h1) uses the SC101IOT camera and external I²C1.
- [Two Interaction modules](https://valleytech-black-wire-guide.pages.dev/?tab=planner&host=esp-mosaico-v1-2&h2=mosaico-interaction&h1=mosaico-interaction) show how the same module functions map to different GPIOs.

## Orientation and power

Switch off before fitting a card. Both [camera revisions](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/esp-mosaico/user_guide_camera.html) require the front left host slot H2. The [Interaction module](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/esp-mosaico/user_guide_interact.html) fits either side. H1 rotates 180° relative to H2. In the rear drawing, H1 is on the left and H2 on the right.

Use 3.3 V logic. Keep 5V_IN separate from 5V_OUT. Check rail capacity and firmware support before using two cards. The camera uses GPIO14 for D4 and shares GPIO33 and GPIO34 with USB Serial/JTAG.

## Evidence and limits

Both header maps and the three plug-in card profiles were checked against Espressif documentation, schematics and driver mappings. The planner flags disputed alternate functions on GPIO19 and GPIO39. Physical operation has not been bench tested.

Six single-slot references cover documented driver signals for joystick, relay logic, thermal imaging, LED matrix and two time-of-flight variants. Their module power and remaining contacts are unverified. These views cannot be combined with another card.

This software release keeps the 2026.12.16 pinout collection and First Edition / 2026. In **Updates & offline library**, select **Check for updates**, **Download update** and **Restart & update**.

[Installation and offline use](DOWNLOADS.md) · [Wiring wiki](https://valleytech-black-wire-guide.pages.dev/wiki/wiring/)
