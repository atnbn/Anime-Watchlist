import "../styles/animeCard.css";
import type { AnimeObject } from "../types/types";

function AnimeCard({
  animeData,
  onSend,
}: {
  animeData: AnimeObject;
  onSend: (message: number) => void;
}) {
  return (
    <div className="anime-card" onClick={() => onSend(animeData?.id)}>
      <div className="poster-container">
        <img
          src={animeData?.coverImage?.large}
          alt={animeData?.title?.romaji}
          className="poster"
        />
        <span className="score">{animeData?.score}</span>
      </div>
      <div className="content">
        <h2 className="title">{animeData?.title?.romaji}</h2>
        <div className="meta">
          <span>
            {animeData?.type} • {animeData?.episodes} Episodes
          </span>
          <span className="status">Finished Airing</span>
        </div>
        <div className="genres">
          {animeData?.genres?.map((genre, index) => (
            <span key={index} className="genre">
              {genre}
            </span>
          ))}
        </div>
        <p className="synopsis">{animeData?.description}</p>
      </div>
    </div>
  );
}

export { AnimeCard };
