# Install and update Black Wire

Download the desktop application from the [latest GitHub release](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/latest). Choose the Windows setup EXE or Linux amd64 DEB under **Assets**.

## Parrot OS on Intel or AMD 64-bit

Run this command in a terminal opened from your graphical desktop, as your normal user. The installer checks the architecture, downloads the latest stable DEB and verifies its SHA-256 against the same release. APT may prompt for your password.

```sh
bash -c 'setup=$(curl -fsSL https://raw.githubusercontent.com/valleytechsolutions/BWM-Technical-Reference-Guide/main/scripts/install-parrot.sh) && bash -c "$setup"'
```

Double-click **Black Wire Technical Reference Guide** on your desktop. The same app is available by name in the Applications menu. If your desktop asks, choose **Allow Launching** or **Trust and Launch** for the shortcut. You can rerun the command to install a newer release or restore the shortcut.

To check your laptop's architecture, run `dpkg --print-architecture`. The desktop package supports `amd64`. For `arm64` or `i386`, use the [browser guide](https://valleytech-black-wire-guide.pages.dev/). [Read the installer](../scripts/install-parrot.sh)

## Windows x64

Run [Black-Wire-0.20.0-windows-x64-setup.exe](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases/download/v0.20.0/Black-Wire-0.20.0-windows-x64-setup.exe). Setup creates **Black Wire Technical Reference Guide** on the desktop and in the Start menu. To restore a missing desktop shortcut, rerun Setup. Windows 10/11 x64 is the intended platform. Release notes list the native test environments.

**Before updating on Windows**, free at least 2 GiB on each drive used for the app, local data and temporary files. The updater checks before downloading and again before restart. Setup requires at least 1.5 GiB free and can need more for migration. If a previous update was interrupted and Windows cannot start the app, free several GiB, verify the Setup download against SHA256SUMS.txt and run Setup again for the same installation. Keep your workbench and library files.

An installation for all users can request administrator approval during setup and future updates. Use your normal Windows account and your organization's installation policy.

**Do not download old library ZIP parts for this installer.** Version 0.14 replaces their extraction step. Search, previews and wiring guides are included. Original diagrams and PDFs download inside the app.

Users of 0.13 or earlier must install this version once to gain the updater. Setup preserves an older installed reference library before replacing the app. This first migration needs enough additional free space to copy the existing installed library. If preservation fails, setup stops before removing the old installation. Saved workbench data is separate.

## Linux x64

**Ubuntu/Debian desktop: prefer the DEB.** Open it with your package manager, or run:

```sh
sudo apt install ./Black-Wire-0.20.0-linux-amd64.deb
```

The package installs dependencies and an application-menu entry. In-app updates use the system package manager and may request administrator authentication through PolicyKit. A desktop PolicyKit authentication agent is required unless the account has passwordless sudo. Do not run the app as root.

AppImage remains withheld after an earlier automatic-restart validation failure; this release validates the DEB only. Other Linux distributions and package types need separate native testing. Do not disable the Chromium sandbox or change system security settings.

## Prepare for offline use

Open **Updates & offline library → Download offline library**. The current complete reference library occupies approximately 4.5 GB including browsing assets. Leave additional space for the app, downloads, update workspace, retained older caches and any legacy-library migration.

Browse while it downloads. Pause or close the app at any time; completed files remain available and are reused on retry. **Wait for “Ready for offline use” before relying on the complete collection without internet.** Individual originals also download when opened online. Manufacturer website links still require internet.

## Updates inside Black Wire

1. Open **Updates & offline library → Check for updates**.
2. Choose **Download update**.
3. Choose **Restart & update** when ready.

The app also checks after launch and periodically while open. It never installs merely because you close it. Bookmarks, measurements and verified originals live outside the app installation and survive updates. Changed collection snapshots download missing/changed files; unchanged files are reused. Old cached references are retained, so disk usage can grow.

If a download fails, check connectivity, disk space and permissions, then retry. If Linux authentication is cancelled, retry the update. Export a workbench backup from About before moving computers.

## Signing and checksums

This normal release's Windows package is **unsigned**. A normal GitHub release does not establish publisher trust; Windows may still show a reputation warning. No signing certificate has been purchased or configured. Do not disable Defender, SmartScreen or organizational security policies.

Compare the download to SHA256SUMS.txt from the same release:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\Black-Wire-0.20.0-windows-x64-setup.exe'
```

```sh
sha256sum -c SHA256SUMS.txt --ignore-missing
```

Update files have checksum verification; references are verified against the app's pinned SHA-256 index. Checksums do not substitute for publisher signing. macOS source remains available, but **no newly validated macOS installer is included**. Earlier releases remain unchanged.

[Release notes](RELEASE-0.20.0.md) · [Build instructions](BUILDING.md) · [Updater supported targets](https://www.electron.build/v26/docs/features/auto-update/)
