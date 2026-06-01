import "../styles/searchField.css";
import { useState, useEffect } from "react";
import type { SearchResult } from "../types/types";
import { searchAnime } from "../services/animeService";
type Props = {
  onSend: (message: number) => void;
};

function SearchField({ onSend }: Props) {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (search.length < 2) {
      return;
    }

    const timeout = setTimeout(() => {
      searchAnime(search).then((data) => {
        try {
          setResults(data);
        } catch (error) {
          console.error("Error setting search results:", error);
        }
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <>
      <div className="search-container">
        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Suche Anime..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="search-dropdown">
            {results.map((result: SearchResult) => (
              <div
                onClick={() => onSend(result.id)}
                key={result.id}
                className="search-item"
              >
                <img src={result.coverImage.large} alt={result.title.romaji} />
                <span>{result.title.romaji}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export { SearchField };
