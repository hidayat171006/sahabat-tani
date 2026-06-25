require("dotenv").config();

console.log("SERVER.JS YANG BARU BERJALAN");

const express = require("express");
const cors = require("cors");

const db =
  require("./config/db");
const authRoutes =
  require("./routes/authRoutes");
const authMiddleware =
  require("./middleware/authMiddleware");
const app = express();
const lahanRoutes =
  require("./routes/lahanRoutes");
const panenRoutes =
  require("./routes/panenRoutes");
const dashboardRoutes =
  require("./routes/dashboardRoutes");
const pupukRoutes =
  require("./routes/pupukRoutes");
const penggunaanPupukRoutes =
  require("./routes/penggunaanPupukRoutes");
const jadwalRoutes =
  require("./routes/jadwalRoutes");
const reminderRoutes =
  require("./routes/reminderRoutes");
const laporanRoutes =
  require("./routes/laporanRoutes");
const beritaRoutes =
  require("./routes/beritaRoutes");
  const testimoniRoutes =
require("./routes/testimoniRoutes");




app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/reminder", reminderRoutes);
app.use("/api/jadwal", jadwalRoutes);
app.use("/api/lahan", lahanRoutes);
app.use("/api/panen", panenRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/pupuk", pupukRoutes);
app.use("/api/penggunaan-pupuk", penggunaanPupukRoutes);
app.use("/api/laporan",laporanRoutes);
app.use(
"/api/testimoni",
testimoniRoutes
);

app.get("/", (req, res) => {
  res.send("API Sahabat Tani Berjalan");
});


app.get("/tes", (req, res) => {
  res.send("TES BERHASIL");
});
/*app.get(
  "/api/dashboard",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Dashboard berhasil diakses",
      user: req.user,
    });
  }
);*/

app.listen(5000, () => {
  console.log("Server berjalan di port 5000");
});