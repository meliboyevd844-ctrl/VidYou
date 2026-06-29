import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVideo, getRelatedVideos } from '../api/youtube';
import { formatViewCount, formatCount, formatTimeAgo } from '../utils/format';
import CommentsList from '../components/CommentsList';
import './Watch.css';

export default function Watch() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setVideo(null);
    setRelated([]);
    setShowFullDesc(false);

    Promise.all([getVideo(id), getRelatedVideos(id)])
      .then(([videoData, relatedData]) => {
        if (cancelled) return;
        setVideo(videoData);
        setRelated(relatedData.videos || []);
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
  }, [id]);

  if (loading) {
    return (
      <div className="watch__loading">
        <div className="watch__spinner" />
        <p>Video yuklanmoqda…</p>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="watch__loading">
        <p>⚠️ Video topilmadi{error ? `: ${error}` : ''}</p>
        <Link to="/" className="watch__back-link">← Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const publishedLabel = video.publishedDate || video.publishedAt;

  return (
    <div className="watch">
      <div className="watch__main">
        {/* Video Player */}
        <div className="watch__player">
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h1 className="watch__title">{video.title}</h1>

        {/* Kanal va statistika */}
        <div className="watch__channel-row">
          <div className="watch__channel">
            <div className="watch__avatar">
              {video.channelThumbnail ? (
                <img src={video.channelThumbnail} alt={video.channelTitle} referrerPolicy="no-referrer" />
              ) : (
                video.channelTitle?.[0]?.toUpperCase() || '?'
              )}
            </div>
            <div>
              <p className="watch__channel-name">
                {video.channelTitle}
                {video.channelVerified && (
                  <svg
                    className="watch__verified"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-label="Tasdiqlangan kanal"
                  >
                    <path
                      d="M12 2l2.4 1.6 2.8-.4 1.2 2.6 2.6 1.2-.4 2.8L22 12l-1.6 2.4.4 2.8-2.6 1.2-1.2 2.6-2.8-.4L12 22l-2.4-1.6-2.8.4-1.2-2.6-2.6-1.2.4-2.8L2 12l1.6-2.4-.4-2.8 2.6-1.2 1.2-2.6 2.8.4z"
                      fill="var(--signal)"
                    />
                    <path
                      d="M8.5 12.2l2.5 2.5 4.5-5"
                      stroke="var(--bg)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </p>
              {video.channelSubscribers && (
                <p className="watch__subscribers">{video.channelSubscribers}</p>
              )}
            </div>
          </div>

          <div className="watch__stats-right">
            {video.viewCount != null && (
              <span className="watch__views">{formatViewCount(video.viewCount)}</span>
            )}
            {video.likeCount != null && (
              <span className="watch__likes">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0l4.5-8a2 2 0 0 1 3.6 1.2L14 9h5a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
                {formatCount(video.likeCount)}
              </span>
            )}
          </div>
        </div>

        {/* Tavsif */}
        <div className="watch__description">
          <p className={showFullDesc ? '' : 'watch__description-text--clamped'}>
            {video.description || 'Tavsir mavjud emas.'}
          </p>
          {video.description && video.description.length > 160 && (
            <button
              className="watch__more-btn"
              onClick={() => setShowFullDesc((v) => !v)}
            >
              {showFullDesc ? 'Kamroq' : "Ko'proq"}
            </button>
          )}
          {publishedLabel && (
            <p className="watch__published">{formatTimeAgo(publishedLabel)}</p>
          )}
        </div>

        {/* Izohlar */}
        <CommentsList
          videoId={video.videoId}
          totalCount={video.commentsCount}
        />
      </div>

      {/* O'xshash videolar */}
      <aside className="watch__related">
        <span className="watch__related-label">O'XSHASH VIDEOLAR</span>
        {related.length === 0 && (
          <p className="watch__related-empty">O'xshash videolar yuklanmoqda…</p>
        )}
        {related.map((v) => (
          <Link to={`/watch/${v.videoId}`} key={v.videoId} className="related-card">
            <div className="related-card__thumb">
              <img
                src={v.thumbnail}
                alt={v.title}
                loading="lazy"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              {v.length && <span className="related-card__duration">{v.length}</span>}
            </div>
            <div className="related-card__info">
              <h4>{v.title}</h4>
              <p>{v.channelTitle}</p>
              {v.viewCount != null && (
                <p className="related-card__views">{formatViewCount(v.viewCount)}</p>
              )}
            </div>
          </Link>
        ))}
      </aside>
    </div>
  );
}
