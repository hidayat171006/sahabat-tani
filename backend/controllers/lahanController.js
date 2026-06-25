const db = require("../config/db");

function hitungPanen(tanggalTanam, umurPanen) {
  if (!tanggalTanam || !umurPanen) return null;

  const tanggal = new Date(tanggalTanam);
  tanggal.setDate(tanggal.getDate() + Number(umurPanen));

  return tanggal.toISOString().split("T")[0];
}

// Ambil semua lahan
exports.getAllLahan = (req, res) => {
  const sql = "SELECT * FROM lahan";

  db.query(sql, (err, result) => {
    if (err) {
      console.log("ERROR LAHAN:", err);
      return res.status(500).json({
        message: err.message,
        error: err,
      });
    }

    return res.json(result);
  });
};

// Ambil satu lahan
exports.getLahanById = (req, res) => {
  const sql = "SELECT * FROM lahan WHERE id_lahan = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json(result[0]);
  });
};

// Tambah lahan
exports.createLahan = (req, res) => {
  const {
    id_user,
    nama_lahan,
    luas_lahan,
    satuan_luas,
    lokasi,
    jenis_tanaman,
    varietas,
    tanggal_tanam,
    umur_panen,
    status,
    keterangan,
  } = req.body;

  const perkiraan_panen = hitungPanen(tanggal_tanam, umur_panen);

  const sql = `
    INSERT INTO lahan (
      id_user,
      nama_lahan,
      luas_lahan,
      satuan_luas,
      lokasi,
      jenis_tanaman,
      varietas,
      tanggal_tanam,
      umur_panen,
      status,
      keterangan
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      id_user,
      nama_lahan,
      luas_lahan,
      satuan_luas,
      lokasi,
      jenis_tanaman,
      varietas,
      tanggal_tanam,
      umur_panen,
      status,
      keterangan,
    ],
    (err) => {

      if(err){
        console.log("ERROR TAMBAH LAHAN:", err);
        return res.status(500).json(err);
      }

      return res.status(201).json({ message: "Lahan berhasil ditambahkan" });
    }
  );
};

// Update lahan
exports.updateLahan = (req, res) => {

  const {
    nama_lahan,
    luas_lahan,
    satuan_luas,
    lokasi,

    jenis_tanaman,
    varietas,
    tanggal_tanam,
    umur_panen,
    status,
    keterangan,
  } = req.body;

  const perkiraan_panen = hitungPanen(tanggal_tanam, umur_panen);

  const sql = `
    UPDATE lahan SET
      nama_lahan=?,
      luas_lahan=?,
      satuan_luas=?,
      lokasi=?,
      jenis_tanaman=?,
      varietas=?,
      tanggal_tanam=?,
      umur_panen=?,
      status=?,
      keterangan=?
    WHERE id_lahan=?
  `;

  db.query(
    sql,
    [
      nama_lahan,
      luas_lahan,
      satuan_luas,
      lokasi,
      jenis_tanaman,
      varietas,
      tanggal_tanam,
      umur_panen,
      status,
      keterangan,
      req.params.id,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      return res.json({ message: "Data lahan berhasil diupdate" });
    }
  );
};

// Delete lahan (hapus child dulu agar FK tidak menolak)
exports.deleteLahan = (req, res) => {
  const id = req.params.id;

  // FK mengunci lahan dari: jadwal(id_lahan), panen(id_lahan), penggunaan_pupuk(id_lahan)
  const delJadwalSql = "DELETE FROM jadwal WHERE id_lahan=?";
  const delPanenSql = "DELETE FROM panen WHERE id_lahan=?";
  const delPenggunaanPupukSql = "DELETE FROM penggunaan_pupuk WHERE id_lahan=?";
  const delLahanSql = "DELETE FROM lahan WHERE id_lahan=?";


  db.query(delJadwalSql, [id], (err1) => {
    if (err1) {
      console.error("DELETE JADWAL ERROR:", err1);
      return res.status(500).json({ message: err1.message, error: err1 });
    }

    db.query(delPanenSql, [id], (err2) => {
      if (err2) {
        console.error("DELETE PANEN ERROR:", err2);
        return res.status(500).json({ message: err2.message, error: err2 });
      }

      db.query(delPenggunaanPupukSql, [id], (err3) => {
        if (err3) {
          console.error("DELETE PENGGUNAAN_PUPUK ERROR:", err3);
          return res.status(500).json({ message: err3.message, error: err3 });
        }

        db.query(delLahanSql, [id], (err4, result4) => {
          if (err4) {
            console.error("DELETE LAHAN ERROR:", err4);
            return res.status(500).json({ message: err4.message, error: err4 });
          }

          return res.json({
            message: "Data lahan berhasil dihapus",
            affectedRows: result4?.affectedRows ?? 0,
          });
        });
      });
    });
  });
};

