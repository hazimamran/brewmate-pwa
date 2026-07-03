import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import caramelMacchiato from '../assets/profile/fav-caramel-macchiato.png';
import oatMilkLatte from '../assets/profile/fav-oat-milk-latte.png';
import nitroColdBrew from '../assets/profile/fav-nitro-cold-brew.png';
import chocolateCroissant from '../assets/profile/fav-chocolate-croissant.png';
import './Favorites.css';

const demoItems = [
  { id: 'caramel-macchiato', name: 'Caramel Macchiato', price: 5.5, rating: 4.9, image: caramelMacchiato },
  { id: 'oat-milk-latte', name: 'Oat Milk Latte', price: 4.8, rating: 4.8, image: oatMilkLatte },
  { id: 'nitro-cold-brew', name: 'Nitro Cold Brew', price: 6.0, rating: 5.0, image: nitroColdBrew },
  { id: 'chocolate-croissant', name: 'Chocolate Croissant', price: 3.5, rating: 4.7, image: chocolateCroissant },
];

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useAppState();
  const [tab, setTab] = useState('items');

  // Demo: pre-seed this hardcoded list as favorited so the heart-toggle has
  // something to show off out of the box. Guarded with a ref (rather than
  // relying on an empty dependency array) so React 18 StrictMode's
  // mount->cleanup->mount dev cycle doesn't toggle these back off.
  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    seededRef.current = true;
    demoItems.forEach((item) => {
      if (!favorites.has(item.id)) toggleFavorite(item.id);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="screen favorites-screen">
      <div className="favorites-navbar">
        <button type="button" className="back-btn" onClick={() => navigate('/profile')} aria-label="Back">
          <BackIcon />
        </button>
        <h1 className="favorites-title">My Favorites</h1>
        <div className="favorites-navbar__spacer" />
      </div>

      <div className="segmented">
        <button
          type="button"
          className={`segmented__item${tab === 'items' ? ' segmented__item--active' : ''}`}
          onClick={() => setTab('items')}
        >
          Items
        </button>
        <button
          type="button"
          className={`segmented__item${tab === 'cafes' ? ' segmented__item--active' : ''}`}
          onClick={() => setTab('cafes')}
        >
          Cafés
        </button>
      </div>

      {tab === 'items' ? (
        <div className="favorites-grid">
          {demoItems.map((item) => (
            <div className="fav-card" key={item.id}>
              <div className="fav-card__image-wrap">
                <img src={item.image} alt={item.name} className="fav-card__image" />
                <button
                  type="button"
                  className={`fav-card__heart${favorites.has(item.id) ? ' fav-card__heart--active' : ''}`}
                  onClick={() => toggleFavorite(item.id)}
                  aria-label="Toggle favorite"
                >
                  <HeartIcon filled={favorites.has(item.id)} />
                </button>
              </div>
              <div className="fav-card__body">
                <p className="fav-card__name">{item.name}</p>
                <div className="fav-card__row">
                  <span className="fav-card__price">RM {item.price.toFixed(2)}</span>
                  <span className="fav-card__rating">
                    <StarIcon />
                    {item.rating.toFixed(1)}
                  </span>
                </div>
                <button type="button" className="fav-card__add">
                  <BagIcon />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="favorites-cafes-placeholder">
          <p>No saved cafés to show in this demo.</p>
        </div>
      )}

      <button type="button" className="favorites-empty-link" onClick={() => navigate('/favorites/empty')}>
        View empty state
      </button>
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

function HeartIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}>
      <path
        d="M12 20.5s-7.5-4.6-10-9.3C.6 8 2.2 4.5 5.5 3.7c2-.5 4 .3 5.2 2 .3.4.9.4 1.2 0 1.2-1.7 3.2-2.5 5.2-2 3.3.8 4.9 4.3 3.5 7.5-2.5 4.7-10 9.3-10 9.3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-star)">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.1 6.5L12 17.6 6.2 20.5l1.1-6.5-4.8-4.6 6.6-.9Z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M6 8h12l-1 12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
