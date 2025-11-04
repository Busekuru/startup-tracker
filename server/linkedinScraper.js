import dotenv from "dotenv";
dotenv.config();
import axios from "axios";

export async function fetchLinkedInPosts(query = "kuluçka programı OR accelerator OR yatırımcı OR girişimcilik") {
    const API_KEY = process.env.SERPER_API_KEY; // birazdan alacağız
    const API_URL = "https://google.serper.dev/search";

    try {
        const response = await axios.post(
            API_URL,
            { q: `site:linkedin.com/posts ${query}` },
            {
                headers: {
                    "X-API-KEY": API_KEY,
                    "Content-Type": "application/json",
                },
            }
        );

        const results = response.data.organic || [];
        return results
            .filter((r) => r.link.includes("linkedin.com/posts"))
            .map((r, i) => ({
                id: i + 1,
                title: r.title || "LinkedIn gönderisi",
                link: r.link,
                date: new Date().toISOString().split("T")[0],
                tags: ["LinkedIn", "kuluçka"],
            }));
    } catch (err) {
        console.error("Serper API hatası:", err.message);
        return [];
    }
}
