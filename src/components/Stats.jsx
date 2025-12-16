export function Stats({ tracks }) {
  if (!tracks.length) {
    return null;
  }

  const totalDurationMs = tracks.reduce(
    (sum, track) => sum + track.duration_ms,
    0
  );

  const totalMinutes = Math.floor(totalDurationMs / 60000);
  const totalSeconds = Math.round((totalDurationMs % 60000) / 1000)
    .toString()
    .padStart(2, "0");

  return (
    <div className="stats">
      <div className="total-tracks">Треков: {tracks.length}</div>
      <div className="total-duration">
        Общая длительность: {totalMinutes}:{totalSeconds}
      </div>
    </div>
  );
}


