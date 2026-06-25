import { useEffect, useMemo, useState } from "react";

import { getAllBerita, getNewsFromNewsApi } from "../services/beritaService";

function Berita() {
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiKey = "d88dba5fae024232b29c57783166a8fa";
        const newsRes = await getNewsFromNewsApi({
          apiKey,
          query: query || "pertanian",
        });

        const articlesFromNews = (newsRes.data?.articles || [])
          .filter((a) => a.title)
          .map((a, idx) => ({
            id: a.url || idx,
            title: a.title,
            tag: "Pertanian",
            date: a.publishedAt,
            excerpt: a.description || a.content || "",
            url: a.url,
            urlToImage: a.urlToImage,
          }));

        setArticles(articlesFromNews);
      } catch (e) {
        console.error(e);
        try {
          const res = await getAllBerita();
          setArticles(res.data || []);
        } catch (fallbackErr) {
          setError("Gagal memuat berita.");
          console.error(fallbackErr);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBerita();
  }, [query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return articles;

    return articles.filter((a) => {
      const title = (a.title || "").toLowerCase();
      const excerpt = (a.excerpt || "").toLowerCase();
      return title.includes(q) || excerpt.includes(q);
    });
  }, [articles, query]);

  const formatTanggal = (tanggal) => {
    if (!tanggal) return "";
    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-700 font-semibold">Berita & Tips</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Informasi Terbaru</h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Berita seputar pertanian dari NewsAPI. Klik <b>Baca</b> untuk membuka artikel.
          </p>
        </div>

        <div className="w-full md:w-96">
          <label className="sr-only" htmlFor="searchBerita">Cari berita</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-emerald-600">🔎</span>
            <input
              id="searchBerita"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita pertanian..."
              className="w-full rounded-full border border-emerald-200 bg-white py-2 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center">
          <p className="text-sm text-slate-600">Memuat berita...</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl bg-rose-50 border border-rose-200 p-8">
          <p className="text-sm font-semibold text-rose-700">Berita tidak tersedia</p>
          <p className="mt-2 text-sm text-rose-600">{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center">
          <div className="text-4xl">📰</div>
          <h2 className="mt-3 text-lg font-bold text-slate-900">Tidak ada berita yang cocok</h2>
          <p className="mt-2 text-sm text-slate-600">Coba ubah kata kunci pencarian.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((a) => (
            <div
              key={a.id}
              className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-stretch justify-between gap-4">
                <div className="w-36 shrink-0 bg-slate-50">
                  {a.urlToImage ? (
                    <img
                      src={a.urlToImage}
                      alt={a.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-slate-400">
                      🧑‍🌾
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 p-5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold">
                      {a.tag || "Pertanian"}
                    </span>
                    {a.date && (
                      <span className="text-xs text-slate-500 font-semibold">{formatTanggal(a.date)}</span>
                    )}
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">{a.title}</h2>

                  {a.excerpt && (
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">{a.excerpt}</p>
                  )}
                </div>

                <button
                  className="shrink-0 rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition"
                  onClick={() => {
                    if (a.url) {
                      window.open(a.url, "_blank", "noopener,noreferrer");
                    } else {
                      alert("URL artikel tidak tersedia");
                    }
                  }}
                >
                  Baca
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-3xl bg-slate-900 text-slate-200 p-6 border border-slate-800">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-300 font-semibold">Tips singkat</p>
        <p className="mt-2 text-sm leading-6 text-slate-200/90">
          Gunakan informasi terbaru untuk menyusun rencana tanam dan pemupukan yang lebih tepat.
        </p>
      </div>
    </div>
  );
}

export default Berita;

