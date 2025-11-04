import express from "express";
import cors from "cors";
import { fetchLinkedInPosts } from "./linkedinScraper.js";

const app = express();
const PORT = 5000;

// Orijin ayarları
app.use(cors());
app.use(express.json());

// Geçici (örnek) LinkedIn fırsat verileri
const opportunities = [
    {
        id: 1,
        title: "Albaraka Garaj - Yeni Dönem Başvuruları Açıldı 🚀",
        date: "2025-11-15",
        location: "İstanbul / Online",
        link: "https://www.albarakagaraj.com/",
        tags: ["kuluçka", "yatırım", "hızlandırıcı"],
    },
    {
        id: 2,
        title: "Teknopark İstanbul - Girişimcilik Kampı",
        date: "2025-12-01",
        location: "Teknopark İstanbul",
        link: "https://teknoparkistanbul.com.tr/",
        tags: ["kuluçka", "eğitim"],
    },
    {
        id: 3,
        title: "TÜBİTAK BİGG 2025 Çağrısı Yayında 💡",
        date: "2025-12-10",
        location: "Türkiye Genel",
        link: "https://www.tubitak.gov.tr/",
        tags: ["hibe", "erken aşama", "Ar-Ge"],
    },
];

// Basit endpoint: Tüm fırsatları döndür
app.get("/api/opportunities", (req, res) => {
    res.json(opportunities);
});

app.get("/api/linkedin", async (req, res) => {
    const posts = await fetchLinkedInPosts("kuluçka programı OR accelerator OR yatırımcı OR girişimcilik");
    res.json(posts);
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
