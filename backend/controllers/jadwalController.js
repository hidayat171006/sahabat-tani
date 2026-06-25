const db = require("../config/db");


exports.getJadwal = (req, res) => {

  const sql = `
    SELECT
      id_lahan,
      nama_lahan,
      jenis_tanaman,
      varietas,
      tanggal_tanam,
      perkiraan_panen,
      status
    FROM lahan
    WHERE tanggal_tanam IS NOT NULL
    OR perkiraan_panen IS NOT NULL
    ORDER BY perkiraan_panen ASC
  `;


  db.query(sql, (err, result)=>{

    if(err){
      return res.status(500).json(err);
    }


    res.json(result);

  });

};