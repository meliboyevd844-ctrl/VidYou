import { Link } from 'react-router-dom';
import { formatViewCount, formatTimeAgo } from '../utils/format';
import './VideoCard.css';

export default function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.videoId}`} className="video-card">
      <div className="video-card__thumb">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            onError={(e) => {
              e.target.src = `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`;
            }}
          />
        ) : (
          <img
            src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
            alt={video.title}
            loading="lazy"
          />
        )}
        {video.live ? (
          <span className="video-card__duration video-card__duration--live">JONLI</span>
        ) : (
          video.length && <span className="video-card__duration">{video.length}</span>
        )}
      </div>
      <div className="video-card__meta">
        <div className="video-card__avatar">
          {video.channelThumbnail ? (
            <img
              src={video.channelThumbnail}
              alt={video.channelTitle}
              referrerPolicy="no-referrer"
            />
          ) : (
            <span>{video.channelTitle?.[0]?.toUpperCase() || '?'}</span>
          )}
        </div>
        <div className="video-card__info-row">
          <div className="video-card__info">
            <h3 className="video-card__title" title={video.title}>{video.title}</h3>
            <p className="video-card__channel">{video.channelTitle}</p>
            <p className="video-card__stats">
              {video.viewCount != null && (
                <span>{formatViewCount(video.viewCount)}</span>
              )}
              {video.viewCount != null && video.publishedAt && (
                <span className="video-card__dot">&bull;</span>
              )}
              {video.publishedAt && (
                <span>{formatTimeAgo(video.publishedAt)}</span>
              )}
            </p>
          </div>
          <button className="video-card__options-btn" aria-label="Batafsil" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}
