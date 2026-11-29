const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isElectron: true,
  platform: process.platform,
  version: '1.0.0',
  appName: 'AkylRTC Video Interview',
  author: 'Akylbek Asanbekov',
  getDesktopSources: () => ipcRenderer.invoke('get-desktop-sources'),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  showAbout: () => ipcRenderer.invoke('show-about')
});
