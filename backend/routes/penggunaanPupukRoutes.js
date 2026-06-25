const express = require("express");
const router = express.Router();

const {
  getAllPenggunaanPupuk,
  createPenggunaanPupuk,
  deletePenggunaanPupuk,
} = require("../controllers/penggunaanPupukController");

router.get("/", getAllPenggunaanPupuk);

router.post("/", createPenggunaanPupuk);

router.delete(
  "/:id",
  deletePenggunaanPupuk
);

module.exports = router;