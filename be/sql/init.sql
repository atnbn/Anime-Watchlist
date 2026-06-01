CREATE TABLE IF NOT EXISTS anime (
  id SERIAL PRIMARY KEY,
  anilist_id INTEGER UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  cover_image TEXT,
  episodes INTEGER,
  description TEXT,
  average_score INTEGER,
  type VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
