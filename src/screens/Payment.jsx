import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import { demoCartItems, demoFees } from './demoOrderData';
import './Payment.css';

const PAYMENT_METHODS = [
  { id: 'fpx', label: 'FPX (Online Banking)', sub: 'Pay via your bank account', icon: 'fpx' },
  { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard', icon: 'card' },
  { id: 'tng', label: "Touch 'n Go eWallet", sub: "Malaysia's #1 eWallet", icon: 'tng' },
  { id: 'grabpay', label: 'GrabPay', sub: 'Pay with GrabPay', icon: 'grabpay' },
  { id: 'boost', label: 'Boost', sub: 'Boost eWallet', icon: 'boost' },
];

function MethodIcon({ icon }) {
  if (icon === 'card') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (icon === 'fpx') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  const labels = { tng: 'TNG', grabpay: 'GP', boost: 'B' };
  const colors = { tng: '#14b8a6', grabpay: '#ff5f2d', boost: '#ff9f0a' };
  return (
    <div className="payment-method__badge" style={{ background: colors[icon] }}>
      {labels[icon]}
    </div>
  );
}

export default function Payment() {
  const navigate = useNavigate();
  const { cartItems } = useAppState();
  const [selected, setSelected] = useState('card');

  const items = cartItems.length === 0 ? demoCartItems : cartItems;
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );
  const total = subtotal + demoFees.deliveryFee + demoFees.serviceFee;

  return (
    <div className="screen payment-screen">
      <div>
        <div className="payment-header">
          <button type="button" className="payment-back-btn" aria-label="Go back" onClick={() => navigate('/checkout')}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <h1 className="payment-header__title">Payment</h1>
          <span className="payment-header__spacer" />
        </div>

        <div className="payment-body">
          <h2 className="payment-section-title">Select Payment Method</h2>

          <div className="payment-methods">
            {PAYMENT_METHODS.map((method) => {
              const isSelected = selected === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  className={`payment-method${isSelected ? ' payment-method--selected' : ''}`}
                  onClick={() => setSelected(method.id)}
                >
                  <MethodIcon icon={method.icon} />
                  <div className="payment-method__text">
                    <p className="payment-method__label">{method.label}</p>
                    <p className="payment-method__sub">{method.sub}</p>
                  </div>
                  <span className={`payment-method__radio${isSelected ? ' payment-method__radio--selected' : ''}`} />
                </button>
              );
            })}

            <button type="button" className="payment-add-card">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              Add New Card
            </button>
          </div>

          <div className="payment-divider" />

          <div className="payment-total-row">
            <span>Order Total</span>
            <span className="payment-total-row__value">RM {total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="payment-footer">
        <button type="button" className="payment-cta" onClick={() => navigate('/order-confirmation')}>
          Pay Now - RM {total.toFixed(2)}
        </button>
        <div className="payment-secure">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M7 1.5l4.5 1.6v3.1c0 3-1.9 5.3-4.5 6.3-2.6-1-4.5-3.3-4.5-6.3V3.1L7 1.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path d="M5 7l1.4 1.4L9.2 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Secured by SSL Encryption
        </div>
      </div>
    </div>
  );
}
