import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import { demoCartItems, demoFees } from './demoOrderData';
import './Checkout.css';

const DELIVERY_OPTIONS = [
  { id: 'asap', label: 'ASAP (25 min)' },
  { id: 'schedule', label: 'Schedule' },
];

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems } = useAppState();
  const [deliveryOption, setDeliveryOption] = useState('asap');
  const [instructions, setInstructions] = useState('');

  const items = cartItems.length === 0 ? demoCartItems : cartItems;
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );
  const totalFees = demoFees.deliveryFee + demoFees.serviceFee;

  return (
    <div className="screen checkout-screen">
      <div className="checkout-header">
        <button type="button" className="checkout-back-btn" aria-label="Go back" onClick={() => navigate(-1)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="checkout-header__title">Checkout</h1>
        <span className="checkout-header__spacer" />
      </div>

      <div className="checkout-section">
        <div className="checkout-section__row">
          <h2 className="checkout-section-title">Deliver To</h2>
          <button type="button" className="checkout-link-btn">Edit</button>
        </div>
        <div className="checkout-address-card">
          <div className="checkout-address-card__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 18s6-5.2 6-9.6A6 6 0 0 0 4 8.4C4 12.8 10 18 10 18Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="8.4" r="2" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
          <div className="checkout-address-card__text">
            <p className="checkout-address-card__name">Home</p>
            <p className="checkout-address-card__detail">Kenyatta Ave, Nairobi CBD</p>
          </div>
        </div>
      </div>

      <div className="checkout-section">
        <h2 className="checkout-section-title">Delivery Time</h2>
        <div className="checkout-delivery-options">
          {DELIVERY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`checkout-delivery-pill${deliveryOption === opt.id ? ' checkout-delivery-pill--active' : ''}`}
              onClick={() => setDeliveryOption(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="checkout-section">
        <div className="checkout-section__row">
          <h2 className="checkout-section-title">Order Summary</h2>
          <button type="button" className="checkout-link-btn" onClick={() => navigate('/cart')}>
            View List
          </button>
        </div>
        <div className="checkout-summary-card">
          <div className="checkout-summary-card__row">
            <span>Subtotal ({itemCount} items)</span>
            <span className="checkout-summary-card__value">RM {subtotal.toFixed(2)}</span>
          </div>
          <div className="checkout-summary-card__row">
            <span>Total Fees</span>
            <span className="checkout-summary-card__value">RM {totalFees.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="checkout-section">
        <h2 className="checkout-section-title">Special Instructions</h2>
        <textarea
          className="checkout-instructions"
          placeholder="Leave at the door, please..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />
      </div>

      <button type="button" className="checkout-cta" onClick={() => navigate('/payment')}>
        Continue to Payment
      </button>
    </div>
  );
}
