import { useEffect, useState } from 'react';
import { getComments } from '../api/youtube';
import { formatCount, formatTimeAgo } from '../utils/format';
import './CommentsList.css';

export default function CommentsList({ videoId, initialToken, totalCount }) {
  const [comments, setComments] = useState([]);
  const [nextToken, setNextToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setComments([]);
    setLoading(true);
    setError(null);
    setNextToken(null);

    // Izohlar yopiq bo'lsa (commentsCount === 0) yuklamaymiz
    if (totalCount === 0) {
      setLoading(false);
      return;
    }

    getComments(videoId)
      .then((data) => {
        if (cancelled) return;
        setComments(data.comments || []);
        setNextToken(data.nextPageToken || null);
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
  }, [videoId, totalCount]);

  function loadMore() {
    if (!nextToken || loadingMore) return;
    setLoadingMore(true);
    getComments(videoId, nextToken)
      .then((data) => {
        setComments((prev) => [...prev, ...(data.comments || [])]);
        setNextToken(data.nextPageToken || null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoadingMore(false));
  }

  return (
    <section className="comments">
      <div className="comments__header">
        <span>IZOHLAR</span>
        {totalCount != null && totalCount > 0 && (
          <span className="comments__count">{formatCount(totalCount)}</span>
        )}
      </div>

      {loading && <div className="comments__loading">Izohlar yuklanmoqda…</div>}

      {error && (
        <div className="comments__error">
          Izohlarni yuklab bo'lmadi — ular o'chirilgan yoki cheklangan bo'lishi mumkin.
        </div>
      )}

      {!loading && !error && comments.length === 0 && (
        <div className="comments__empty">Bu videoda izohlar mavjud emas yoki o'chirilgan.</div>
      )}

      <ul className="comments__list">
        {comments.map((c, idx) => (
          <li className="comment" key={c.id || idx}>
            <div className="comment__avatar">
              {c.authorThumbnail ? (
                <img src={c.authorThumbnail} alt={c.author} referrerPolicy="no-referrer" />
              ) : (
                <span>{c.author?.[0]?.toUpperCase() || '?'}</span>
              )}
            </div>
            <div className="comment__body">
              <p className="comment__meta">
                <span className="comment__author">
                  {c.author}
                  {c.authorIsChannelOwner && (
                    <span className="comment__owner-tag">muallif</span>
                  )}
                </span>
                {c.publishedDate && (
                  <span className="comment__date">{formatTimeAgo(c.publishedDate)}</span>
                )}
              </p>
              <p
                className="comment__text"
                dangerouslySetInnerHTML={{ __html: c.text }}
              />
              {c.likes > 0 && (
                <p className="comment__likes">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0l4.5-8a2 2 0 0 1 3.6 1.2L14 9h5a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {formatCount(c.likes)}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {nextToken && (
        <button
          className="comments__load-more"
          onClick={loadMore}
          disabled={loadingMore}
        >
          {loadingMore ? 'Yuklanmoqda…' : "Yana izohlarni ko'rsat"}
        </button>
      )}
    </section>
  );
}
