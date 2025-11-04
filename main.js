import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        backgroundColor: "#000000",
        webPreferences: {
            nodeIntegration: true,
        },
    });

    // 👉 Geliştirme sırasında React (Vite) sunucusuna bağlan
    win.loadURL("http://localhost:5173");

    // Üretim için (ileride) derlenmiş dosyayı yükleyeceğiz
    // win.loadFile(path.join(__dirname, "client/dist/index.html"));

    win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
