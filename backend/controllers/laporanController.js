const db = require("../config/db");

exports.getLaporan = (req,res)=>{


const sql = `

SELECT

(
SELECT COUNT(*)
FROM lahan
) AS total_lahan,


(
SELECT COUNT(*)
FROM panen
) AS total_panen,


(
SELECT IFNULL(SUM(
CASE
WHEN satuan='ton'
THEN hasil_panen * 1000
ELSE hasil_panen
END
),0)
FROM panen
) AS total_produksi,


(
SELECT IFNULL(SUM(pendapatan),0)
FROM panen
) AS total_pendapatan

`;



const sqlPanen = `

SELECT

panen.id_panen,
lahan.nama_lahan,
panen.tanggal_panen,
panen.hasil_panen,
panen.satuan,
panen.harga_jual,
panen.pendapatan

FROM panen

JOIN lahan

ON panen.id_lahan=lahan.id_lahan

ORDER BY panen.tanggal_panen DESC

`;




// DATA PENGGUNAAN PUPUK

const sqlPupuk = `

SELECT


penggunaan_pupuk.id_penggunaan,

penggunaan_pupuk.tanggal_penggunaan,

lahan.nama_lahan,

pupuk.nama_pupuk,

penggunaan_pupuk.jumlah,

penggunaan_pupuk.satuan,

penggunaan_pupuk.petugas,

pupuk.harga


FROM penggunaan_pupuk


JOIN lahan

ON penggunaan_pupuk.id_lahan=lahan.id_lahan


JOIN pupuk

ON penggunaan_pupuk.id_pupuk=pupuk.id_pupuk


ORDER BY penggunaan_pupuk.tanggal_penggunaan DESC


`;



// TOTAL BIAYA PUPUK

const sqlBiayaPupuk = `

SELECT

IFNULL(
SUM(
penggunaan_pupuk.jumlah * pupuk.harga
),
0
) AS biaya_pupuk


FROM penggunaan_pupuk


JOIN pupuk

ON penggunaan_pupuk.id_pupuk=pupuk.id_pupuk


`;




db.query(sql,(err,stat)=>{

if(err)
return res.status(500).json(err);



db.query(sqlPanen,(err,panen)=>{

if(err)
return res.status(500).json(err);



db.query(sqlPupuk,(err,pupuk)=>{

if(err)
return res.status(500).json(err);



db.query(sqlBiayaPupuk,(err,biaya)=>{

if(err)
return res.status(500).json(err);



res.json({

...stat[0],

panen:panen,

penggunaan_pupuk:pupuk,

biaya_pupuk:biaya[0].biaya_pupuk


});


});


});


});


});


};