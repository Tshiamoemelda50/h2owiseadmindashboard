const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

app.on('ready', () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    icon: path.join(__dirname, 'dist/public/logo.jpg'), // Ensure the correct path to the logo
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: true, // Recommended for security
    },
  });

  // Load the index.html file from the dist folder
  mainWindow.loadFile(path.join(__dirname, 'dist/index.html'));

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