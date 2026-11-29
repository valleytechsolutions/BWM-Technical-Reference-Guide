#!/usr/bin/env bash
# Exercise the installed .desktop file in Caja on an isolated Parrot amd64 VM.
set -euo pipefail

vm() {
    local version=$1 work=$2
    [[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Expected a numeric release version" >&2; return 2; }
    mkdir -p "$work/output" "$work/root"
    local image=parrotsec/core@sha256:21c0817dc702ed224cc62abd6feb2220ddb2d2a45317899795b060fa902ed771
    local container
    container=$(docker create --platform linux/amd64 --env DEBIAN_FRONTEND=noninteractive --entrypoint /bin/bash "$image" -ec '
        apt-get -o Acquire::Retries=3 -o APT::Update::Error-Mode=any update
        apt-get -o Acquire::Retries=3 install -y --no-install-recommends linux-image-amd64 initramfs-tools busybox kmod iproute2 ca-certificates curl sudo python3 binutils \
            caja openbox xvfb xauth xdotool x11-utils wmctrl xdg-user-dirs dbus-x11 gvfs-daemons scrot tesseract-ocr tesseract-ocr-eng fonts-dejavu-core
        useradd --create-home --shell /bin/bash reader
        printf "reader ALL=(ALL) NOPASSWD: ALL\n" >/etc/sudoers.d/reader
        chmod 440 /etc/sudoers.d/reader
        apt-get clean
    ')
    trap "docker rm -f '$container' >/dev/null || true" EXIT
    docker start -a "$container"
    [[ $(docker inspect --format '{{.State.ExitCode}}' "$container") == 0 ]]
    docker export "$container" | sudo tar --numeric-owner -xpf - -C "$work/root"
    sudo install -Dm755 tests/parrot-desktop.sh "$work/root/opt/blackwire-qa/check"
    grep -E '^bash -c .*https://raw\.githubusercontent\.com/valleytechsolutions/BWM-Technical-Reference-Guide/main/scripts/install-parrot\.sh' README.md >"$work/readme-command"
    [[ $(wc -l <"$work/readme-command") == 1 ]]
    sudo install -m644 "$work/readme-command" "$work/root/opt/blackwire-qa/readme-command"
    printf '%s\n' "$version" | sudo tee "$work/root/opt/blackwire-qa/version" >/dev/null
    local kernel ramdisk
    kernel=$(find "$work/root/boot" -maxdepth 1 -name 'vmlinuz-*' -print -quit)
    ramdisk="$work/root/boot/initrd.img-${kernel##*/vmlinuz-}"
    sudo install -m644 "$kernel" "$work/vmlinuz"
    sudo install -m644 "$ramdisk" "$work/initrd"
    truncate -s 8G "$work/parrot.img"
    sudo mkfs.ext4 -qF -d "$work/root" "$work/parrot.img"
    local -a launch=(qemu-system-x86_64 -accel tcg,thread=multi -cpu max)
    if [[ -c /dev/kvm ]]; then
        # Hosted runner sudoers permits root. Drop to the runner UID before executing QEMU.
        launch=(sudo -n setpriv --reuid="$(id -u)" --regid="$(id -g)" --groups="$(stat -c %g /dev/kvm)"
                --no-new-privs --inh-caps=-all --ambient-caps=-all --bounding-set=-all
                qemu-system-x86_64 -accel kvm -cpu host)
    fi
    echo "Booting the Parrot guest"
    timeout 25m "${launch[@]}" -m 3072 -smp 2 -no-reboot -display none -monitor none \
        -kernel "$work/vmlinuz" -initrd "$work/initrd" \
        -append 'root=/dev/vda rw console=ttyS0 init=/opt/blackwire-qa/check panic=10' \
        -drive "if=virtio,format=raw,file=$work/parrot.img" -nic user,model=virtio-net-pci \
        -virtfs "local,path=$work/output,mount_tag=results,security_model=none" \
        -serial stdio | tee "$work/output/serial.log"
    grep -Fxq PASS "$work/output/desktop-result.txt"
}

guest_init() {
    [[ $$ == 1 && $(id -u) == 0 ]] || { echo "Guest init requires PID 1 in the test VM" >&2; return 2; }
    mountpoint -q /proc || mount -t proc proc /proc
    grep -q 'init=/opt/blackwire-qa/check' /proc/cmdline
    mountpoint -q /sys || mount -t sysfs sysfs /sys
    mountpoint -q /dev || mount -t devtmpfs devtmpfs /dev
    mkdir -p /dev/pts /dev/shm /run /mnt/results
    mountpoint -q /dev/pts || mount -t devpts devpts /dev/pts
    mountpoint -q /dev/shm || mount -t tmpfs -o mode=1777 tmpfs /dev/shm
    trap 'echo "VM test exit: $?"; sync; busybox reboot -f' EXIT
    modprobe 9pnet_virtio
    mount -t 9p -o trans=virtio,version=9p2000.L results /mnt/results
    . /etc/os-release
    [[ $ID == parrot && $(dpkg --print-architecture) == amd64 ]]
    cat /etc/os-release >/mnt/results/os-release.txt
    uname -a >/mnt/results/kernel.txt
    modprobe virtio_net
    ip link set lo up
    local nic
    nic=$(ls /sys/class/net | grep -vx lo | head -1)
    ip link set "$nic" up
    ip addr add 10.0.2.15/24 dev "$nic"
    ip route add default via 10.0.2.2
    printf 'nameserver 10.0.2.3\n' >/etc/resolv.conf
    dbus-uuidgen --ensure
    mkdir -p /run/dbus
    dbus-daemon --system --fork
    local uid
    uid=$(id -u reader)
    install -d -m700 -o reader -g reader "/run/user/$uid" /home/reader/proof
    local status=0
    runuser -u reader -- env HOME=/home/reader XDG_RUNTIME_DIR="/run/user/$uid" XDG_CURRENT_DESKTOP=MATE LANG=C.UTF-8 \
        xvfb-run -a --server-args='-screen 0 1024x600x24 -nolisten tcp' \
        dbus-run-session -- /opt/blackwire-qa/check desktop || status=$?
    cp -R /home/reader/proof/. /mnt/results/
    if [[ $status == 0 ]]; then
        printf 'PASS\n' >/mnt/results/desktop-result.txt
    else
        printf 'FAIL (desktop session exit %s)\n' "$status" >/mnt/results/desktop-result.txt
    fi
    return "$status"
}

desktop() {
    [[ $(id -u) != 0 ]]
    cd "$HOME"
    set -x
    trap 'scrot -o "$HOME/proof/final-screen.png" || true; wmctrl -lG >"$HOME/proof/windows.txt" || true' EXIT
    mkdir -p Desktop .config
    printf 'XDG_DESKTOP_DIR="$HOME/Desktop"\n' >.config/user-dirs.dirs
    openbox >proof/openbox.log 2>&1 &
    local version desktop_dir launcher window
    version=$(cat /opt/blackwire-qa/version)
    cp /opt/blackwire-qa/readme-command proof/readme-command.txt
    bash /opt/blackwire-qa/readme-command 2>&1 | tee proof/installer.log
    [[ $(dpkg-query -W -f='${Version}' black-wire-technical-reference-guide) == "$version" ]]
    python3 - <<'PY' | tee proof/runtime-dependencies.txt
import pathlib, subprocess
package = "black-wire-technical-reference-guide"
entries = subprocess.check_output(["dpkg-query", "-L", package], text=True).splitlines()
binary = pathlib.Path(next(p for p in entries if p.startswith("/opt/") and p.endswith("/" + package)))
missing = set()
for file in sorted(binary.parent.iterdir()):
    if not file.is_file():
        continue
    with file.open("rb") as stream:
        if stream.read(4) != b"\x7fELF":
            continue
    print("\n", file)
    dynamic = subprocess.check_output(["readelf", "--dynamic", file], text=True)
    print("\n".join(line.strip() for line in dynamic.splitlines() if "(NEEDED)" in line))
    resolved = subprocess.run(["ldd", file], capture_output=True, text=True)
    print(resolved.stdout + resolved.stderr)
    missing.update(line.split()[0] for line in resolved.stdout.splitlines() if "=> not found" in line)
print("Missing runtime libraries:", ", ".join(sorted(missing)) if missing else "none")
if missing:
    raise SystemExit(1)
PY
    desktop_dir=$(xdg-user-dir DESKTOP)
    launcher="$desktop_dir/black-wire-technical-reference-guide.desktop"
    test -x "$launcher"
    gio info -a 'metadata::*' "$launcher" >proof/launcher-metadata.txt
    # Caja's folder view activates the desktop entry through the graphical shell.
    caja --no-desktop --browser --select "$launcher" >proof/caja.log 2>&1 &
    window=$(timeout 30 xdotool search --sync --onlyvisible --class caja | head -1)
    xdotool windowactivate --sync "$window"
    # Parrot's default desktop also contains README.license. Activate only the selected launcher.
    xdotool key Return
    window=$(timeout 90 xdotool search --sync --onlyvisible --name "^(The )?Black Wire (Maker's )?Technical Reference Guide$" | head -1)
    xdotool windowactivate --sync "$window"
    wmctrl -lG >proof/windows.txt
    xdotool getwindowgeometry --shell "$window" >proof/window-geometry.txt
    xdotool getdisplaygeometry >proof/display-size.txt
    xwininfo -id "$window" >proof/client-geometry.txt
    xprop -id "$window" _NET_FRAME_EXTENTS >proof/frame-extents.txt
    xwininfo -root -tree >proof/window-tree.txt
    screenshot_text() {
        scrot -o "$1.png"
        tesseract "$1.png" "$1" 2>/dev/null
    }
    wait_text() {
        local dest=$1 pattern=$2
        for _ in {1..30}; do
            screenshot_text "$dest"
            if grep -Eiq "$pattern" "$dest.txt"; then return 0; fi
            sleep 1
        done
        cat "$dest.txt" >&2
        return 1
    }
    wait_text proof/library 'Board library|Boards and devices'
    xdotool key ctrl+k
    xdotool type --clearmodifiers --delay 70 'Teensy 4.1'
    wait_text proof/search 'matching listings|exact models first'
    xdotool key Return
    wait_text proof/board 'reference sheets|add to breadboard|save board'
    grep -Eiq 'Teensy' proof/board.txt
    # A non-dumpable Chromium process can present root ownership for /proc/PID.
    # Read the guest kernel credentials for descendants of the active application window.
    sudo python3 - "$(xdotool getwindowpid "$window")" <<'PY' | tee proof/renderer-sandbox.txt
import pathlib, sys
main = int(sys.argv[1])
processes = {}
for proc in pathlib.Path("/proc").glob("[0-9]*"):
    try:
        fields = dict(line.split(":", 1) for line in (proc / "status").read_text().splitlines())
        args = (proc / "cmdline").read_bytes().replace(b"\0", b" ").decode(errors="replace").split()
        processes[int(proc.name)] = (fields, args)
    except (FileNotFoundError, ProcessLookupError, PermissionError):
        continue
assert main in processes and "black-wire" in " ".join(processes[main][1]).lower()
family = {main}
while True:
    children = {pid for pid, (fields, _) in processes.items() if int(fields["PPid"]) in family}
    if children <= family:
        break
    family.update(children)
renderers = []
for pid in sorted(family):
    fields, args = processes[pid]
    kind = next((arg[7:] for arg in args if arg.startswith("--type=")), "main/helper")
    uids = fields["Uid"].split()
    print(pid, fields["Name"].strip(), kind, "uids", "/".join(uids), "seccomp", fields["Seccomp"].strip())
    assert "--no-sandbox" not in args
    if kind == "renderer":
        assert all(int(uid) > 0 for uid in uids) and fields["Seccomp"].strip() == "2"
        renderers.append(pid)
assert renderers, "No Black Wire renderer found among the active window's descendants"
PY
    # Match a physically bundled preview to the installed board catalog and its build index.
    python3 - <<'PY' | tee proof/bundled-asset.txt
import hashlib, json, pathlib, subprocess
paths = subprocess.check_output(["dpkg-query", "-L", "black-wire-technical-reference-guide"], text=True).splitlines()
index_path = pathlib.Path(next(p for p in paths if p.endswith("/resources/desktop-library/index.json")))
index = json.loads(index_path.read_text())
seed = index_path.parent / "seed"
catalog = json.loads((seed / "catalog.json").read_text())
board = next(b for b in catalog["boards"] if b["name"] == "Teensy 4.1")
asset = next(a for a in board["assets"] if a.get("thumb"))
preview = next(f for f in index["files"] if f["path"] == asset["thumb"] and f["bundled"])
assert hashlib.sha256((seed / preview["path"]).read_bytes()).hexdigest() == preview["sha256"]
print(board["name"], index["snapshot"], preview["path"], preview["sha256"])
PY
    [[ $(cat proof/display-size.txt) == "1024 600" ]]
    python3 - <<'PY' | tee proof/frame-bounds.txt
import pathlib, re
proof = pathlib.Path("proof")
geometry = (proof / "client-geometry.txt").read_text()
def metric(label):
    return int(re.search(r"^\s*" + label + r":\s*(-?\d+)", geometry, re.M)[1])
frame = (proof / "frame-extents.txt").read_text().split("=", 1)[1]
left, right, top, bottom = map(int, frame.split(","))
x, y = metric("Absolute upper-left X"), metric("Absolute upper-left Y")
width, height = metric("Width"), metric("Height")
screen_w, screen_h = map(int, (proof / "display-size.txt").read_text().split())
x1, y1, x2, y2 = x - left, y - top, x + width + right, y + height + bottom
print(f"Window frame ({x1},{y1}) to ({x2},{y2}) on {screen_w}x{screen_h}")
assert 0 <= x1 < x2 <= screen_w and 0 <= y1 < y2 <= screen_h, "Window frame exceeds the display"
PY
}

case "${1:-init}" in
    vm) vm "$2" "$3" ;;
    init) guest_init ;;
    desktop) desktop ;;
    *) exit 2 ;;
esac
