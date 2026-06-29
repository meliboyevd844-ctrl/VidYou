import { useEffect, useState } from 'react';
import { getTrending } from '../api/youtube';
import VideoGrid from '../components/VideoGrid';
import './Search.css';

export default function Trending() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getTrending()
      .then((data) => {
        if (!cancelled) setVideos(data.videos);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="search-header">
        <span className="search-header__label">HOZIR TREND</span>
        <h2 className="search-header__query">Eng ko'p ko'rilayotgan videolar</h2>
      </div>
      <VideoGrid videos={videos} loading={loading} error={error} />
    </div>
  );
}
