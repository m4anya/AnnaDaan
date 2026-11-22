require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const donationRoutes = require("./routes/donations");
const claimRoutes = require("./routes/claims");
const adminRoutes = require("./routes/admin");
const statsRoutes = require("./routes/stats");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || (process.env.VERCEL ? true : "http://localhost:5173"),
    credentials: true
  })
);
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));
if (process.env.VERCEL) {
  app.use("/uploads", express.static("/tmp/uploads"));
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "AnnaDaan API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stats", statsRoutes);

app.use((err, req, res, next) => {
  if (err && err.message) {
    return res.status(400).json({ error: err.message });
  }
  return res.status(500).json({ error: "Unexpected server error." });
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log("AnnaDaan API server running on port " + PORT);
  });
}

module.exports = app;
