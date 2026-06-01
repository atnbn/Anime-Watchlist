import type { SearchResult } from "../types/types";

async function searchAnime(search: string): Promise<SearchResult[]> {
  const query = `
    query {
      Page(perPage: 5) {
        media(search: "${search}", type: ANIME) {
          id
          title {
            romaji
          }
          coverImage {
            large
          }
        }
      }
    }
  `;

  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  const data = await res.json();

  return data.data.Page.media;
}

async function getAnimeById(id: number) {
  const query = `
    query {
      Media(id: ${id}, type: ANIME) {
        title {
          romaji
        }
        episodes
        coverImage {
          large
        }
        description
        averageScore
        type
        id
      }
    }
  `;

  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  const data = await res.json();

  return data.data.Media;
}

async function getAnimeList(ids: number[]) {
  const query = `
    query ($ids: [Int]) {
      Page(page: 1, perPage: 50) {
        media(id_in: $ids, type: ANIME) {
          title {
          romaji
        }
          id
        episodes
        coverImage {
          large
        }
        description
        averageScore
        type
        genres
        }
      }
    }
  `;

  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { ids } }),
  });

  const data = await res.json();

  return data.data.Page.media;
}
export { searchAnime, getAnimeById, getAnimeList };
