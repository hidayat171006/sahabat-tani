const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getGrafikPanen,
  getGrafikPenggunaanPupuk,
} = require("../controllers/dashboardController");

router.get("/", getDashboardStats);

router.get("/grafik-panen", getGrafikPanen);

router.get(
  "/grafik-penggunaan-pupuk",
  getGrafikPenggunaanPupuk
);

module.exports = router;