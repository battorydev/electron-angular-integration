const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {

    const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true
    }
  });

  // Load Angular build output
  win.loadFile(path.join(__dirname, 'dist/electron-angular-app/index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

const { ipcMain } = require('electron');

// Listen for messages from the renderer process (Angular)
ipcMain.on('ping', (event, arg) => {
  console.log(arg); // "Hello from Angular"
  event.reply('pong', 'Hello from Electron'); // Reply back to Angular
});
