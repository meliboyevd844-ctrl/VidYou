import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header({ onToggleSidebar }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <header className="header">
      <div className="header__left">
        <button
          className="header__icon-btn header__menu-toggle"
          aria-label="Menyuni ochish"
          onClick={onToggleSidebar}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <a href="/" className="header__logo">
          <svg viewBox="0 0 24 24" width="30" height="30" className="header__logo-svg">
            <path d="M23.498 6.163c-.272-1.022-1.074-1.824-2.096-2.097C19.548 3.53 12 3.53 12 3.53s-7.548 0-9.402.536C1.576 4.34 1.024 5.14 1.024 6.163 1 8.01 1 12 1 12s0 3.99.536 5.837c.272 1.022 1.074 1.824 2.096 2.097 1.854.536 9.402.536 9.402.536s7.548 0 9.402-.536c1.022-.273 1.824-1.075 2.096-2.097.536-1.847.536-5.837.536-5.837s0-3.99-.536-5.837z" fill="#FF0000" />
            <polygon points="9.745 15.02 15.587 12 9.745 8.98" fill="#FFFFFF" />
          </svg>
          <span className="header__logo-text">YouTube</span>
        </a>
      </div>

      <div className="header__center">
        <form className="header__search" onSubmit={handleSubmit}>
          <div className="header__search-input-wrapper">
            <input
              type="text"
              placeholder="Qidiruv"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Video qidirish"
            />
            <button type="button" className="header__keyboard-btn" aria-label="Virtual klaviatura">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-3 0h2v2H5v-2zm0-3h2v2H5V8zm3 6h8v2H8v-2zm8-3h2v2h-2v-2zm0-3h2v2h-2V8zm3 3h2v2h-2v-2zm0-3h2v2h-2V8z"/>
              </svg>
            </button>
          </div>
          <button type="submit" className="header__search-submit-btn" aria-label="Qidirish">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </form>
        <button className="header__mic-btn" aria-label="Ovozli qidiruv">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
          </svg>
        </button>
      </div>

      <div className="header__right">
        <button className="header__create-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
          <span>Yaratish</span>
        </button>
        <button className="header__icon-btn header__notification-btn" aria-label="Bildirishnomalar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
          </svg>
        </button>
        <div className="header__profile">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80"
            alt="Foydalanuvchi avatari"
          />
        </div>
      </div>
    </header>
  );
}
