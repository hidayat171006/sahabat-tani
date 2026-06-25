import { useEffect, useState } from "react";
import axios from "axios";

function WeatherCard() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getWeather();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
      if (!API_KEY) {
        throw new Error("Missing weather API key");
      }

      const lat = -8.5833;
      const lon = 116.0833;

      // pakai lang=id agar lebih konsisten dengan halaman Cuaca
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=id&appid=${API_KEY}`;

      const res = await axios.get(url);
      setWeather(res.data);
    } catch (err) {
      console.error(err);
      setError("Tidak dapat memuat data cuaca saat ini.");
    } finally {
      setLoading(false);
    }
  };


  const getWeatherPhrase = (description) => {
    const text = description.toLowerCase();
    if (text.includes("hujan")) return "Bawa payung saat keluar lapangan.";
    if (text.includes("berawan")) return "Cuaca lembut, cocok untuk pemantauan.";
    if (text.includes("cerah") || text.includes("matahari")) return "Hari ini cerah dan produktif.";
    if (text.includes("awan")) return "Sedikit mendung, tetap siapkan perlindungan.";
    return "Pantau data cuaca untuk perencanaan lebih baik.";
  };

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Memuat data cuaca...</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
        <p className="text-sm font-semibold text-rose-700">Cuaca tidak tersedia</p>
        <p className="mt-2 text-sm text-rose-600">{error ?? "Coba muat ulang halaman atau periksa koneksi jaringan."}</p>
      </div>
    );
  }

  const iconCode = weather.weather?.[0]?.icon;
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@4x.png`
    : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 px-6 py-5 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">Kondisi Cuaca Terkini</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Location & Weather Phrase */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-slate-900">{weather.name}</h3>
          <p className="mt-2 text-sm text-slate-600">{getWeatherPhrase(weather.weather[0].description)}</p>
        </div>

        {/* Temperature & Icon */}
        <div className="mb-8 flex items-center justify-between rounded-xl bg-emerald-50 p-6">
          <div className="flex items-center gap-4">
            {iconUrl && (
              <img src={iconUrl} alt={weather.weather[0].description} className="h-20 w-20" />
            )}
            <div>
              <p className="text-5xl font-bold text-slate-900">{Math.round(weather.main.temp)}°</p>
              <p className="mt-1 text-xs text-slate-500 uppercase tracking-[0.1em]">
                Terasa {Math.round(weather.main.feels_like)}°C
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-slate-700 capitalize">
              {weather.weather[0].description}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              {new Date(weather.dt * 1000).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-600">💧 Kelembapan</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{weather.main.humidity}%</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-600">💨 Angin</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{weather.wind.speed}</p>
            <p className="text-xs text-slate-500">m/s</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-600">🔽 Tekanan</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{weather.main.pressure}</p>
            <p className="text-xs text-slate-500">hPa</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-600">☁️ Awan</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{weather.clouds?.all ?? 0}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
