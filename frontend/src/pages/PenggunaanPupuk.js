import { useEffect, useMemo, useState } from "react";

import { getAllLahan } from "../services/lahanService";
import { getAllPupuk } from "../services/pupukService";
import {
  getAllPenggunaanPupuk,
  createPenggunaanPupuk,
  deletePenggunaanPupuk,
} from "../services/penggunaanPupukService";

function PenggunaanPupuk() {
  const [penggunaan, setPenggunaan] = useState([]);
  const [lahan, setLahan] = useState([]);
  const [pupuk, setPupuk] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    id_lahan: "",
    id_pupuk: "",
    tanggal_penggunaan: "",
    jumlah: "",
    satuan: "kg",
    petugas: "",
    keterangan: "",
  });

  useEffect(() => {
    fetchPenggunaan();
    fetchLahan();
    fetchPupuk();
  }, []);

  const fetchPenggunaan = async () => {
    try {
      const response = await getAllPenggunaanPupuk();
      setPenggunaan(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchLahan = async () => {
    try {
      const response = await getAllLahan();
      setLahan(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPupuk = async () => {
    try {
      const response = await getAllPupuk();
      setPupuk(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setFormData({
      id_lahan: "",
      id_pupuk: "",
      tanggal_penggunaan: "",
      jumlah: "",
      satuan: "kg",
      petugas: "",
      keterangan: "",
    });
  };

  const formatNumber = (value) => {
    if (value === null || value === undefined || value === "") return "";
    const number = Number(value);
    if (Number.isNaN(number)) return String(value);
    return String(number).replace(/\.0+$/, "");
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("id-ID");
  };

  const selectedPupuk = useMemo(() => {
    const id = Number(formData.id_pupuk);
    if (!id) return undefined;
    return pupuk.find((p) => p.id_pupuk === id);
  }, [formData.id_pupuk, pupuk]);

  const handleSubmit = async () => {
    if (!formData.id_lahan) {
      alert("Silakan pilih lahan");
      return;
    }

    if (!formData.id_pupuk) {
      alert("Silakan pilih pupuk");
      return;
    }

    if (!formData.tanggal_penggunaan) {
      alert("Silakan pilih tanggal penggunaan");
      return;
    }

    if (!formData.jumlah || Number(formData.jumlah) <= 0) {
      alert("Masukkan jumlah penggunaan yang valid");
      return;
    }

    if (
      selectedPupuk &&
      Number(formData.jumlah) > Number(selectedPupuk.stok_saat_ini)
    ) {
      alert("Stok pupuk tidak mencukupi");
      return;
    }

    try {
      const payload = {
        id_lahan: Number(formData.id_lahan),
        id_pupuk: Number(formData.id_pupuk),
        tanggal_penggunaan: formData.tanggal_penggunaan,
        jumlah: Number(formData.jumlah),
        satuan: formData.satuan,
        petugas: formData.petugas,
        keterangan: formData.keterangan,
      };

      await createPenggunaanPupuk(payload);
      alert("Data penggunaan pupuk berhasil ditambahkan");
      setShowModal(false);
      resetForm();
      fetchPenggunaan();
    } catch (error) {
      console.error("Save error", error.response || error.message || error);
      alert("Gagal menyimpan data penggunaan pupuk");
    }
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus data ini?");
    if (!konfirmasi) return;

    try {
      await deletePenggunaanPupuk(id);
      alert("Data berhasil dihapus");
      fetchPenggunaan();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus");
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Penggunaan Pupuk</h1>
          <p className="mt-2 text-sm text-slate-600">Catat penggunaan pupuk pada lahan.</p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="rounded-full bg-emerald-600 text-white px-5 py-2.5 text-sm font-semibold shadow-sm shadow-emerald-200/60 transition hover:bg-emerald-700"
        >
          Tambah Penggunaan
        </button>
      </div>

      <div className="bg-white shadow rounded-3xl p-6 overflow-x-auto border border-slate-200">
        <table className="w-full table-auto text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-emerald-50 to-emerald-100/40 text-sm font-semibold text-slate-700">
              <th className="px-4 py-3 border-b border-slate-200">Tanggal</th>
              <th className="px-4 py-3 border-b border-slate-200">Lahan</th>
              <th className="px-4 py-3 border-b border-slate-200">Pupuk</th>
              <th className="px-4 py-3 border-b border-slate-200">Jumlah</th>
              <th className="px-4 py-3 border-b border-slate-200">Petugas</th>
              <th className="px-4 py-3 border-b border-slate-200">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {penggunaan.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-8 text-center text-slate-500"
                  colSpan={6}
                >
                  Belum ada data penggunaan pupuk
                </td>
              </tr>
            ) : (
              penggunaan.map((item) => (
                <tr
                  key={item.id_penggunaan}
                  className="border-b border-slate-200 hover:bg-slate-50 transition bg-white"
                >
                  <td className="px-4 py-3 text-sm text-slate-700">{formatDate(item.tanggal_penggunaan)}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.nama_lahan}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.nama_pupuk}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {formatNumber(item.jumlah)} {item.satuan}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.petugas}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    <button
                      onClick={() => handleDelete(item.id_penggunaan)}
                      className="inline-flex items-center rounded-full bg-red-600 px-3 py-1.5 text-white text-xs font-semibold shadow-sm transition hover:bg-red-700"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-2xl border border-slate-200 shadow-xl shadow-slate-200/70">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-2xl font-bold text-slate-900">Tambah Penggunaan Pupuk</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-500 hover:text-slate-900"
              >
                Tutup
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <select
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.id_lahan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    id_lahan: e.target.value,
                  })
                }
              >
                <option value="">Pilih Lahan</option>
                {lahan.map((item) => (
                  <option key={item.id_lahan} value={item.id_lahan}>
                    {item.nama_lahan}
                  </option>
                ))}
              </select>

              <select
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.id_pupuk}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    id_pupuk: e.target.value,
                  })
                }
              >
                <option value="">Pilih Pupuk</option>
                {pupuk.map((item) => (
                  <option key={item.id_pupuk} value={item.id_pupuk}>
                    {item.nama_pupuk} - {formatNumber(item.stok_saat_ini)} {item.satuan}
                  </option>
                ))}
              </select>

              {selectedPupuk && (
                <div className="col-span-2 text-sm text-slate-600">
                  Stok tersedia: {formatNumber(selectedPupuk.stok_saat_ini)} {selectedPupuk.satuan}
                </div>
              )}

              <input
                type="date"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.tanggal_penggunaan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tanggal_penggunaan: e.target.value,
                  })
                }
              />

              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Jumlah"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.jumlah}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    jumlah: e.target.value.replace(/\D/g, ""),
                  })
                }
              />

              <select
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.satuan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    satuan: e.target.value,
                  })
                }
              >
                <option value="kg">Kg</option>
                <option value="liter">Liter</option>
                <option value="karung">Karung</option>
              </select>

              <input
                type="text"
                placeholder="Petugas"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.petugas}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    petugas: e.target.value,
                  })
                }
              />

              <textarea
                placeholder="Keterangan"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 col-span-2"
                rows={3}
                value={formData.keterangan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    keterangan: e.target.value,
                  })
                }
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 border border-slate-200 transition hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 shadow-sm shadow-emerald-200/60"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PenggunaanPupuk;

