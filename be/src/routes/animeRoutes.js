const express = require("express");
const { pool } = require("../db");

// Router for all /api/anime endpoints
const router = express.Router();

// GET /api/anime
// Returns all saved anime ordered by newest first
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM anime ORDER BY created_at DESC;",
    );

    return res.status(200).json(result.rows);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch anime list" });
  }
});

// POST /api/anime
// Adds a new anime to DB.
// If the anime already exists (same anilist_id), it updates the existing row.
router.post("/", async (req, res) => {
  // Read incoming payload from frontend
  const {
    anilistId,
    title,
    coverImage = null,
    episodes = null,
    description = null,
    averageScore = null,
    type = null,
  } = req.body;

  // Basic validation for required fields
  if (!anilistId || !title) {
    return res.status(400).json({
      message: "anilistId and title are required",
    });
  }

  try {
    // Parameterized query ($1...$7) prevents SQL injection
    // ON CONFLICT makes this endpoint work like "upsert" (insert or update)
    const result = await pool.query(
      `
      INSERT INTO anime (
        anilist_id,
        title,
        cover_image,
        episodes,
        description,
        average_score,
        type
      ) VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT (anilist_id) DO UPDATE
      SET
        title = EXCLUDED.title,
        cover_image = EXCLUDED.cover_image,
        episodes = EXCLUDED.episodes,
        description = EXCLUDED.description,
        average_score = EXCLUDED.average_score,
        type = EXCLUDED.type
      RETURNING *;
      `,
      [anilistId, title, coverImage, episodes, description, averageScore, type],
    );

    return res.status(201).json({
      message: "Anime added successfully",
      anime: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to add anime",
    });
  }
});

// DELETE /api/anime/:anilistId
// Removes one anime by AniList ID
router.delete("/:anilistId", async (req, res) => {
  // Route params are strings, convert to number for DB query
  const anilistId = Number(req.params.anilistId);

  // Validate ID before hitting the database
  if (Number.isNaN(anilistId)) {
    return res.status(400).json({ message: "Invalid anilistId" });
  }

  try {
    const result = await pool.query(
      "DELETE FROM anime WHERE anilist_id = $1 RETURNING *;",
      [anilistId],
    );

    // Nothing deleted => anime with that ID doesn't exist
    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Anime not found" });
    }

    return res.status(200).json({
      message: "Anime deleted successfully",
      anime: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete anime" });
  }
});

// Export router so server.js can mount it at /api/anime
module.exports = router;
