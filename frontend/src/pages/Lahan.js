import { useEffect, useState } from "react";

import {
  getAllLahan,
  createLahan,
  updateLahan,
  deleteLahan,
} from "../services/lahanService";

function Lahan() {
  const [lahan, setLahan] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    id_user: 1,
    nama_lahan: "",
    luas_lahan: "",
    satuan_luas: "ha",
    lokasi: "",
    jenis_tanaman: "",
    varietas: "",
    tanggal_tanam: "",
    umur_panen: "",
    perkiraan_panen: "",
    status: "Persiapan",
    keterangan: "",
  });

  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchLahan();
  }, []);

  const fetchLahan = async () => {
    try {
      const response = await getAllLahan();
      setLahan(response.data);
    } catch (error) {
      console.error("Error mengambil data:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await updateLahan(selectedId, formData);
        alert("Data berhasil diupdate");
      } else {
        await createLahan(formData);
        alert("Data berhasil ditambahkan");
      }

      await fetchLahan();

      setShowModal(false);
      setIsEdit(false);
      setSelectedId(null);
      setFormData({
        id_user: 1,
        nama_lahan: "",
        luas_lahan: "",
        satuan_luas: "ha",
        lokasi: "",
        jenis_tanaman: "",
        varietas: "",
        tanggal_tanam: "",
        umur_panen: "",
        perkiraan_panen: "",
        status: "Persiapan",
        keterangan: "",
      });
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan");
    }
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus data ini?");
    if (!konfirmasi) return;

    try {
      await deleteLahan(id);
      alert("Data berhasil dihapus");
      await fetchLahan();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus data");
    }
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setSelectedId(item.id_lahan);

    setFormData({
      id_user: item.id_user,
      nama_lahan: item.nama_lahan,
      luas_lahan: item.luas_lahan,
      satuan_luas: item.satuan_luas,
      lokasi: item.lokasi,
      jenis_tanaman: item.jenis_tanaman,
      varietas: item.varietas,
      tanggal_tanam: item.tanggal_tanam
        ? item.tanggal_tanam.split("T")[0]
        : "",
      umur_panen: item.umur_panen || "",
      perkiraan_panen: item.perkiraan_panen
        ? item.perkiraan_panen.split("T")[0]
        : "",
      status: item.status,
      keterangan: item.keterangan || "",
    });

    setShowModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Manajemen Lahan</h1>
          <p className="mt-2 text-sm text-slate-600">
            Kelola detail lahan dan status penanaman.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-full bg-emerald-600 text-white px-5 py-2.5 text-sm font-semibold shadow-sm shadow-emerald-200/60 transition hover:bg-emerald-700"
        >
          + Tambah Lahan
        </button>
      </div>

      <div className="bg-white shadow rounded-3xl p-6 overflow-x-auto border border-slate-200">
        <table className="w-full table-auto text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-emerald-50 to-emerald-100/40 text-sm font-semibold text-slate-700">
              <th className="px-4 py-3 border-b border-slate-200">ID</th>
              <th className="px-4 py-3 border-b border-slate-200">Nama Lahan</th>
              <th className="px-4 py-3 border-b border-slate-200">Jenis Tanaman</th>
              <th className="px-4 py-3 border-b border-slate-200">Varietas</th>
              <th className="px-4 py-3 border-b border-slate-200">Luas</th>
              <th className="px-4 py-3 border-b border-slate-200">Status</th>
              <th className="px-4 py-3 border-b border-slate-200">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {lahan.map((item) => (
              <tr
                key={item.id_lahan}
                className="border-b border-slate-200 hover:bg-slate-50 transition bg-white"
              >
                <td className="px-4 py-3 text-sm text-slate-700">{item.id_lahan}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{item.nama_lahan}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{item.jenis_tanaman}</td>
                <td className="px-4 py-3 text-sm text-slate-700">{item.varietas}</td>
                <td className="px-4 py-3 text-sm text-slate-700">
                  {parseFloat(item.luas_lahan)} {item.satuan_luas}
                </td>
                <td className="px-4 py-3 text-sm text-slate-700">{item.status}</td>
                <td className="px-4 py-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1.5 text-white text-xs font-semibold shadow-sm transition hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id_lahan)}
                      className="inline-flex items-center rounded-full bg-red-600 px-3 py-1.5 text-white text-xs font-semibold shadow-sm transition hover:bg-red-700"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-2xl border border-slate-200 shadow-xl shadow-slate-200/70">
            <h2 className="text-2xl font-bold mb-4 text-slate-900">Tambah Lahan</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Nama Lahan"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.nama_lahan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    nama_lahan: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Varietas"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.varietas}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    varietas: e.target.value,
                  })
                }
              />

              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]+([.,][0-9]+)?"
                placeholder="Masukkan luas"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 w-full"
                value={formData.luas_lahan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    luas_lahan: e.target.value,
                  })
                }
              />

              <input
                type="date"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.tanggal_tanam}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tanggal_tanam: e.target.value,
                  })
                }
              />

              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]+([.,][0-9]+)?"
                placeholder="Umur Panen (hari)"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.umur_panen}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    umur_panen: e.target.value,
                  })
                }
              />

              <select
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100 w-full"
                value={formData.satuan_luas}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    satuan_luas: e.target.value,
                  })
                }
              >
                <option value="ha">Hektar (Ha)</option>
                <option value="m2">Meter Persegi (m²)</option>
              </select>

              <input
                type="text"
                placeholder="Lokasi"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.lokasi}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    lokasi: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Jenis Tanaman"
                className="border border-slate-200 p-2.5 rounded-xl text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                value={formData.jenis_tanaman}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    jenis_tanaman: e.target.value,
                  })
                }
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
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

export default Lahan;

