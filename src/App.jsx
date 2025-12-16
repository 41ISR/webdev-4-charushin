import { useEffect, useState } from "react";
import { TrackItem } from "./components/TrackItem.jsx";
import { Stats } from "./components/Stats.jsx";

const URL = "https://kitek.ktkv.dev/songs.json";

function App() {
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (!cancelled) {
          setTracks(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="container">
      <h1>Мой плейлист</h1>

      <Stats tracks={tracks} />

      {isLoading && <div className="no-tracks">Загрузка треков...</div>}
      {error && (
        <div className="no-tracks">Не удалось загрузить треки: {error}</div>
      )}
      {!isLoading && !error && tracks.length === 0 && (
        <div className="no-tracks">Нет треков для отображения</div>
      )}

      <ul className="tracks-list">
        {tracks.map((track, index) => (
          <TrackItem
            key={track.id || `${track.name}-${index}`}
            index={index}
            track={track}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
