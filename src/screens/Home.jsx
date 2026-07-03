import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import { products } from './menuData';
import './Home.css';

const categoryIcons = [
  { label: 'Espresso', icon: <CoffeeIcon /> },
  { label: 'Cold Brew', icon: <CoffeeIcon /> },
  { label: 'Pastry', icon: <DessertIcon /> },
  { label: 'Beans', icon: <BeanIcon /> },
  { label: 'Matcha', icon: <LeafIcon /> },
  { label: 'Tea', icon: <TeaIcon /> },
  { label: 'Equipment', icon: <ToolboxIcon /> },
  { label: 'Merch', icon: <ShirtIcon /> },
];

export default function Home() {
  const navigate = useNavigate();
  const featured = products.slice(0, 2);

  return (
    <div className="screen home-screen">
      <div className="home-topbar">
        <button type="button" className="home-location">
          <MapPinIcon />
          <span>Alor Setar, Kedah &#9662;</span>
        </button>
        <div className="home-actions">
          <button type="button" className="home-icon-btn" onClick={() => navigate('/search')} aria-label="Search">
            <SearchIcon />
          </button>
          <button type="button" className="home-icon-btn" onClick={() => navigate('/cart')} aria-label="Cart">
            <BagIcon />
          </button>
        </div>
      </div>

      <div className="home-hero">
        <div className="home-hero__blob" />
        <div className="home-hero__text">
          <h1>Good Morning, Alex &#9749;</h1>
          <p>It's a perfect day for a Flat White.</p>
        </div>
        <div className="home-hero__badge">
          <BeanIcon />
          <span>480 Beans</span>
        </div>
      </div>

      <section className="home-section">
        <div className="home-section__header">
          <h2>Featured Picks</h2>
          <button type="button" className="home-view-all" onClick={() => navigate('/menu')}>
            View All
          </button>
        </div>
        <div className="home-featured-scroll">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} variant="grid" />
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2>Categories</h2>
        <div className="home-categories">
          {categoryIcons.map((c) => (
            <button type="button" key={c.label} className="home-category" onClick={() => navigate('/menu')}>
              <span className="home-category__icon">{c.icon}</span>
              <span className="home-category__label">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}

function MapPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 20l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8 5.5c0-1 .7-1 .7-2M12 5.5c0-1 .7-1 .7-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CoffeeIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function DessertIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3 12h18l-1.5 7a2 2 0 0 1-2 1.5H6.5a2 2 0 0 1-2-1.5L3 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function BeanIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 21c5 0 8-4.5 8-9.2C20 6.7 16.5 3 12 3S4 6.7 4 11.8C4 16.5 7 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 3.2c-2 3-4.5 5.6-4.5 8.8 0 3.3 2.1 6.4 4.5 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M4 20c8 0 16-6 16-16-10 0-16 8-16 16Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 20c3-5 7-9 12-12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function TeaIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6 4c0 1-1 1-1 2M10 4c0 1-1 1-1 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ToolboxIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="9" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ShirtIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M8 4 4 7l2 3 2-1v11h8V9l2 1 2-3-4-3-2 2h-2L8 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
