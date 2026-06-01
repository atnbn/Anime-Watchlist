const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load .env first so DATABASE_URL is available before DB modules are imported
dotenv.config();

const animeRoutes = require("./routes/animeRoutes");
const { initDb } = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  return res.status(200).json({ message: "Backend is running" });
});

app.use("/api/anime", animeRoutes);

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database initialization failed:", error.message);
    process.exit(1);
  });
