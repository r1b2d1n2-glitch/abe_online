const RELEASES = "https://github.com/r1b2d1n2-glitch/abe_online/releases/";
const RELEASE_SEGMENT = /^[\w-][\w.-]*$/;
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);
const isLocalPreview = location.protocol.startsWith("http") && LOCAL_HOSTS.has(location.hostname);

function formatSize(bytes) {
  const units = ["B", "KiB", "MiB", "GiB"];
  let unit = 0;
  while (bytes >= 1024 && unit < units.length - 1) {
    bytes /= 1024;
    unit += 1;
  }
  return `${bytes.toFixed(unit > 0 && bytes < 10 ? 1 : 0)} ${units[unit]}`;
}

async function downloadURL(filename, release) {
  const encodedName = encodeURIComponent(filename);
  if (isLocalPreview) {
    const localURL = `./_release-assets/${encodedName}`;
    try {
      const response = await fetch(localURL, { method: "HEAD" });
      if (response.ok && !response.headers.get("content-type")?.includes("text/html")) {
        return localURL;
      }
    } catch {
      // The public release remains available when the local check fails.
    }
  }
  const channel = RELEASE_SEGMENT.test(release ?? "") ? `download/${encodeURIComponent(release)}` : "latest/download";
  return `${RELEASES}${channel}/${encodedName}`;
}

async function renderBuild(section, build) {
  if (!build) return;

  if (Number.isFinite(build.size) && build.size > 0) {
    const size = section.querySelector("[data-size]");
    size.textContent = formatSize(build.size);
    size.hidden = false;
  }

  if (typeof build.label === "string" && build.label.trim()) {
    const status = section.querySelector("[data-status]");
    status.querySelector("[data-status-label]").textContent = build.label;
    status.querySelector("[data-status-note]").textContent = typeof build.note === "string" ? build.note : "";
    status.hidden = false;
  }

  if (build.available === false) return;
  if (typeof build.file === "string" && RELEASE_SEGMENT.test(build.file)) {
    const link = section.querySelector("[data-download]");
    const defaultLabel = section.dataset.platform === "webgl" ? "Download ZIP" : "Download";
    const label = typeof build.download === "string" ? build.download : defaultLabel;
    link.href = await downloadURL(build.file, build.release);
    link.setAttribute("download", build.file);
    link.setAttribute("aria-label", `${label} for ${link.dataset.platformName}`);
    link.querySelector("span").textContent = label;
  }

  const otherDownloads = section.querySelector("[data-other-downloads]");
  if (!otherDownloads || !Array.isArray(build.otherDownloads)) return;

  for (const asset of build.otherDownloads) {
    if (typeof asset?.file !== "string" || !RELEASE_SEGMENT.test(asset.file) || typeof asset.label !== "string") continue;
    const link = document.createElement("a");
    link.href = await downloadURL(asset.file, asset.release);
    link.download = asset.file;
    link.textContent = asset.label;
    otherDownloads.append(link);
  }
  otherDownloads.hidden = !otherDownloads.childElementCount;
}

async function loadBuilds() {
  let builds;
  try {
    const response = await fetch("./builds.json");
    if (!response.ok) return;
    builds = await response.json();
  } catch {
    // The page already provides links to the release list.
    return;
  }
  if (!builds || typeof builds !== "object" || Array.isArray(builds)) return;

  const dates = [];
  const updates = [];
  for (const section of document.querySelectorAll("[data-platform]")) {
    const build = builds[section.dataset.platform];
    const date = build?.built;
    if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) dates.push(date);
    updates.push(renderBuild(section, build));
  }

  if (dates.length) {
    const date = document.querySelector("[data-build-date]");
    date.dateTime = dates.sort().at(-1);
    date.textContent = date.dateTime;
    document.querySelector("[data-build-meta]").hidden = false;
  }

  await Promise.all(updates);
}

loadBuilds();
