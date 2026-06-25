const express = require("express");
const router = express.Router();

const {
  getAllPupuk,
  createPupuk,
  updatePupuk,
  deletePupuk,
} = require("../controllers/pupukController");

router.get("/", getAllPupuk);
router.post("/", createPupuk);
router.put("/:id", updatePupuk);
router.delete("/:id", deletePupuk);

module.exports = router;