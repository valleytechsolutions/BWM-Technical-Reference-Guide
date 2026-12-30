# Black Wire 0.20.1

[Download the release and checksums](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/tag/v0.20.1)

## Board headers and test pads

Black Wire 0.20.1 includes the [First Edition / 2026 collection 2026.12.20](https://github.com/valleytechsolutions/black-wire-pinouts/releases/tag/v2026.12.20). Search 4,141 board and maker listings and open 5,651 saved references.

Try the [Raspberry Pi Zero 2 W underside](https://valleytech-black-wire-guide.pages.dev/?board=raspberry-pi-raspberry-pi-sbc-zero-2-w), [Banana Pi AIM7 module edge](https://valleytech-black-wire-guide.pages.dev/?board=banana-pi-other-sbc-bpi-aim7) or [Radxa C200 header](https://valleytech-black-wire-guide.pages.dev/?board=radxa-other-sbc-c200). Match the PCB revision and orientation. These drawings were checked against documentation. Physical testing of the boards remains open.

## Install or update

- **Already using 0.14 or later** — Open **Updates & offline library**, choose **Check for updates**, then **Download update** and **Restart & update**. Save your work first. Use **Download offline library** to cache original files.
- **Windows x64** — Download `Black-Wire-0.20.1-windows-x64-setup.exe`. This installer is unsigned. Windows may show a publisher warning. Verify the checksum using SHA256SUMS.txt before running it.
- **Linux amd64** — Install `Black-Wire-0.20.1-linux-amd64.deb` with your graphical package manager or APT. The package manager may ask for administrator approval.
- **Other systems** — Use the [web app](https://valleytech-black-wire-guide.pages.dev/). This release includes no macOS binary, AppImage or ARM installer.

Setup includes search and previews. Original pinout files download as needed. No separate library ZIPs are required. The blockmap and YAML files support in-app updates.

## Validation

[Installer and updater tests](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/actions/runs/52685682090) passed on Windows Server 2022 and 2025 and Ubuntu 22.04 and 24.04. They exercised a fresh install, launcher, update download, installation, relaunch, and retention of saved work and cached files. The upgrade test used a test-only package versioned 0.13.99 built from the same candidate source. See native-validation.json and SHA256SUMS.txt under Assets.

— Your pal Kal · [@valleytechsolutions](https://www.youtube.com/@valleytechsolutions)
