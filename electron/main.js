import { app, BrowserWindow } from 'electron';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
  });

  // 开发环境加载本地服务器，生产环境加载打包后的文件
  if (process.env.NODE_ENV === 'development' || !app.isPackaged) {
    mainWindow.loadURL('http://localhost:5173');
    // 开发环境打开开发者工具
    mainWindow.webContents.openDevTools();
  } else {
    // 生产环境：使用 file:// 协议加载本地 HTML 文件
    const indexPath = join(__dirname, '../dist/index.html');
    console.log('Loading index.html from:', indexPath);
    console.log('__dirname:', __dirname);
    
    // 尝试加载文件
    mainWindow.loadFile(indexPath).catch(err => {
      console.error('Failed to load index.html:', err);
      console.error('Error details:', JSON.stringify(err));
    });
    
    // 生产环境不自动打开开发者工具（用户可按 Ctrl+Shift+I 手动打开）
    // mainWindow.webContents.openDevTools(); // 注释掉这行
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
