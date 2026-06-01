import { useEffect, useState } from "react";
import { AnimeCard } from "./components/AnimeCard";
import { SearchField } from "./components/searchField";
import { ModalInfo } from "./components/ModalInfo";
import { getAnimeById, getAnimeList } from "./services/animeService";
import "./App.css";
import type { AnimeObject } from "./types/types";

function App() {
  const [selectedAnimeId, setSelectedAnimeId] = useState<number | null>(null);
  const [animeData, setAnimeData] = useState<AnimeObject[]>([]);
  const [modalState, setModalState] = useState(false);
  // const localData = JSON.parse(localStorage.getItem("searchResults") || "[]");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("searchResults") || "[]");
    if (data.length > 0) {
      getAnimeList(data).then((animeList) => {
        console.log("Fetched anime list from localStorage IDs:", animeList);
        setAnimeData(animeList);
      });
    }
  }, []);

  function handleClick(id: number) {
    setSelectedAnimeId(id);
    setModalState(true);
  }

  function handleSave(id: number) {
    console.log("Anime ID saved from App component:", id);

    

    // Fetch the updated anime list after saving the new ID
    getAnimeById(id).then((animeList) => {
      
      setAnimeData([...animeData, animeList]);
    });
  }

  return (
    <>
      <header className="main-header">
        <div className="logo">
          Anime<span>Pulse</span>
        </div>
        <div className="search-bar">
          <SearchField onSend={handleClick} />
        </div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Trending</a>
          <a href="#">Library</a>
        </nav>
      </header>
      <main>
        {animeData.length === 0 ? (
          <p className="no-results">
            No anime found. Try searching for something!
          </p>
        ) : (
          <div className="anime-grid">
            {animeData.map((anime) => (
              <AnimeCard
                key={anime.id}
                onSend={handleClick}
                animeData={anime}
              />
            ))}
          </div>
        )}
        {modalState && (
          <ModalInfo
            onClose={() => setModalState(false)}
            animeId={selectedAnimeId}
            onSave={(id) => handleSave(id)}
          />
        )}
      </main>
      <footer className="main-footer">
        <p>&copy; 2023 AnimePulse. Built for Fans.</p>
        <div className="footer-links">
          <a href="#">Datenschutz</a>
          <a href="#">Impressum</a>
        </div>
      </footer>
    </>
  );
}

export default App;
