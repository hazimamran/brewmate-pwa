import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import { getProductById } from './menuData';
import './MenuDetail.css';

const SIZES = ['Small', 'Medium', 'Large'];
const MILKS = ['Whole', 'Skim', 'Oat', 'Almond'];

export default function MenuDetail() {
  const navigate = useNavigate();
  const { addToCart, favorites, toggleFavorite } = useAppState();
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const product = useMemo(() => getProductById(productId), [productId]);

  const [size, setSize] = useState('Medium');
  const [milk, setMilk] = useState('Oat');
  const [qty, setQty] = useState(1);

  const isFavorite = favorites.has(product.id);
  const total = (product.price * qty).toFixed(2);

  const handleAddToCart = () => {
    addToCart({ ...product, size, milk, qty });
    navigate('/cart');
  };

  return (
    <div className="menu-detail-screen">
      <div className="menu-detail-hero">
        <img src={product.image} alt={product.name} />
        <div className="menu-detail-hero__scrim" />
        <div className="menu-detail-hero__bar">
          <button type="button" className="menu-detail-round-btn" onClick={() => navigate(-1)} aria-label="Back">
            <ArrowLeftIcon />
          </button>
          <button type="button" className="menu-detail-round-btn" aria-label="Share">
            <ShareIcon />
          </button>
        </div>
      </div>

      <div className="menu-detail-sheet">
        <div className="menu-detail-head">
          <div className="menu-detail-title-row">
            <h1>{product.name}</h1>
            <button
              type="button"
              className={`menu-detail-heart${isFavorite ? ' is-active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              aria-label="Toggle favorite"
            >
              <HeartIcon filled={isFavorite} />
            </button>
          </div>
          <div className="menu-detail-rating">
            <StarIcon />
            <span className="menu-detail-rating__value">{product.rating.toFixed(1)}</span>
            <span className="menu-detail-rating__count">({product.reviews}+ reviews)</span>
          </div>
          <p className="menu-detail-description">{product.description}</p>
        </div>

        <div className="menu-detail-group">
          <p className="menu-detail-label">SIZE</p>
          <div className="menu-detail-size-row">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                className={`menu-detail-size-btn${size === s ? ' is-selected' : ''}`}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-detail-group">
          <p className="menu-detail-label">MILK TYPE</p>
          <div className="menu-detail-milk-row">
            {MILKS.map((m) => (
              <button
                key={m}
                type="button"
                className={`menu-detail-milk-btn${milk === m ? ' is-selected' : ''}`}
                onClick={() => setMilk(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="menu-detail-cta-bar">
        <div className="menu-detail-stepper">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
            <MinusIcon />
          </button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
            <PlusIcon />
          </button>
        </div>
        <button type="button" className="menu-detail-add-btn" onClick={handleAddToCart}>
          Add to Cart &mdash; RM {total}
        </button>
      </div>
    </div>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 3v12M12 3l4 4M12 3 8 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? 'var(--color-brand-accent)' : 'none'}>
      <path
        d="M12 21s-7.5-4.9-10-9.3C.5 8.4 2.4 5 6 5c2 0 3.4 1 6 3.6C14.6 6 16 5 18 5c3.6 0 5.5 3.4 4 6.7C19.5 16.1 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-star)">
      <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7-5.4-4.7 7.1-.6L12 2.5z" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
