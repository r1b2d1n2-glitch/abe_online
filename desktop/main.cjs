const { app, BrowserWindow, net, protocol, session } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const scheme = "abe";
const origin = `${scheme}://game`;
const playerURL = `${origin}/play/`;
const gameRoot = app.isPackaged ? path.join(process.resourcesPath, "game") : path.resolve(__dirname, "..");

protocol.registerSchemesAsPrivileged([{
  scheme,
  privileges: {
    standard: true,
    secure: true,
    supportFetchAPI: true,
    allowServiceWorkers: true,
    stream: true,
  },
}]);

function serveGame(request) {
  const url = new URL(request.url);
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return new Response(null, { status: 400 });
  }

  if (url.host !== "game" || /[\\:\0]/.test(pathname) || !/^\/(play|assets)\//.test(pathname)) {
    return new Response(null, { status: 404 });
  }

  const file = path.resolve(gameRoot, `.${pathname === "/play/" ? "/play/index.html" : pathname}`);
  const relative = path.relative(gameRoot, file);
  if (!/^(play|assets)[\\/]/.test(relative)) return new Response(null, { status: 404 });

  const range = request.headers.get("range");
  return net.fetch(pathToFileURL(file).href, {
    method: request.method,
    headers: range ? { range } : {},
  });
}

function createWindow() {
  const window = new BrowserWindow({
    title: "ABE Online",
    width: 1200,
    height: 800,
    minWidth: 480,
    minHeight: 360,
    backgroundColor: "#0b1d29",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
    },
  });
  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-frame-navigate", (event) => {
    if (!event.url.startsWith(`${origin}/`)) event.preventDefault();
  });
  window.loadURL(playerURL);
}

app.whenReady().then(() => {
  const playerSession = session.defaultSession;
  playerSession.setPermissionCheckHandler(() => false);
  playerSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  playerSession.webRequest.onBeforeRequest({ urls: ["http://*/*", "https://*/*"] }, (_details, callback) => {
    callback({ cancel: true });
  });
  protocol.handle(scheme, serveGame);
  createWindow();
  app.on("activate", () => {
    if (!BrowserWindow.getAllWindows().length) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
