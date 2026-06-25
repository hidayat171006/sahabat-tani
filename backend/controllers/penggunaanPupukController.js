const db = require("../config/db");

// Ambil semua penggunaan pupuk
exports.getAllPenggunaanPupuk = (req, res) => {
  const sql = `
    SELECT
      pp.*,
      l.nama_lahan,
      p.nama_pupuk
    FROM penggunaan_pupuk pp
    JOIN lahan l
      ON pp.id_lahan = l.id_lahan
    JOIN pupuk p
      ON pp.id_pupuk = p.id_pupuk
    ORDER BY pp.tanggal_penggunaan DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

// Tambah penggunaan pupuk
exports.createPenggunaanPupuk = (req, res) => {
  const {
    id_lahan,
    id_pupuk,
    tanggal_penggunaan,
    jumlah,
    satuan,
    petugas,
    keterangan,
  } = req.body;

  const insertSql = `
    INSERT INTO penggunaan_pupuk (
      id_lahan,
      id_pupuk,
      tanggal_penggunaan,
      jumlah,
      satuan,
      petugas,
      keterangan
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    insertSql,
    [
      id_lahan,
      id_pupuk,
      tanggal_penggunaan,
      jumlah,
      satuan,
      petugas,
      keterangan,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      // Kurangi stok pupuk
      const updateStokSql = `
        UPDATE pupuk
        SET stok_saat_ini = stok_saat_ini - ?
        WHERE id_pupuk = ?
      `;

      db.query(
        updateStokSql,
        [jumlah, id_pupuk],
        (err2) => {
          if (err2) return res.status(500).json(err2);

          res.status(201).json({
            message:
              "Penggunaan pupuk berhasil ditambahkan",
          });
        }
      );
    }
  );
};

// Hapus penggunaan pupuk
exports.deletePenggunaanPupuk = (
  req,
  res
) => {
  const sql =
    "DELETE FROM penggunaan_pupuk WHERE id_penggunaan=?";

  db.query(
    sql,
    [req.params.id],
    (err, result) => {
      if (err)
        return res.status(500).json(err);

      res.json({
        message:
          "Data penggunaan pupuk berhasil dihapus",
      });
    }
  );
};