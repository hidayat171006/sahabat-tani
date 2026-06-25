import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import WeatherCard from "../components/WeatherCard";
import {
  getDashboardStats,
  getGrafikPanen,
  getGrafikPenggunaanPupuk,
} from "../services/dashboardService";
import ReminderCard from "../components/ReminderCard";

function Dashboard() {
  const [stats, setStats] = useState({
    total_lahan: 0,
    total_panen: 0,
    total_produksi: 0,
    total_pendapatan: 0,
    lahan_aktif: 0,
  });

  const [grafikPanen, setGrafikPanen] = useState([]);
  const [grafikPupuk, setGrafikPupuk] = useState([]);

  const ambilDataDashboard = async () => {
    try {
      await fetchStats();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    ambilDataDashboard();
    fetchGrafikPanen();
    fetchGrafikPupuk();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGrafikPanen = async () => {
    try {
      const response = await getGrafikPanen();

      const namaBulan = [
        "",
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ];

      const data = (response.data || []).map((item) => ({
        bulan: namaBulan[item.bulan] ?? "-",
        panen: Number(item.total_panen ?? 0),
      }));

      setGrafikPanen(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchGrafikPupuk = async () => {
    try {
      const response = await getGrafikPenggunaanPupuk();

      const namaBulan = [
        "",
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "Mei",
        "Jun",
        "Jul",
        "Agu",
        "Sep",
        "Okt",
        "Nov",
        "Des",
      ];

      const data = (response.data || []).map((item) => ({
        bulan: namaBulan[item.bulan] ?? "-",
        penggunaan: Number(item.total_penggunaan ?? 0),
      }));

      setGrafikPupuk(data);
    } catch (error) {
      console.error(error);
    }
  };

  const formatProduction = (kgValue) => {
    const kg = Number(kgValue) || 0;
    if (kg >= 1000) {
      return `${(kg / 1000).toLocaleString("id-ID", { maximumFractionDigits: 2 })} ton`;
    }
    return `${kg.toLocaleString("id-ID")} kg`;
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.15em] text-slate-500">
            Ringkasan Kinerja
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Dashboard Sahabat Tani
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Pantau kinerja lahan, panen, produksi, dan pendapatan dengan cepat.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={ambilDataDashboard}
            className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold hover:bg-gray-100 transition"
          >
            Refresh
          </button>

          <Link
            to="/laporan"
            className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition"
          >
            Lihat Laporan
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                Total Lahan
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{stats.total_lahan}</p>
              <p className="mt-2 text-xs text-slate-500">Lahan aktif &amp; terdaftar</p>
            </div>
            <div className="rounded-xl bg-emerald-100 p-2.5 text-lg text-emerald-700">🌱</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                Total Panen
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{stats.total_panen}</p>
              <p className="mt-2 text-xs text-slate-500">Kejadian panen tercatat</p>
            </div>
            <div className="rounded-xl bg-emerald-100 p-2.5 text-lg text-emerald-700">🌾</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                Produksi
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{formatProduction(stats.total_produksi)}</p>
              <p className="mt-2 text-xs text-slate-500">Hasil panen satuan berat</p>
            </div>
            <div className="rounded-xl bg-emerald-100 p-2.5 text-lg text-emerald-700">📦</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                Pendapatan
              </p>
              <p className="mt-4 text-2xl font-bold text-slate-900">
                Rp {Number(stats.total_pendapatan).toLocaleString("id-ID")}
              </p>
              <p className="mt-2 text-xs text-slate-500">Perkiraan nilai pemasukan</p>
            </div>
            <div className="rounded-xl bg-emerald-100 p-2.5 text-lg text-emerald-700">💰</div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                Lahan Aktif
              </p>
              <p className="mt-4 text-3xl font-bold text-slate-900">{stats.lahan_aktif}</p>
              <p className="mt-2 text-xs text-slate-500">Sedang dipantau &amp; digunakan</p>
            </div>
            <div className="rounded-xl bg-emerald-100 p-2.5 text-lg text-emerald-700">✅</div>
          </div>
        </div>
      </div>

      <WeatherCard />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                📈 Grafik Panen Bulanan
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">Performa Panen</h2>
            </div>
          </div>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={grafikPanen}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="bulan" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => value.toLocaleString("id-ID")} />
                <Line type="monotone" dataKey="panen" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                🧪 Penggunaan Pupuk
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">Grafik Pupuk Bulanan</h2>
            </div>
          </div>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={grafikPupuk}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="bulan" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => value.toLocaleString("id-ID")} />
                <Line type="monotone" dataKey="penggunaan" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-semibold text-slate-900">Catatan Cepat</h2>
          <div className="mt-6 space-y-4 text-slate-700">
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-700">Cek stok pupuk secara rutin.</p>
              <p className="mt-1 text-sm text-slate-600">Pastikan tidak terjadi kekurangan saat musim tanam.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-700">Perbarui data panen harian.</p>
              <p className="mt-1 text-sm text-slate-600">Data yang segar meningkatkan akurasi laporan.</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-700">Pantau lahan yang aktif.</p>
              <p className="mt-1 text-sm text-slate-600">Lahan aktif membawa produksi lebih stabil.</p>
            </div>
            <ReminderCard />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

