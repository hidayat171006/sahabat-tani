const db = require("../config/db");


// ambil semua testimoni

exports.getAll = (req,res)=>{


const sql = `
SELECT *
FROM testimoni
ORDER BY created_at DESC
`;


db.query(sql,(err,result)=>{


if(err)
return res.status(500).json(err);


res.json(result);


});


};




// tambah testimoni

exports.create = (req,res)=>{


const {
nama,
isi,
foto
}=req.body;



const sql = `

INSERT INTO testimoni
(nama,isi,foto)

VALUES (?,?,?)

`;



db.query(

sql,

[
nama,
isi,
foto
],

(err)=>{


if(err)
return res.status(500).json(err);



res.json({

message:"Testimoni berhasil ditambahkan"

});


}

);


};