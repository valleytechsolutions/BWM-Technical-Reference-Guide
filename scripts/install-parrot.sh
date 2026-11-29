#!/bin/sh
# Install the current Black Wire Debian package and its personal desktop launcher.
set -eu

die() { printf '%s\n' "$*" >&2; exit 1; }
[ "$(id -u)" != 0 ] || die 'Run this as your desktop user. The installer uses sudo for apt.'
[ "$(dpkg --print-architecture)" = amd64 ] || die 'The Black Wire Linux release requires Debian amd64.'
case ${HOME:-} in /*) ;; *) die 'An absolute home directory is required.' ;; esac

repo=https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide
download() { curl --disable --fail --silent --show-error --location --retry 2 --proto '=https' --proto-redir '=https' "$@"; }
latest=$(download --head --output /dev/null --write-out '%{url_effective}' "$repo/releases/latest")
tag=${latest#"$repo/releases/tag/"}
[ "$tag" != "$latest" ] && printf '%s\n' "$tag" | grep -Eq '^v[0-9]+\.[0-9]+\.[0-9]+$' || die 'GitHub did not return a Black Wire release tag.'
version=${tag#v}
name="Black-Wire-$version-linux-amd64.deb"
release="$repo/releases/download/$tag"
package=black-wire-technical-reference-guide

work=$(mktemp -d)
staged=
trap 'rm -rf -- "$work"; if [ -n "$staged" ]; then rm -f -- "$staged"; fi' 0
trap 'exit 1' HUP INT TERM
printf 'Downloading Black Wire %s for amd64…\n' "$version"
download --output "$work/SHA256SUMS.txt" "$release/SHA256SUMS.txt"
expected=$(awk -v n="$name" '
    NF == 2 && ($2 == n || $2 == "*" n) { hash = $1; matches++ }
    END { if (matches != 1 || length(hash) != 64 || hash ~ /[^0-9a-fA-F]/) exit 1; print tolower(hash) }
' "$work/SHA256SUMS.txt") || die "Missing or ambiguous checksum for $name."
download --output "$work/$name" "$release/$name"
(cd "$work" && printf '%s  %s\n' "$expected" "$name" | sha256sum --check --strict --status) || die 'The downloaded package failed its SHA-256 check.'
[ "$(dpkg-deb -f "$work/$name" Package)" = "$package" ] &&
    [ "$(dpkg-deb -f "$work/$name" Architecture)" = amd64 ] &&
    [ "$(dpkg-deb -f "$work/$name" Version)" = "$version" ] || die 'Package metadata differs from the selected release.'
# Let apt's _apt sandbox read the public package inside the private staging directory.
chmod 0711 "$work"
chmod 0644 "$work/$name"
sudo apt-get install -y --no-remove "$work/$name" xdg-user-dirs

launcher=$(dpkg-query -L "$package" | awk -F/ -v n="$package.desktop" '
    /^\// && NF > 2 && $(NF-1) == "applications" && $NF == n { file=$0; count++ }
    END { if (count != 1) exit 1; print file }
') || die 'The installed package has no matching application-menu launcher.'
[ -f "$launcher" ] || die "Installed menu entry is missing: $launcher"
desktop=$(xdg-user-dir DESKTOP) || die 'The app is installed. Could not read the XDG desktop location.'
case $desktop in /*) ;; *) die 'The app is installed. XDG did not return an absolute desktop location.' ;; esac
if [ "$desktop" -ef "$HOME" ]; then
    printf '%s\n' 'Black Wire is installed in your application menu. Your XDG desktop folder is disabled.'
    exit 0
fi
mkdir -p -- "$desktop"
staged=$(mktemp "$desktop/.black-wire-launcher.XXXXXXXX")
if ! head -n 1 "$launcher" | grep -q '^#!'; then
    printf '%s\n' '#!/usr/bin/env xdg-open' > "$staged"
fi
cat "$launcher" >> "$staged"
chmod 0755 "$staged"

target="$desktop/$package.desktop"
number=1
while :; do
    # Preserve an unrelated file, directory or symlink, even if another run just created it.
    if [ ! -e "$target" ] && [ ! -L "$target" ]; then
        mv -nT -- "$staged" "$target" || { [ -e "$target" ] || [ -L "$target" ] || die "Could not create $target"; }
        if [ ! -e "$staged" ]; then staged=; break; fi
    fi
    if [ ! -L "$target" ] && [ -f "$target" ] && cmp -s -- "$staged" "$target"; then
        chmod u+x -- "$target"
        break
    fi
    number=$((number+1))
    target="$desktop/$package-$number.desktop"
done

case ${XDG_CURRENT_DESKTOP:-} in
    *KDE*|*MATE*) ;; # Plasma checks the execute bit. Caja also uses the xdg-open shebang.
    *)
        if command -v gio >/dev/null 2>&1; then
            checksum=$(sha256sum < "$target")
            checksum=${checksum%% *}
            trusted=true
            gio set "$target" metadata::trusted true 2>/dev/null || trusted=false
            gio set -t string "$target" metadata::xfce-exe-checksum "$checksum" 2>/dev/null || trusted=false
            if [ "$trusted" = false ]; then
                printf '%s\n' 'Your desktop may ask you to allow launching the first time.'
            fi
        fi
        ;;
esac
printf 'Black Wire is installed. Open the app from your menu or desktop:\n%s\n' "$target"
