export function TrackItem({ index, track }) {
  const artists = track.artists.join(", ");

  const minutes = Math.floor(track.duration_ms / 60000);
  const seconds = Math.round((track.duration_ms % 60000) / 1000)
    .toString()
    .padStart(2, "0");
  const duration = `${minutes}:${seconds}`;

  return (
    <li className="track-item">
      <div className="track-number">{index + 1}</div>
      <div className="track-main">
        <img
          src={track.album.images[0]?.url}
          alt={track.name}
          className="album-art"
          loading="lazy"
        />
        <div className="track-info">
          <div className="track-name">{track.name}</div>
          <div className="track-artists">{artists}</div>
          <div className="track-album">{track.album.name}</div>
        </div>
      </div>
      <div className="track-meta">
        <div className="duration">{duration}</div>
        <div className="popularity">♪ {track.popularity}</div>
      </div>
    </li>
  );
}


