const { app, BrowserWindow, dialog, Menu, ipcMain } = require('electron');
const path = require('path');
const { autoUpdater } = require('electron-updater');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1100,
    height: 800,
    minWidth: 380,
    minHeight: 500,
    title: 'FujPlay',
    icon: path.join(__dirname, 'app', 'logo.png'),
    backgroundColor: '#2438ff',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'), { query: { v: app.getVersion() } });
}

// Automatisk oppdatering fra GitHub Releases
let lastStatus = { state: 'idle', text: '' };
function status(state, text) {
  lastStatus = { state, text };
  if (win && !win.isDestroyed()) win.webContents.send('update-status', lastStatus);
}

function setupUpdates() {
  ipcMain.handle('check-update', async () => {
    if (!app.isPackaged) { status('error', 'Oppdatering virker bare i installert app'); return; }
    if (lastStatus.state === 'downloaded') { autoUpdater.quitAndInstall(); return; }
    if (lastStatus.state === 'checking' || lastStatus.state === 'downloading') return;
    try { await autoUpdater.checkForUpdates(); }
    catch (err) { status('error', 'Feil: ' + (err && err.message ? err.message.split('\n')[0] : err)); }
  });
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on('checking-for-update', () => status('checking', 'Ser etter oppdateringer…'));
  autoUpdater.on('update-not-available', () => status('latest', 'Du har nyeste versjon'));
  autoUpdater.on('update-available', (info) => status('downloading', `Fant versjon ${info.version} – laster ned…`));
  autoUpdater.on('download-progress', (p) => status('downloading', `Laster ned oppdatering… ${Math.round(p.percent)} %`));
  autoUpdater.on('error', (err) => status('error', 'Feil: ' + (err && err.message ? err.message.split('\n')[0] : err)));
  autoUpdater.on('update-downloaded', async (info) => {
    status('downloaded', `Versjon ${info.version} er klar – trykk for å starte på nytt`);
    const { response } = await dialog.showMessageBox(win, {
      type: 'info',
      title: 'Oppdatering klar',
      message: `FujPlay ${info.version} er lastet ned.`,
      detail: 'Vil du starte på nytt og oppdatere nå? Hvis ikke, oppdateres appen neste gang du lukker den.',
      buttons: ['Start på nytt nå', 'Senere'],
      defaultId: 0,
      cancelId: 1
    });
    if (response === 0) autoUpdater.quitAndInstall();
  });

  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  win.webContents.once('did-finish-load', check);
  setInterval(check, 4 * 60 * 60 * 1000); // hver 4. time
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(() => {
    createWindow();
    setupUpdates();
  });
  app.on('window-all-closed', () => app.quit());
}
