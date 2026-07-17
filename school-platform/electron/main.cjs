const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const iconPath = app.isPackaged
    ? path.join(process.resourcesPath, "alrowad-icon.ico")
    : path.join(__dirname, "..", "public", "build", "alrowad-icon.ico");

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    title: "منصة الرواد",
    icon: iconPath,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const indexPath = path.join(app.getAppPath(), "dist", "index.html");

  if (!fs.existsSync(indexPath)) {
    dialog.showErrorBox(
      "خطأ في تشغيل منصة الرواد",
      `لم يتم العثور على ملف المنصة:\n${indexPath}`
    );
    return;
  }

  win.loadFile(indexPath).catch((error) => {
    dialog.showErrorBox("خطأ في تحميل منصة الرواد", error.message);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});