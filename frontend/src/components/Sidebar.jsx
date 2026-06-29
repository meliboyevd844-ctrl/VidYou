import { NavLink } from 'react-router-dom';
import './Sidebar.css';

// SVG Icons mapping
const icons = {
  home: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  ),
  shorts: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.73 5.43l-2.4-1.4a3 3 0 0 0-4.13 1.1L8.2 9.4 6 8.13a3 3 0 0 0-4.13 1.1L.47 12.5a3 3 0 0 0 1.1 4.13l2.4 1.4a3 3 0 0 0 4.13-1.1l3-4.28 2.2 1.28a3 3 0 0 0 4.13-1.1l1.4-2.4a3 3 0 0 0-1.1-4.13zM9 15v-6l5 3-5 3z" />
    </svg>
  ),
  subscriptions: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z" />
    </svg>
  ),
  you: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
    </svg>
  ),
  history: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8h-1.5z" />
    </svg>
  ),
  videos: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
    </svg>
  ),
  watchLater: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
    </svg>
  ),
  liked: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z" />
    </svg>
  ),
  trending: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.53 11.2c-.23-.3-.5-.58-.8-.85-.92-.85-2.22-1.37-2.66-2.58-.47-1.28-.08-2.63.5-3.73.12-.22.06-.48-.15-.62-.2-.13-.48-.08-.63.11C12.3 5.43 11 7.7 11 10.15c0 .35.03.7.07 1.05.07.5-.16.98-.58 1.25-.43.27-1 .28-1.42.02-.63-.38-1-.93-1.12-1.58-.1-.58-.33-1.13-.7-1.6-.14-.19-.4-.25-.6-.11-.13.08-.2.23-.2.38.07 2.13.9 4.3 2.5 5.86 3.1 3.03 8.16 3.03 11.26 0 1.8-1.77 2.4-4.5 1.12-6.52zm-5.4 7.3c-2 0-3.63-1.63-3.63-3.63 0-.67.18-1.32.53-1.89.07-.12.24-.14.34-.05.7.67 1.63 1.07 2.76 1.07 2 0 3.63-1.63 3.63-3.63 0-.82-.28-1.58-.75-2.19-.08-.1-.03-.25.08-.28.87.52 1.53 1.37 1.83 2.4.45 1.5-.02 3.15-1.18 4.29-1 .98-2.36 1.51-3.61 1.51z" />
    </svg>
  )
};

export default function Sidebar({ open }) {
  return (
    <aside className={`sidebar ${open ? 'sidebar--expanded' : 'sidebar--collapsed'}`}>
      {/* Mini Sidebar view (always when collapsed) */}
      <div className="sidebar__mini-content">
        <NavLink to="/" className={({ isActive }) => `sidebar__mini-link ${isActive ? 'sidebar__mini-link--active' : ''}`}>
          {icons.home}
          <span>Uy</span>
        </NavLink>
        <NavLink to="/shorts" className={({ isActive }) => `sidebar__mini-link ${isActive ? 'sidebar__mini-link--active' : ''}`}>
          {icons.shorts}
          <span>Shorts</span>
        </NavLink>
        <NavLink to="/subscriptions" className={({ isActive }) => `sidebar__mini-link ${isActive ? 'sidebar__mini-link--active' : ''}`}>
          {icons.subscriptions}
          <span>Obunalar</span>
        </NavLink>
        <NavLink to="/you" className={({ isActive }) => `sidebar__mini-link ${isActive ? 'sidebar__mini-link--active' : ''}`}>
          {icons.you}
          <span>Siz</span>
        </NavLink>
      </div>

      {/* Expanded Sidebar view */}
      <div className="sidebar__expanded-content">
        <div className="sidebar__section">
          <NavLink to="/" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.home}
            <span>Bosh sahifa</span>
          </NavLink>
          <NavLink to="/shorts" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.shorts}
            <span>Shorts</span>
          </NavLink>
          <NavLink to="/subscriptions" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.subscriptions}
            <span>Obunalar</span>
          </NavLink>
        </div>

        <hr className="sidebar__divider" />

        <div className="sidebar__section">
          <h3 className="sidebar__section-title">Siz</h3>
          <NavLink to="/you" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.you}
            <span>Siz</span>
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.history}
            <span>Tarix</span>
          </NavLink>
          <NavLink to="/my-videos" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.videos}
            <span>Videolaringiz</span>
          </NavLink>
          <NavLink to="/watch-later" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.watchLater}
            <span>Keyinroq ko'rish</span>
          </NavLink>
          <NavLink to="/liked" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.liked}
            <span>Yoqqan videolar</span>
          </NavLink>
        </div>

        <hr className="sidebar__divider" />

        <div className="sidebar__section">
          <h3 className="sidebar__section-title">Kashf eting</h3>
          <NavLink to="/trending" className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}>
            {icons.trending}
            <span>Trend</span>
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
