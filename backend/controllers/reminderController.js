const db = require("../config/db");


exports.getReminder = (req,res)=>{


const sql = `
SELECT
'panen' AS tipe,
nama_lahan,
jenis_tanaman,
perkiraan_panen AS tanggal,
DATEDIFF(perkiraan_panen,CURDATE()) AS sisa_hari,
'' AS satuan

FROM lahan
WHERE perkiraan_panen IS NOT NULL
AND DATEDIFF(perkiraan_panen,CURDATE()) >= 0
AND DATEDIFF(perkiraan_panen,CURDATE()) <= 7

UNION ALL

SELECT
'pupuk' AS tipe,
nama_pupuk AS nama_lahan,
jenis_pupuk AS jenis_tanaman,
stok_saat_ini AS tanggal,
stok_saat_ini AS sisa_hari,
satuan

FROM pupuk
WHERE stok_saat_ini <= 10

UNION ALL

SELECT
'tanam' AS tipe,
nama_lahan,
jenis_tanaman,
tanggal_tanam AS tanggal,
DATEDIFF(tanggal_tanam,CURDATE()) AS sisa_hari,
'' AS satuan

FROM lahan
WHERE tanggal_tanam = CURDATE()

`;



db.query(sql,(err,result)=>{

 if(err){
   return res.status(500).json(err);
 }


 res.json(result);


});


};