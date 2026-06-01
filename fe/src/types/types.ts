interface AnimeTitle {
  romaji: string;
  english: string | null;
  native: string;
}

interface CoverImage {
  large: string;
}

interface SearchResult {
  id: number;
  title: AnimeTitle;
  coverImage: CoverImage;
}

interface AnimeObject extends SearchResult {
  description: string;
  averageScore: number;
  type: string;
  episodes: number;
  score: number;
  genres: string[];
}

export type { AnimeObject, SearchResult };
