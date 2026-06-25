const express = require("express");

const router = express.Router();

const { getBerita } = require("../controllers/beritaController");

router.get("/", getBerita);

module.exports = router;

