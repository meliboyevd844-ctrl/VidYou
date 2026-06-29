import { useEffect, useState } from 'react';
import { getTrending, searchVideos } from '../api/youtube';
import VideoGrid from '../components/VideoGrid';
import Chips from '../components/Chips';

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Hammasi');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const fetchPromise = activeCategory === 'Hammasi'
      ? getTrending()
      : searchVideos(activeCategory);

    fetchPromise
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
  }, [activeCategory]);

  return (
    <div className="home-page">
      <Chips activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <div style={{ padding: '0 24px 24px' }}>
        <VideoGrid videos={videos} loading={loading} error={error} />
      </div>
    </div>
  );
}
