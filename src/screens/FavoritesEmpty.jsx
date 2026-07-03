import { useNavigate } from 'react-router-dom';
import './FavoritesEmpty.css';

export default function FavoritesEmpty() {
  const navigate = useNavigate();

  return (
    <div className="screen favorites-empty-screen">
      <div className="favorites-navbar">
        <button type="button" className="back-btn" onClick={() => navigate('/favorites')} aria-label="Back">
          <BackIcon />
        </button>
        <h1 className="favorites-title">My Favorites</h1>
        <div className="favorites-navbar__spacer" />
      </div>

      <div className="segmented">
        <button type="button" className="segmented__item">
          Items
        </button>
        <button type="button" className="segmented__item segmented__item--active">
          Cafés
        </button>
      </div>

      <div className="empty-state">
        <div className="empty-state__illu">
          <CoffeeIcon />
        </div>
        <div className="empty-state__copy">
          <p className="empty-state__title">No saved cafés yet</p>
          <p className="empty-state__body">Find and save your favorite coffee spots around you.</p>
        </div>
        <button type="button" className="empty-state__cta" onClick={() => navigate('/menu')}>
          Browse Cafés
        </button>
      </div>
    </div>
  );
}

function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CoffeeIcon() {
  return (
    <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
      <path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 6c0-1 .7-1 .7-2M12 6c0-1 .7-1 .7-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
