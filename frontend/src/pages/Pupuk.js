import { useEffect, useState } from "react";

import {
  getAllPupuk,
  createPupuk,
  updatePupuk,
  deletePupuk,
} from "../services/pupukService";

function Pupuk() {
  const [pupuk, setPupuk] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    nama_pupuk: "",
    jenis_pupuk: "",
    stok_awal: "",
    stok_saat_ini: "",
    satuan: "kg",
    harga: "",
    keterangan: "",
  });

  useEffect(() => {
    fetchPupuk();
  }, []);

  const fetchPupuk = async () => {
    try {
      const response = await getAllPupuk();
      setPupuk(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const formatStockValue = (value) => {
    if (value === null || value === undefined || value === "") return "";
    const numberValue = Number(value);
    if (Number.isNaN(numberValue)) return value;
    return Math.trunc(numberValue).toString();
  };

  const handleEdit = (item) => {
    setEditId(item.id_pupuk);
    setFormData({
      nama_pupuk: item.nama_pupuk,
      jenis_pupuk: item.jenis_pupuk,
      stok_awal: item.stok_awal,
      stok_saat_ini: item.stok_saat_ini,
      satuan: item.satuan,
      harga: item.harga || "",
      keterangan: item.keterangan || "",
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditId(null);
    setFormData({
      nama_pupuk: "",
      jenis_pupuk: "",
      stok_awal: "",
      stok_saat_ini: "",
      satuan: "kg",
      harga: "",
      keterangan: "",
    });
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus pupuk ini?");
    if (!konfirmasi) return;

    try {
      await deletePupuk(id);
      alert("Data berhasil dihapus");
      fetchPupuk();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus");
    }
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        ...formData,
        stok_awal: Number(formData.stok_awal) || 0,
        stok_saat_ini: Number(formData.stok_saat_ini) || 0,
        harga: Number(formData.harga) || 0,
      };

      if (editId) {
        await updatePupuk(editId, payload);
        alert("Data pupuk berhasil diupdate");
      } else {
        await createPupuk(payload);
        alert("Data pupuk berhasil ditambahkan");
      }

      fetchPupuk();
      setShowModal(false);
      setEditId(null);
      setFormData({
        nama_pupuk: "",
        jenis_pupuk: "",
        stok_awal: "",
        stok_saat_ini: "",
        satuan: "kg",
        keterangan: "",
        harga: "",
      });
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan");
    }
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Manajemen Pupuk</h1>
          <p className="mt-2 text-sm text-slate-600">
            Kelola stok, harga, dan informasi pupuk.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="rounded-full bg-emerald-600 text-white px-5 py-2.5 text-sm font-semibold shadow-sm shadow-emerald-200/60 transition hover:bg-emerald-700"
        >
          Tambah Pupuk
        </button>
      </div>

      <div className="bg-white shadow rounded-3xl p-6 overflow-x-auto border border-slate-200">
        <table className="w-full table-auto text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-emerald-50 to-emerald-100/40 text-sm font-semibold text-slate-700">
              <th className="px-4 py-3 border-b border-slate-200">ID</th>
              <th className="px-4 py-3 border-b border-slate-200">Nama Pupuk</th>
              <th className="px-4 py-3 border-b border-slate-200">Jenis</th>
              <th className="px-4 py-3 border-b border-slate-200">Stok Awal</th>
              <th className="px-4 py-3 border-b border-slate-200">Stok Saat Ini</th>
              <th className="px-4 py-3 border-b border-slate-200">Satuan</th>
              <th className="px-4 py-3 border-b border-slate-200">Harga</th>
              <th className="px-4 py-3 border-b border-slate-200 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pupuk.length === 0 ? (
              <tr>
                <td className="px-4 py-8 text-center text-slate-500" colSpan={7}>
                  Belum ada data pupuk
                </td>
              </tr>
            ) : (
              pupuk.map((item) => (
                <tr
                  key={item.id_pupuk}
                  className="border-b border-slate-200 bg-white hover:bg-slate-50 transition"
                >
                  <td className="px-4 py-3 text-sm text-slate-700">{item.id_pupuk}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.nama_pupuk}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.jenis_pupuk}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{formatStockValue(item.stok_awal)}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{formatStockValue(item.stok_saat_ini)}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">{item.satuan}</td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    Rp {Number(item.harga || 0).toLocaleString("id-ID")}
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-slate-700 space-x-2 whitespace-nowrap">
                    <button
                      className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1.5 text-white text-xs font-semibold shadow-sm transition hover:bg-blue-700"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="inline-flex items-center rounded-full bg-red-600 px-3 py-1.5 text-white text-xs font-semibold shadow-sm transition hover:bg-red-700"
                      onClick={() => handleDelete(item.id_pupuk)}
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
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold text-slate-900">
                {editId ? "Edit Pupuk" : "Tambah Pupuk"}
              </h2>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                UI Mode
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nama Pupuk"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.nama_pupuk}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nama_pupuk: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Jenis Pupuk"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.jenis_pupuk}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    jenis_pupuk: e.target.value,
                  })
                }
              />

              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                min="0"
                placeholder="Stok Awal"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.stok_awal}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stok_awal: e.target.value.replace(/\D/g, ""),
                  })
                }
              />

              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                min="0"
                placeholder="Stok Saat Ini"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.stok_saat_ini}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stok_saat_ini: e.target.value.replace(/\D/g, ""),
                  })
                }
              />

              <input
                type="number"
                placeholder="Harga"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.harga}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    harga: e.target.value,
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
            </div>

            <div className="mt-6 flex justify-end gap-3">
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

export default Pupuk;

