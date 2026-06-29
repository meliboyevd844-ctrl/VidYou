import VideoCard from './VideoCard';
import './VideoGrid.css';

const QUOTA_MSG =
  'YouTube API kunlik limiti tugadi. Limit har kuni UTC 00:00 da (O\'zbekiston vaqti bo\'yicha 05:00) tiklanadi. ' +
  'Agar tezda ishlatish kerak bo\'lsa, Google Cloud Console da yangi API kalit oling va backend/.env ga kiriting.';

export default function VideoGrid({ videos, loading, error }) {
  if (error) {
    const isQuota = error.toLowerCase().includes('quota') || error.includes('exceeded');
    return (
      <div className="video-grid__state">
        <div className="video-grid__state-icon">{isQuota ? '⏳' : '⚠️'}</div>
        <p className="video-grid__state-title">
          {isQuota ? 'API limiti tugadi' : 'Videolarni yuklab boʼlmadi'}
        </p>
        <p className="video-grid__state-text">
          {isQuota ? QUOTA_MSG : error}
        </p>
        {isQuota && (
          <a
            href="https://console.cloud.google.com/apis/credentials"
            target="_blank"
            rel="noreferrer"
            className="video-grid__state-link"
          >
            → Google Cloud Console'ga o'tish
          </a>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="video-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div className="video-skeleton" key={i}>
            <div className="video-skeleton__thumb" />
            <div className="video-skeleton__line video-skeleton__line--wide" />
            <div className="video-skeleton__line video-skeleton__line--narrow" />
          </div>
        ))}
      </div>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <div className="video-grid__state">
        <div className="video-grid__state-icon">🔍</div>
        <p className="video-grid__state-title">Hech narsa topilmadi</p>
        <p className="video-grid__state-text">Boshqa kalit soʼz bilan qidirib koʼring.</p>
      </div>
    );
  }

  return (
    <div className="video-grid">
      {videos.map((video) => (
        <VideoCard key={video.videoId} video={video} />
      ))}
    </div>
  );
}
