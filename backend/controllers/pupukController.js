const db = require("../config/db");


exports.getAllPupuk = (req, res) => {
  const sql = `
    SELECT *
    FROM pupuk
    ORDER BY id_pupuk DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};


exports.createPupuk = (req, res) => {
  const {
    nama_pupuk,
    jenis_pupuk,
    stok_awal,
    stok_saat_ini,
    satuan,
    keterangan,
  } = req.body;

  const sql = `
    INSERT INTO pupuk (
      nama_pupuk,
      jenis_pupuk,
      stok_awal,
      stok_saat_ini,
      satuan,
      keterangan
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      nama_pupuk,
      jenis_pupuk,
      stok_awal,
      stok_saat_ini,
      satuan,
      keterangan,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data pupuk berhasil ditambahkan",
      });
    }
  );
};


exports.updatePupuk = (req, res) => {
  const {
    nama_pupuk,
    jenis_pupuk,
    stok_awal,
    stok_saat_ini,
    satuan,
    keterangan,
  } = req.body;

  const sql = `
    UPDATE pupuk SET
      nama_pupuk=?,
      jenis_pupuk=?,
      stok_awal=?,
      stok_saat_ini=?,
      satuan=?,
      keterangan=?
    WHERE id_pupuk=?
  `;

  db.query(
    sql,
    [
      nama_pupuk,
      jenis_pupuk,
      stok_awal,
      stok_saat_ini,
      satuan,
      keterangan,
      req.params.id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data pupuk berhasil diupdate",
      });
    }
  );
};

// Hapus pupuk
exports.deletePupuk = (req, res) => {
  const sql =
    "DELETE FROM pupuk WHERE id_pupuk=?";

  db.query(
    sql,
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data pupuk berhasil dihapus",
      });
    }
  );
};