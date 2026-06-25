const express = require("express");
const router = express.Router();

const {
  getAllPanen,
  createPanen,
  updatePanen,
  deletePanen,
} = require("../controllers/panenController");

router.get("/", getAllPanen);

router.post("/", createPanen);

router.put("/:id", updatePanen);

router.delete("/:id", deletePanen);

module.exports = router;