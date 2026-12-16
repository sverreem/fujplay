const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('fuj', {
  checkForUpdates: () => ipcRenderer.invoke('check-update'),
  onUpdateStatus: (cb) => ipcRenderer.on('update-status', (_e, s) => cb(s))
});
