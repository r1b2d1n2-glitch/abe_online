# Angry Birds Epic · Build Archive

Community archive with platform downloads and a browser player. The site uses static HTML, CSS and JavaScript.

[Play or install on GitHub Pages](https://r1b2d1n2-glitch.github.io/abe_online/play/) · [GitHub Releases](https://github.com/r1b2d1n2-glitch/abe_online/releases)

## Upstream

The WebGL player and archive website in the supplied export come from [yvsazh's Angry Birds Epic port](https://yvsazh.github.io/abebuilds/). The Electron desktop edition packages that WebGL build. The macOS ZIP and Android APK were supplied separately.

## Preview the site

From the repository root, run `sh scripts/preview.sh` with Python 3 installed. Open [the local preview](http://127.0.0.1:4173/abe_online/).

The preview uses archives in `_release-assets/` when available and otherwise links to the published GitHub release assets. If the manifest is unavailable, the page links to the release list.

## Update build information

The landing page reads file sizes, the latest build date and verification notes from `builds.json`. To carry verification changes into future releases, update `site/platform-status.json` before generating a new manifest.

`scripts/prepare-builds.py` packages the existing Unity player outputs, regenerates `builds.json` and prepares `play/` for GitHub Pages. It requires the Unity player outputs, the build validation report and macOS with `ditto`. See `python3 scripts/prepare-builds.py --help` for the arguments. The WebGL player templates live in `site/`.

## GitHub Pages

In the repository's Pages settings, choose **Deploy from a branch** and select the published branch and **/ (root)**. Open the published HTTPS site and choose **Play in browser** or **Install web app**. The web app uses the browser's install menu and requires an internet connection to load the game.

The [installers release](https://github.com/r1b2d1n2-glitch/abe_online/releases/tag/desktop-v1.0.0) includes Windows, Linux AppImage and Flatpak, macOS and Android.

Fan-made community archive. Not affiliated with Rovio Entertainment. Angry Birds Epic and all related assets belong to their respective rights holders.

## Desktop edition

The Electron edition bundles the Unity WebGL build and runs locally on Windows and Linux. It uses a separate save profile from the browser edition.

From `desktop/`, use Node.js 24 and pnpm 11.25.0, then run `pnpm install --frozen-lockfile` and `pnpm start`. Run `pnpm run dist` with the target for your platform, such as `--linux AppImage --x64`. Flatpak builds require Flatpak Builder and the 26.08 Freedesktop SDK and Electron base app. The **Desktop installers** workflow packages Windows NSIS and Linux AppImage and Flatpak.
