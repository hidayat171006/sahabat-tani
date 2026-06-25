import axios from "axios";

const API_URL = "http://localhost:5000/api/berita";

// Backend DB (opsional fallback)
export const getAllBerita = () => axios.get(API_URL);

// NewsAPI (otomatis update)
// Catatan: sebaiknya apiKey disimpan di backend, tapi sesuai permintaan kamu key dipakai langsung dari frontend.
export const getNewsFromNewsApi = ({ apiKey, query }) => {
  const url = "https://newsapi.org/v2/everything";

  return axios.get(url, {
    params: {
      q: query || "pertanian",
      language: "id",
      pageSize: 20,
      sortBy: "publishedAt",
      apiKey,
    },
  });
};


