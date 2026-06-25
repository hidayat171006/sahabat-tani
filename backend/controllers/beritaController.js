const db = require("../config/db");

// Sementara ini ambil dari tabel baru: berita
// (Kalau tabel belum ada, request akan error. Nanti tinggal buat tabel di database).
exports.getBerita = (req, res) => {
  const sql = `
    SELECT
      id_berita,
      judul,
      kategori AS tag,
      tanggal_publish AS tanggal,
      isi AS ringkasan,
      penulis AS waktu_baca
    FROM berita
    ORDER BY tanggal_publish DESC
  `;


  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);

    const data = rows.map((r) => ({
      id: r.id_berita,
      title: r.judul,
      tag: r.tag,
      date: r.tanggal,
      excerpt: r.ringkasan,
      readTime: r.waktu_baca,
    }));

    return res.json(data);
  });
};

