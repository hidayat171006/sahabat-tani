const db = require("../config/db");

exports.getAllPanen = (req, res) => {
  const sql = `
    SELECT
      panen.*,
      lahan.nama_lahan
    FROM panen
    JOIN lahan
      ON panen.id_lahan = lahan.id_lahan
    ORDER BY id_panen DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};


exports.createPanen = (req, res) => {
  const {
    id_lahan,
    tanggal_panen,
    hasil_panen,
    satuan,
    harga_jual,
    pendapatan,
    keterangan,
  } = req.body;

  const sql = `
    INSERT INTO panen (
      id_lahan,
      tanggal_panen,
      hasil_panen,
      satuan,
      harga_jual,
      pendapatan,
      keterangan
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      id_lahan,
      tanggal_panen,
      hasil_panen,
      satuan,
      harga_jual,
      pendapatan,
      keterangan,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "Data panen berhasil ditambahkan",
      });
    }
  );
};

exports.updatePanen = (req, res) => {
  const {
    tanggal_panen,
    hasil_panen,
    satuan,
    harga_jual,
    pendapatan,
    keterangan,
  } = req.body;

  const sql = `
    UPDATE panen SET
      tanggal_panen=?,
      hasil_panen=?,
      satuan=?,
      harga_jual=?,
      pendapatan=?,
      keterangan=?
    WHERE id_panen=?
  `;

  db.query(
    sql,
    [
      tanggal_panen,
      hasil_panen,
      satuan,
      harga_jual,
      pendapatan,
      keterangan,
      req.params.id,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data panen berhasil diupdate",
      });
    }
  );
};

exports.deletePanen = (req, res) => {
  const sql =
    "DELETE FROM panen WHERE id_panen=?";

  db.query(
    sql,
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Data panen berhasil dihapus",
      });
    }
  );
};