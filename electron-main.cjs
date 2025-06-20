const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

app.on('ready', () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, 'logo.jpg'), // Set your custom icon
    webPreferences: {
      // Remove preload if not needed, or ensure preload.js exists
      // preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: true, // Recommended for security
    },
  });

  // Ensure the correct path to index.html
  mainWindow.loadFile('dist/index.html');

  // Remove the menu bar
  mainWindow.setMenu(null);

  // Open developer tools only in development mode
  if (process.env.NODE_ENV === 'development') {
    mainWindow.webContents.openDevTools();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});