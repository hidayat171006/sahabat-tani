const express=require("express");

const router=express.Router();

const controller=require("../controllers/testimoniController");


router.get(
"/",
controller.getAll
);


router.post(
"/",
controller.create
);


module.exports=router;