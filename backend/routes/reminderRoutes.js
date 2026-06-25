const express = require("express");
const router = express.Router();

const {
 getReminder
}=require("../controllers/reminderController");


router.get("/",getReminder);


module.exports=router;