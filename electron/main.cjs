const { app, BrowserWindow, session, desktopCapturer, ipcMain, shell, dialog, Menu } = require('electron');
const path = require('path');

const APP_NAME = 'AkylRTC Video Interview';
const AUTHOR_NAME = 'Akylbek Asanbekov';
const REPO_URL = 'https://github.com/akylbek0k/dz11';

app.setName(APP_NAME);
if (process.platform === 'win32') {
  app.setAppUserModelId('com.akylbek0k.akylrtc');
}

let mainWindow = null;

function getIconPath() {
  const iconFile = process.platform === 'win32' ? 'icon.ico' : 'icon.png';
  return path.join(__dirname, 'assets', iconFile);
}

function createWebPreferences() {
  return {
    preload: path.join(__dirname, 'preload.cjs'),
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: false
  };
}

// Allow media, screen capture, and clipboard permissions automatically for WebRTC
function setupPermissions() {
  const defaultSession = session.defaultSession;
  const allowedPermissions = new Set([
    'media',
    'mediaKeySystem',
    'notifications',
    'display-capture',
    'camera',
    'microphone',
    'clipboard-read',
    'clipboard-sanitized-write',
    'fullscreen'
  ]);

  defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    callback(allowedPermissions.has(permission));
  });

  defaultSession.setPermissionCheckHandler((webContents, permission) => {
    return allowedPermissions.has(permission);
  });

  // Handle getDisplayMedia() screen capture requests in Electron
  if (defaultSession.setDisplayMediaRequestHandler) {
    defaultSession.setDisplayMediaRequestHandler(async (request, callback) => {
      try {
        const sources = await desktopCapturer.getSources({ types: ['screen', 'window'] });
        if (sources && sources.length > 0) {
          const preferred = sources.find((s) => s.id.startsWith('screen:')) || sources[0];
          callback({ video: preferred });
        } else {
          callback({});
        }
      } catch (err) {
        console.error('Error in setDisplayMediaRequestHandler:', err);
        callback({});
      }
    });
  }
}

function attachWindowHandlers(win) {
  const iconPath = getIconPath();

  win.webContents.setWindowOpenHandler(({ url }) => {
    const isLocalDev = url.startsWith('http://localhost:') || url.startsWith('http://127.0.0.1:');
    if ((url.startsWith('http://') || url.startsWith('https://')) && !isLocalDev) {
      shell.openExternal(url);
      return { action: 'deny' };
    }

    return {
      action: 'allow',
      overrideBrowserWindowOptions: {
        width: 860,
        height: 660,
        minWidth: 640,
        minHeight: 480,
        title: `${APP_NAME} — Второе окно (Тест собеседования)`,
        icon: iconPath,
        backgroundColor: '#0f141c',
        autoHideMenuBar: true,
        webPreferences: createWebPreferences()
      }
    };
  });

  win.webContents.on('did-create-window', (childWindow) => {
    attachWindowHandlers(childWindow);
  });
}

function createMainWindow() {
  const iconPath = getIconPath();

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 900,
    minHeight: 620,
    title: `${APP_NAME} — ${AUTHOR_NAME}`,
    icon: iconPath,
    backgroundColor: '#0f141c',
    webPreferences: createWebPreferences()
  });

  attachWindowHandlers(mainWindow);

  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function openTestWindow() {
  const iconPath = getIconPath();
  const testWin = new BrowserWindow({
    width: 860,
    height: 660,
    minWidth: 640,
    minHeight: 480,
    title: `${APP_NAME} — Второе окно (Тест собеседования)`,
    icon: iconPath,
    backgroundColor: '#0f141c',
    autoHideMenuBar: true,
    webPreferences: createWebPreferences()
  });

  attachWindowHandlers(testWin);

  if (process.env.VITE_DEV_SERVER_URL) {
    testWin.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    testWin.loadFile(path.join(__dirname, '../dist/index.html'));
  }
}

function setupMenu() {
  const template = [
    {
      label: 'Файл',
      submenu: [
        {
          label: 'Новое окно для теста',
          accelerator: 'CmdOrCtrl+N',
          click: openTestWindow
        },
        { type: 'separator' },
        { label: 'Выход', accelerator: 'CmdOrCtrl+Q', click: () => app.quit() }
      ]
    },
    {
      label: 'Вид',
      submenu: [
        {
          label: 'Перезагрузить',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            const win = BrowserWindow.getFocusedWindow() || mainWindow;
            if (win) win.reload();
          }
        },
        {
          label: 'Инструменты разработчика (DevTools)',
          accelerator: 'F12',
          click: () => {
            const win = BrowserWindow.getFocusedWindow() || mainWindow;
            if (win) win.webContents.toggleDevTools();
          }
        },
        { type: 'separator' },
        {
          label: 'Полноэкранный режим',
          accelerator: 'F11',
          click: () => {
            const win = BrowserWindow.getFocusedWindow() || mainWindow;
            if (win) win.setFullScreen(!win.isFullScreen());
          }
        }
      ]
    },
    {
      label: 'Справка',
      submenu: [
        {
          label: 'О программе AkylRTC',
          click: showAboutDialog
        },
        {
          label: 'Репозиторий на GitHub',
          click: () => shell.openExternal(REPO_URL)
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

function showAboutDialog() {
  const parentWindow = BrowserWindow.getFocusedWindow() || mainWindow || undefined;
  const options = {
    type: 'info',
    title: `О программе ${APP_NAME}`,
    message: `${APP_NAME} v1.0.0`,
    detail:
      'Десктопное приложение для видеособеседований 1-на-1 через WebRTC.\n\n' +
      'Автор: Акылбек Асанбеков (Akylbek Asanbekov)\n' +
      'Email: farhatovichakylbek@gmail.com\n' +
      'GitHub: https://github.com/akylbek0k\n' +
      `Репозиторий: ${REPO_URL}\n\n` +
      'Технологии:\n' +
      '• Electron + NSIS Desktop Installer\n' +
      '• WebRTC Peer-to-Peer Video/Audio\n' +
      '• React 18 + TypeScript + Vite\n' +
      '• Signaling WebSocket: inai-col3.fishrungames.com',
    buttons: ['OK', 'Открыть GitHub'],
    defaultId: 0
  };

  const promise = parentWindow
    ? dialog.showMessageBox(parentWindow, options)
    : dialog.showMessageBox(options);

  promise.then(({ response }) => {
    if (response === 1) {
      shell.openExternal(REPO_URL);
    }
  });
}

// IPC handlers
ipcMain.handle('get-desktop-sources', async () => {
  return await desktopCapturer.getSources({ types: ['window', 'screen'] });
});

ipcMain.handle('open-external', async (event, url) => {
  return await shell.openExternal(url);
});

ipcMain.handle('show-about', async () => {
  showAboutDialog();
});

app.whenReady().then(() => {
  setupPermissions();
  setupMenu();
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
