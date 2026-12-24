# Angry Birds Epic · Build Archive

Community archive with platform downloads and a browser player. The site uses static HTML, CSS and JavaScript.

[Play or install on GitHub Pages](https://r1b2d1n2-glitch.github.io/abe_online/play/) · [GitHub Releases](https://github.com/r1b2d1n2-glitch/abe_online/releases)

## Preview the site

From the repository root, run `sh scripts/preview.sh` with Python 3 installed. Open [the local preview](http://127.0.0.1:4173/abe_online/).

The preview uses archives in `_release-assets/` when available and otherwise links to the latest GitHub release assets. If the manifest is unavailable, the page links to the release list.

## Update build information

The landing page reads file sizes, the latest build date and verification notes from `builds.json`. To carry verification changes into future releases, update `site/platform-status.json` before generating a new manifest.

`scripts/prepare-builds.py` packages the existing Unity player outputs, regenerates `builds.json` and prepares `play/` for GitHub Pages. It requires the Unity player outputs, the build validation report and macOS with `ditto`. See `python3 scripts/prepare-builds.py --help` for the arguments. The WebGL player templates live in `site/`.

## GitHub Pages

In the repository's Pages settings, choose **Deploy from a branch** and select the published branch and **/ (root)**. Open the published HTTPS site and choose **Play in browser** or **Install web app**. The web app uses the browser's install menu and requires an internet connection to load the game.

Native installers belong in GitHub Releases. Include the Linux AppImage and Flatpak bundle alongside the Windows, macOS and Android files when those builds are available.

Fan-made community archive. Not affiliated with Rovio Entertainment. Angry Birds Epic and all related assets belong to their respective rights holders.
