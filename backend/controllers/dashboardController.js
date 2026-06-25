const db = require("../config/db");

exports.getDashboardStats = (req, res) => {
  const sql = `
    SELECT
      (SELECT COUNT(*) FROM lahan) AS total_lahan,

      (SELECT COUNT(*) FROM panen) AS total_panen,

      (
        SELECT IFNULL(
          SUM(
            CASE
              WHEN satuan='ton'
                THEN hasil_panen * 1000
              WHEN satuan='kg'
                THEN hasil_panen
              ELSE hasil_panen
            END
          ),
          0
        )
        FROM panen
      ) AS total_produksi,

      (
        SELECT IFNULL(SUM(pendapatan),0)
        FROM panen
      ) AS total_pendapatan,

      (
        SELECT COUNT(*)
        FROM lahan
        WHERE status IN (
          'Penanaman',
          'Pemeliharaan'
        )
      ) AS lahan_aktif
  `;

  db.query(sql, (err, result) => {
    if (err)
      return res.status(500).json(err);

    res.json(result[0]);
  });
};

exports.getGrafikPanen = (req, res) => {
  const sql = `
    SELECT
      MONTH(tanggal_panen) AS bulan,
      SUM(
        CASE
          WHEN satuan = 'ton'
            THEN hasil_panen * 1000
          WHEN satuan = 'kg'
            THEN hasil_panen
          ELSE hasil_panen
        END
      ) AS total_panen
    FROM panen
    GROUP BY MONTH(tanggal_panen)
    ORDER BY MONTH(tanggal_panen)
  `;

  db.query(sql, (err, result) => {
    if (err)
      return res.status(500).json(err);

    res.json(result);
  });
};

exports.getGrafikPenggunaanPupuk = (req, res) => {
  const sql = `
    SELECT
      MONTH(tanggal_penggunaan) AS bulan,
      SUM(jumlah) AS total_penggunaan
    FROM penggunaan_pupuk
    GROUP BY MONTH(tanggal_penggunaan)
    ORDER BY MONTH(tanggal_penggunaan)
  `;

  db.query(sql, (err, result) => {
    if (err)
      return res.status(500).json(err);

    res.json(result);
  });
};