import { useEffect, useState } from "react";

import {
  createPanen,
  deletePanen,
  getAllPanen,
  updatePanen,
} from "../services/panenService";
import { getAllLahan } from "../services/lahanService";

function Panen() {
  const [panen, setPanen] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [lahan, setLahan] = useState([]);

  const [formData, setFormData] = useState({
    id_lahan: "",
    tanggal_panen: "",
    hasil_panen: "",
    satuan: "kg",
    harga_jual: "",
    keterangan: "",
  });

  const parseNumber = (value) => {
    if (!value) return 0;
    const normalized = value.toString().replace(",", ".").replace(/[^0-9.]/g, "");
    const parsed = parseFloat(normalized);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const convertToKg = (value, satuan) => {
    const amount = parseNumber(value);
    if (satuan === "ton") return amount * 1000;
    return amount;
  };

  const pendapatan =
    convertToKg(formData.hasil_panen, formData.satuan) *
    parseNumber(formData.harga_jual);

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("id-ID");
  };

  useEffect(() => {
    fetchPanen();
    fetchLahan();
  }, []);

  const fetchPanen = async () => {
    try {
      const response = await getAllPanen();
      setPanen(response.data);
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

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await updatePanen(selectedId, {
          ...formData,
          pendapatan,
        });
        alert("Data berhasil diupdate");
      } else {
        await createPanen({
          ...formData,
          pendapatan,
        });
        alert("Data berhasil ditambahkan");
      }

      await fetchPanen();
      setShowModal(false);
      setIsEdit(false);
      setSelectedId(null);
      setFormData({
        id_lahan: "",
        tanggal_panen: "",
        hasil_panen: "",
        satuan: "kg",
        harga_jual: "",
        keterangan: "",
      });
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan");
    }
  };

  const handleDelete = async (id) => {
    const konfirmasi = window.confirm("Yakin ingin menghapus data panen?");
    if (!konfirmasi) return;

    try {
      await deletePanen(id);
      alert("Data berhasil dihapus");
      await fetchPanen();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus");
    }
  };

  const handleEdit = (item) => {
    setIsEdit(true);
    setSelectedId(item.id_panen);

    setFormData({
      id_lahan: item.id_lahan,
      tanggal_panen: item.tanggal_panen ? item.tanggal_panen.split("T")[0] : "",
      hasil_panen: item.hasil_panen,
      satuan: item.satuan,
      harga_jual: item.harga_jual,
      keterangan: item.keterangan || "",
    });

    setShowModal(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manajemen Panen</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Tambah Panen
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto border border-slate-200">
        <table className="w-full table-auto text-left">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">ID</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Lahan</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Tanggal</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Hasil</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Pendapatan</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-600">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {panen.map((item) => (
              <tr key={item.id_panen} className="border-b">
                <td className="px-4 py-3 text-sm text-gray-700">{item.id_panen}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{item.nama_lahan}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{formatDate(item.tanggal_panen)}</td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {parseFloat(item.hasil_panen)} {item.satuan}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  Rp {Number(item.pendapatan).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id_panen)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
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
          <div className="bg-white p-6 rounded-xl w-full max-w-2xl border border-slate-200 shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Tambah Panen</h2>

            <div className="grid grid-cols-2 gap-4">
              <select
                className="border p-2 rounded"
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

              <input
                type="date"
                className="border p-2 rounded"
                value={formData.tanggal_panen}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    tanggal_panen: e.target.value,
                  })
                }
              />

              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]+([.,][0-9]+)?"
                placeholder="Hasil Panen"
                className="border p-2 rounded"
                value={formData.hasil_panen}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hasil_panen: e.target.value,
                  })
                }
              />

              <select
                className="border p-2 rounded"
                value={formData.satuan}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    satuan: e.target.value,
                  })
                }
              >
                <option value="kg">Kg</option>
                <option value="ton">Ton</option>
                <option value="karung">Karung</option>
              </select>

              <input
                type="text"
                inputMode="decimal"
                pattern="[0-9]+([.,][0-9]+)?"
                placeholder="Harga Jual"
                className="border p-2 rounded"
                value={formData.harga_jual}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    harga_jual: e.target.value,
                  })
                }
              />

              <input
                type="text"
                disabled
                className="border p-2 rounded bg-gray-100"
                value={`Rp ${pendapatan.toLocaleString("id-ID")}`}
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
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

export default Panen;

