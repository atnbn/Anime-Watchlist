import "../styles/modalInfo.css";
import { getAnimeById } from "../services/animeService";
import { useEffect, useState } from "react";

function ModalInfo({
  animeId,
  onClose,
  onSave,
  onStatusChange,
}: {
  animeId: number;
  onClose: () => void;
  onSave: (id: number) => void;
}) {
  const [animeData, setAnimeData] = useState(null);
  const [status, setStatus] = useState("open");
  const change = (s) => {
    if (s === status) return;
    setStatus(s);
    if (typeof onStatusChange === "function") onStatusChange(animeData?.id, s);
  };
  function closeModal() {
    onClose();
  }

  function save(id: number) {
    onClose();
    onSave(id);
  }
  useEffect(() => {
    getAnimeById(animeId).then((data) => {
      setAnimeData(data);
      document.getElementById("animeModal")?.classList.add("active");
    });
  }, [animeId]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeModal();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <>
      <div className="modal-overlay" id="animeModal">
        <div className="modal-container">
          <button className="modal-close" onClick={closeModal}>
            &times;
          </button>

          <div className="modal-body">
            <div className="modal-image">
              <img
                src={animeData?.coverImage?.large}
                alt="Anime Poster"
                id="modalPoster"
              />
            </div>

            <div className="modal-info">
              <h1 className="modal-title">{animeData?.title?.romaji}</h1>
              <div className="modal-stats">
                <span className="score-badge">★ {animeData?.averageScore}</span>
                <span>{animeData?.type}</span>
                <span>{animeData?.episodes} Eps</span>
                <span>{animeData?.status}</span>
              </div>

              <div className="modal-meta">
                <p>
                  <strong>Studio:</strong>{" "}
                  {animeData?.studios?.nodes?.[0]?.name}
                </p>
                <p>
                  <strong>Aired:</strong> {animeData?.startDate?.year} -{" "}
                  {animeData?.endDate?.year}
                </p>
                <p>
                  <strong>Genres:</strong> {animeData?.genres?.join(", ")}
                </p>{" "}
                <div className="status-pill" role="tablist" aria-label="Status">
                  <button
                    type="button"
                    className={`pill open ${status === "open" ? "active" : ""}`}
                    onClick={() => change("open")}
                    aria-pressed={status === "open"}
                  >
                    Open
                  </button>

                  <button
                    type="button"
                    className={`pill watching ${status === "watching" ? "active" : ""}`}
                    onClick={() => change("watching")}
                    aria-pressed={status === "watching"}
                  >
                    Watching
                  </button>

                  <button
                    type="button"
                    className={`pill watched ${status === "watched" ? "active" : ""}`}
                    onClick={() => change("watched")}
                    aria-pressed={status === "watched"}
                  >
                    Watched
                  </button>
                </div>
              </div>

              <div className="modal-description">
                <h3>Synopsis</h3>
                <p>{animeData?.description}</p>
              </div>

              <div className="modal-actions">
                <button
                  className="btn-primary"
                  onClick={() => save(animeData?.id)}
                >
                  + Zur Liste
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export { ModalInfo };
