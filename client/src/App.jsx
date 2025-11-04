import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    // backend'den verileri çek
    axios.get("http://localhost:5000/api/opportunities")
      .then(res => setOpportunities(res.data))
      .catch(err => console.error("Veri çekme hatası:", err));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold text-amber-400 mb-6">
        🚀 Startup Tracker
      </h1>

      {opportunities.length === 0 ? (
        <p className="text-neutral-400">Yükleniyor...</p>
      ) : (
        <ul className="space-y-4">
          {opportunities.map((item) => (
            <li
              key={item.id}
              className="border border-neutral-800 p-4 rounded-2xl hover:border-amber-400/40 transition"
            >
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="text-sm text-neutral-400 mt-1">📅 {item.date}</p>
              <p className="text-sm text-neutral-400">📍 {item.location}</p>
              <div className="flex gap-2 flex-wrap mt-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-amber-500/10 text-amber-300 text-xs px-2 py-1 rounded-lg border border-amber-400/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-amber-400 hover:underline"
              >
                🔗 Bağlantıya Git
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
