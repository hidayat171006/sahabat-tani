import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import { getAllLahan } from "../services/lahanService";

function Cuaca() {
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // dropdown wilayah (sumber dari tabel lahan)
  const [kecamatan, setKecamatan] = useState("");
  const [desa, setDesa] = useState("");

  const [lahan, setLahan] = useState([]);

  useEffect(() => {
    const init = async () => {
      try {
        const res = await getAllLahan();
        setLahan(res.data || []);
      } catch (e) {
        console.error(e);
      }
    };
    init();
  }, []);

  const wilayahTerpilih = useMemo(() => {
    const kec = kecamatan ? kecamatan : null;
    const des = desa ? desa : null;

    if (des && kec) return `${des}, ${kec}`;
    if (kec) return kec;

    return "Gerung, Lombok Barat";
  }, [kecamatan, desa]);

  useEffect(() => {
    if (!process.env.REACT_APP_WEATHER_API_KEY) return;
    if (!wilayahTerpilih) return;

    if (
      wilayahTerpilih === "Gerung, Lombok Barat" &&
      !kecamatan &&
      !desa
    ) {
      getWeather("Gerung, Lombok Barat");
      return;
    }

    getWeather(wilayahTerpilih);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wilayahTerpilih, kecamatan, desa]);

  const getWeather = async (lokasiQuery) => {
    setLoading(true);
    setError(null);

    try {
      const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
      if (!apiKey) {
        throw new Error(
          "OpenWeather API key tidak ditemukan. Periksa .env dan restart React."
        );
      }

      const query = encodeURIComponent(lokasiQuery);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${apiKey}&units=metric&lang=id`;
      const response = await axios.get(url);

      setWeather({
        city: lokasiQuery,
        temp: response.data.main.temp,
        humidity: response.data.main.humidity,
        wind: response.data.wind.speed,
        pressure: response.data.main.pressure,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon,
      });
    } catch (error) {
      console.error(error);
      setError(error.message || "Gagal memuat data cuaca.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">🌦️ Informasi Cuaca</h1>

      <p className="text-sm text-slate-600 mb-6">
        Pilih kecamatan dan desa dari lahan kamu untuk menampilkan cuaca yang lebih sesuai.
      </p>

      {loading && (
        <div className="bg-white p-6 rounded-xl shadow text-slate-600">
          Memuat data cuaca...
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl shadow">
          <p className="font-semibold">Terjadi kesalahan:</p>
          <p>{error}</p>
        </div>
      )}

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-sm font-semibold text-slate-800 mb-3">Pilih Lokasi Lahan</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Kabupaten/Kecamatan
            </label>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
              value={kecamatan}
              onChange={(e) => setKecamatan(e.target.value)}
            >
              <option value="">(Semua)</option>
              {[...new Set(lahan.map((x) => x.kecamatan).filter(Boolean))].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Desa</label>
            <select
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
              value={desa}
              onChange={(e) => setDesa(e.target.value)}
            >
              <option value="">(Semua)</option>
              {[...new Set(lahan.map((x) => x.desa).filter(Boolean))].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              className="w-full rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 shadow-sm shadow-emerald-200/60"
              onClick={() => getWeather(wilayahTerpilih)}
              disabled={!wilayahTerpilih}
            >
              Tampilkan Cuaca
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-3">
          Dipilih otomatis: <span className="font-medium text-slate-700">{wilayahTerpilih}</span>
        </p>
      </div>

      {weather && !loading && !error && (
        <div className="bg-white p-6 rounded-xl shadow-lg mt-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">📍 {weather.city}</h2>
              <p className="text-sm text-slate-500 capitalize mt-2">
                {weather.description}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                alt={weather.description}
                className="h-24 w-24"
              />
              <div className="text-right">
                <p className="text-5xl font-bold text-blue-600">{weather.temp}°C</p>
                <p className="text-sm text-slate-500">Cuaca saat ini</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 text-slate-700">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-600">Kelembapan</p>
              <p className="mt-2 text-lg font-semibold">{weather.humidity}%</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-600">Angin</p>
              <p className="mt-2 text-lg font-semibold">{weather.wind} m/s</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-600">Tekanan</p>
              <p className="mt-2 text-lg font-semibold">{weather.pressure} hPa</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl bg-slate-950 p-6 text-white shadow-inner">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300 mb-3">
              Rekomendasi Hari Ini
            </p>
            <p className="text-lg">
              {weather.temp > 32
                ? "Suhu sangat panas. Tingkatkan frekuensi penyiraman tanaman."
                : weather.humidity > 85
                ? "Kelembapan tinggi. Waspadai jamur dan penyakit tanaman."
                : "Cuaca cukup baik untuk pemupukan dan pemeliharaan tanaman."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cuaca;

