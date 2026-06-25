const express = require("express");

const router = express.Router();


const {
getLaporan
}=require("../controllers/laporanController");


router.get("/",getLaporan);


module.exports=router;