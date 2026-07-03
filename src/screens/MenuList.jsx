import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import CategoryPill from '../components/CategoryPill';
import { useAppState } from '../context/AppState';
import { products, categories } from './menuData';
import './MenuList.css';

export default function MenuList() {
  const navigate = useNavigate();
  const { addToCart } = useAppState();
  const [activeCategory, setActiveCategory] = useState('all');
  const [sort, setSort] = useState('recommended');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return products;
    const label = categories.find((c) => c.id === activeCategory)?.label;
    return products.filter((p) => p.category === label || `${p.category}s` === label);
  }, [activeCategory]);

  return (
    <div className="screen menu-list-screen">
      <h1 className="screen-title menu-list-title">Menu</h1>

      <div className="menu-list-pills">
        {categories.map((c) => (
          <CategoryPill
            key={c.id}
            label={c.label}
            selected={activeCategory === c.id}
            onClick={() => setActiveCategory(c.id)}
          />
        ))}
      </div>

      <div className="menu-list-toolbar">
        <button type="button" className="menu-list-filters">
          <SlidersIcon />
          <span>Filters</span>
        </button>
        <button
          type="button"
          className="menu-list-sort"
          onClick={() => setSort(sort === 'recommended' ? 'price' : 'recommended')}
        >
          <span>{sort === 'recommended' ? 'Recommended' : 'Price'}</span>
          <ChevronDownIcon />
        </button>
      </div>

      <div className="menu-list-items">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} variant="row" onAdd={(item) => addToCart({ ...item, qty: 1 })} />
        ))}
        {filtered.length === 0 && (
          <p className="menu-list-empty">No items in this category yet.</p>
        )}
      </div>

      <BottomNav />
    </div>
  );
}

function SlidersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h13M21 18h0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="6" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
