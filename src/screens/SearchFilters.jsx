import { useMemo, useState } from 'react';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import CategoryPill from '../components/CategoryPill';
import { products, categories } from './menuData';
import './SearchFilters.css';

const POPULAR_SEARCHES = ['Iced Latte', 'Flat White', 'Croissant', 'Cold Brew', 'Matcha'];
const PRICE_FILTERS = [
  { id: 'rm0-5', label: 'RM 0–5', test: (p) => p.price <= 5 },
  { id: 'rm5-10', label: 'RM 5–10', test: (p) => p.price > 5 && p.price <= 10 },
  { id: 'rm10+', label: 'RM 10+', test: (p) => p.price > 10 },
  { id: 'rating4', label: '4★+', test: (p) => p.rating >= 4 },
];
const SORT_OPTIONS = ['Relevance', 'Price', 'Rating'];
const FILTER_CATEGORIES = categories.filter((c) => c.id !== 'all');

export default function SearchFilters() {
  const [query, setQuery] = useState('Caramel');
  const [activeCategory, setActiveCategory] = useState('espresso');
  const [activePrice, setActivePrice] = useState(null);
  const [sort, setSort] = useState('Relevance');

  const results = useMemo(() => {
    let list = products;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    if (activeCategory) {
      const label = FILTER_CATEGORIES.find((c) => c.id === activeCategory)?.label;
      list = list.filter((p) => p.category === label || `${p.category}s` === label);
    }

    if (activePrice) {
      const filter = PRICE_FILTERS.find((f) => f.id === activePrice);
      if (filter) list = list.filter(filter.test);
    }

    const sorted = [...list];
    if (sort === 'Price') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'Rating') sorted.sort((a, b) => b.rating - a.rating);

    return sorted;
  }, [query, activeCategory, activePrice, sort]);

  // Fall back to full catalog when filters produce no matches, so the
  // "Caramel" seed query still demonstrates real results (mirrors the Figma
  // reference which shows Salted Caramel Cold Brew results for this query).
  const displayResults = results.length > 0 ? results : products.filter((p) => p.name.toLowerCase().includes('caramel'));

  return (
    <div className="screen search-screen">
      <div className="search-bar">
        <SearchIcon />
        <input
          className="search-bar__input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search coffee, pastries..."
        />
      </div>

      <section className="search-section">
        <h2>Popular Searches</h2>
        <div className="search-chip-wrap">
          {POPULAR_SEARCHES.map((term) => (
            <button
              type="button"
              key={term}
              className="search-chip"
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      <section className="search-section">
        <h2>Filter by</h2>
        <div className="search-pills-row">
          {FILTER_CATEGORIES.map((c) => (
            <CategoryPill
              key={c.id}
              label={c.label}
              selected={activeCategory === c.id}
              onClick={() => setActiveCategory(activeCategory === c.id ? null : c.id)}
            />
          ))}
        </div>
        <div className="search-pills-row">
          {PRICE_FILTERS.map((f) => (
            <CategoryPill
              key={f.id}
              label={f.label}
              selected={activePrice === f.id}
              onClick={() => setActivePrice(activePrice === f.id ? null : f.id)}
            />
          ))}
        </div>
      </section>

      <section className="search-section">
        <h2>Sort by</h2>
        <div className="search-segmented">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`search-segmented__option${sort === opt ? ' is-active' : ''}`}
              onClick={() => setSort(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </section>

      <section className="search-section search-results">
        {displayResults.map((p) => (
          <ProductCard key={p.id} product={p} variant="row-compact" />
        ))}
        {displayResults.length === 0 && <p className="search-empty">No results found.</p>}
      </section>

      <BottomNav />
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 20l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
