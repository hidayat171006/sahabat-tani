import { useEffect, useState } from "react";
import axios from "axios";

function Jadwal() {
  const [jadwal, setJadwal] = useState([]);

  useEffect(() => {
    fetchJadwal();
  }, []);

  const fetchJadwal = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/jadwal");
      setJadwal(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const formatTanggal = (tanggal) => {
    if (!tanggal) return "-";
    return new Date(tanggal).toLocaleDateString("id-ID");
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">📅 Jadwal Tanam & Panen</h1>
          <p className="mt-2 text-sm text-slate-600">Pantau jadwal kegiatan berdasarkan lahan.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {jadwal.map((item) => (
          <div
            key={item.id_lahan}
            className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition p-6"
          >
            <div className="flex justify-between items-start gap-4">
              <h2 className="text-xl font-bold text-emerald-700">🌱 {item.nama_lahan}</h2>
              <span className="inline-flex items-center rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold border border-emerald-100">
                {item.status}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-slate-700">
              <p className="text-sm">
                🌾 Tanaman : <b className="font-semibold"> {item.jenis_tanaman}</b>
              </p>
              <p className="text-sm">
                🌱 Varietas : <b className="font-semibold"> {item.varietas}</b>
              </p>
              <p className="text-sm">
                📌 Tanggal Tanam : <b className="font-semibold"> {formatTanggal(item.tanggal_tanam)}</b>
              </p>
              <p className="text-sm">
                🌾 Perkiraan Panen : <b className="font-semibold"> {formatTanggal(item.perkiraan_panen)}</b>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jadwal;

