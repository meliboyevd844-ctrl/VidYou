import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchVideos } from '../api/youtube';
import VideoGrid from '../components/VideoGrid';
import './Search.css';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    searchVideos(query)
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
  }, [query]);

  return (
    <div>
      <div className="search-header">
        <span className="search-header__label">QIDIRUV NATIJALARI</span>
        <h2 className="search-header__query">&ldquo;{query}&rdquo;</h2>
      </div>
      <VideoGrid videos={videos} loading={loading} error={error} />
    </div>
  );
}
