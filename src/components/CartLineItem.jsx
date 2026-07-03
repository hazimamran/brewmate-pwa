import './CartLineItem.css';

export default function CartLineItem({ item, onIncrement, onDecrement, onRemove }) {
  const { name, variant, price, qty, image } = item;

  return (
    <div className="cart-line-item">
      <img className="cart-line-item__image" src={image} alt={name} />
      <div className="cart-line-item__body">
        <div className="cart-line-item__top">
          <div className="cart-line-item__info">
            <p className="cart-line-item__name">{name}</p>
            {variant && <p className="cart-line-item__variant">{variant}</p>}
          </div>
          {onRemove && (
            <button
              type="button"
              className="cart-line-item__remove"
              aria-label={`Remove ${name}`}
              onClick={onRemove}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
        <div className="cart-line-item__bottom">
          <p className="cart-line-item__price">RM {price.toFixed(2)}</p>
          <div className="cart-line-item__stepper">
            <button
              type="button"
              className="cart-line-item__step-btn"
              aria-label={`Decrease quantity of ${name}`}
              onClick={onDecrement}
            >
              −
            </button>
            <span className="cart-line-item__qty">{qty}</span>
            <button
              type="button"
              className="cart-line-item__step-btn"
              aria-label={`Increase quantity of ${name}`}
              onClick={onIncrement}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
