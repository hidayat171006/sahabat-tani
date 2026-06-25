import axios from "axios";

const NEWS_API_BASE = "https://newsapi.org/v2";

// docs: https://newsapi.org/docs
export const fetchNewsArticles = async ({
  apiKey,
  query,
  language = "id",
  pageSize = 20,
} = {}) => {
  if (!apiKey) throw new Error("Missing NewsAPI key");

  const url = `${NEWS_API_BASE}/everything`;

  const res = await axios.get(url, {
    params: {
      q: query || "pertanian",
      language,
      pageSize,
      sortBy: "publishedAt",
      apiKey,
    },
  });

  return res.data?.articles || [];
};

