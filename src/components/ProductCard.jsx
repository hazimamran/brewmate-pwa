import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

/**
 * Shared product card: thumbnail + category + name + price + star rating.
 * Used across Home, MenuList, and SearchFilters.
 *
 * variant:
 *  - "grid"       vertical card (Home "Featured Picks")
 *  - "row"        horizontal row with quick-add button (MenuList)
 *  - "row-compact" horizontal row without quick-add (SearchFilters results)
 */
export default function ProductCard({ product, variant = 'grid', onAdd }) {
  const navigate = useNavigate();

  const goToDetail = () => navigate(`/menu/detail?id=${product.id}`);

  if (variant === 'grid') {
    return (
      <button type="button" className="product-card product-card--grid" onClick={goToDetail}>
        <div className="product-card__image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-card__info">
          <p className="product-card__name">{product.name}</p>
          <div className="product-card__row">
            <span className="product-card__price">RM {product.price.toFixed(2)}</span>
            <span className="product-card__rating">
              <StarIcon /> {product.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <div className="product-card product-card--row" onClick={goToDetail} role="button" tabIndex={0}>
      <div className="product-card__image product-card__image--row">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-card__info product-card__info--row">
        <span className="product-card__category">{product.category}</span>
        <p className="product-card__title">{product.name}</p>
        <div className="product-card__meta">
          <span className="product-card__rating">
            <StarIcon /> {product.rating.toFixed(1)}
          </span>
          <span className="product-card__price product-card__price--row">RM {product.price.toFixed(2)}</span>
        </div>
      </div>
      {variant === 'row' && (
        <button
          type="button"
          className="product-card__add"
          onClick={(e) => {
            e.stopPropagation();
            onAdd ? onAdd(product) : navigate(`/menu/detail?id=${product.id}`);
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          <PlusIcon />
        </button>
      )}
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-star)">
      <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.9-6.3 3.9 1.7-7-5.4-4.7 7.1-.6L12 2.5z" />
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
