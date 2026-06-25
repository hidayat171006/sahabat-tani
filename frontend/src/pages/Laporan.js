import { useEffect, useState } from "react";

import { getLaporan } from "../services/laporanService";

function Laporan() {
  const [laporan, setLaporan] = useState({
    total_lahan: 0,
    total_panen: 0,
    total_produksi: 0,
    total_pendapatan: 0,
    panen: [],
    penggunaan_pupuk: [],
  });

  useEffect(() => {
    fetchLaporan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchLaporan = async () => {
    try {
      const response = await getLaporan();
      setLaporan({
        ...response.data,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleDateString("id-ID");
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">📑 Laporan Pertanian</h1>

        <div className="flex gap-3">
          <button className="bg-red-600 text-white px-5 py-2 rounded-xl hover:opacity-95 transition">
            📄 PDF
          </button>
          <button className="bg-green-600 text-white px-5 py-2 rounded-xl hover:opacity-95 transition">
            📊 Excel
          </button>
        </div>
      </div>

      {/* STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">Total Lahan</p>
          <h2 className="text-3xl font-bold text-green-600 mt-3">{laporan.total_lahan}</h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">Total Panen</p>
          <h2 className="text-3xl font-bold text-blue-600 mt-3">{laporan.total_panen}</h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">Produksi</p>
          <h2 className="text-3xl font-bold text-orange-600 mt-3">{laporan.total_produksi} Kg</h2>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-500 text-sm">Pendapatan</p>
          <h2 className="text-3xl font-bold text-purple-600 mt-3">
            Rp {Number(laporan.total_pendapatan).toLocaleString("id-ID")}
          </h2>
        </div>
      </div>

      {/* PANEN */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-5">🌾 Detail Hasil Panen</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Lahan</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Tanggal</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Hasil</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Harga Jual</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Pendapatan</th>
              </tr>
            </thead>

            <tbody>
              {laporan.panen?.length ? (
                laporan.panen.map((item) => (
                  <tr
                    key={item.id_panen}
                    className="border-b last:border-b-0 hover:bg-gray-50 transition"
                  >
                    <td className="p-3 text-sm text-gray-800">{item.nama_lahan}</td>
                    <td className="p-3 text-sm text-gray-800">{formatTanggal(item.tanggal_panen)}</td>
                    <td className="p-3 text-sm text-gray-800">
                      {item.hasil_panen} {item.satuan}
                    </td>
                    <td className="p-3 text-sm text-gray-800">
                      Rp {Number(item.harga_jual).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 text-sm text-gray-800">
                      Rp {Number(item.pendapatan).toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-sm text-gray-500">
                    Belum ada data panen
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* PUPUK */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <h2 className="text-xl font-bold mb-5">🧪 Penggunaan Pupuk</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Tanggal</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Lahan</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Pupuk</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Jumlah</th>
                <th className="p-3 text-left text-xs font-semibold text-gray-600">Petugas</th>
              </tr>
            </thead>

            <tbody>
              {laporan.penggunaan_pupuk?.length ? (
                laporan.penggunaan_pupuk.map((item) => (
                  <tr
                    key={item.id_penggunaan}
                    className="border-b last:border-b-0 hover:bg-gray-50 transition"
                  >
                    <td className="p-3 text-sm text-gray-800">
                      {formatTanggal(item.tanggal_penggunaan)}
                    </td>
                    <td className="p-3 text-sm text-gray-800">{item.nama_lahan}</td>
                    <td className="p-3 text-sm text-gray-800">{item.nama_pupuk}</td>
                    <td className="p-3 text-sm text-gray-800">
                      {Number(item.jumlah).toLocaleString("id-ID", {
                        maximumFractionDigits: 2,
                        minimumFractionDigits: 0,
                      })}{" "}
                      {item.satuan}
                    </td>
                    <td className="p-3 text-sm text-gray-800">{item.petugas}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-sm text-gray-500">
                    Belum ada data penggunaan pupuk
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ANALISIS */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">📈 Analisis Keuntungan</h2>

        <div className="grid md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-emerald-50 p-5">
            <p className="text-gray-600">Pendapatan</p>
            <h3 className="text-2xl font-bold text-green-600">
              Rp {Number(laporan.total_pendapatan || 0).toLocaleString("id-ID")}
            </h3>
          </div>

          <div className="rounded-2xl bg-red-50 p-5">
            <p className="text-gray-600">Biaya Pupuk</p>
            <h3 className="text-2xl font-bold text-red-600">
              Rp {Number(laporan.biaya_pupuk || 0).toLocaleString("id-ID")}
            </h3>
          </div>

          <div className="rounded-2xl bg-blue-50 p-5">
            <p className="text-gray-600">Keuntungan Bersih</p>
            <h3 className="text-2xl font-bold text-blue-600">
              Rp{" "}
              {(
                Number(laporan.total_pendapatan || 0) -
                Number(laporan.biaya_pupuk || 0)
              ).toLocaleString("id-ID")}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Laporan;

