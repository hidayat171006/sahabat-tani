const express = require("express");
const router = express.Router();

const {
  getAllLahan,
  getLahanById,
  createLahan,
  updateLahan,
  deleteLahan,
} = require("../controllers/lahanController");

router.get("/", getAllLahan);

router.get("/:id", getLahanById);

router.post("/", createLahan);

router.put("/:id", updateLahan);

router.delete("/:id", deleteLahan);

module.exports = router;
