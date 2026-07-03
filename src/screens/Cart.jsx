import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import CartLineItem from '../components/CartLineItem';
import BottomNav from '../components/BottomNav';
import { demoCartItems, demoFees } from './demoOrderData';
import './Cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQty } = useAppState();
  const [promoCode, setPromoCode] = useState('');

  const usingDemoData = cartItems.length === 0;
  const items = usingDemoData ? demoCartItems : cartItems;

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );
  const deliveryFee = demoFees.deliveryFee;
  const serviceFee = demoFees.serviceFee;
  const total = subtotal + deliveryFee + serviceFee;

  const handleIncrement = (item) => {
    if (usingDemoData) return;
    updateQty(item.id, item.qty + 1);
  };

  const handleDecrement = (item) => {
    if (usingDemoData) return;
    if (item.qty <= 1) {
      removeFromCart(item.id);
    } else {
      updateQty(item.id, item.qty - 1);
    }
  };

  const handleRemove = (item) => {
    if (usingDemoData) return;
    removeFromCart(item.id);
  };

  return (
    <div className="screen cart-screen">
      <div className="cart-header">
        <button type="button" className="cart-back-btn" aria-label="Go back" onClick={() => navigate(-1)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="cart-header__title">My Cart</h1>
        <span className="cart-header__spacer" />
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p className="cart-empty__text">Your cart is empty.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <CartLineItem
                key={item.id}
                item={item}
                onIncrement={() => handleIncrement(item)}
                onDecrement={() => handleDecrement(item)}
                onRemove={() => handleRemove(item)}
              />
            ))}
          </div>

          <div className="cart-promo">
            <h2 className="cart-section-title">Promo Code</h2>
            <div className="cart-promo__row">
              <input
                className="cart-promo__input"
                type="text"
                placeholder="Enter code..."
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />
              <button type="button" className="cart-promo__apply">
                Apply
              </button>
            </div>
          </div>

          <div className="cart-summary">
            <div className="cart-summary__row">
              <span className="cart-summary__label">Subtotal</span>
              <span className="cart-summary__value">RM {subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary__row">
              <span className="cart-summary__label">Delivery Fee</span>
              <span className="cart-summary__value">RM {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="cart-summary__row">
              <span className="cart-summary__label">Service Fee</span>
              <span className="cart-summary__value">RM {serviceFee.toFixed(2)}</span>
            </div>
            <div className="cart-summary__divider" />
            <div className="cart-summary__row cart-summary__row--total">
              <span>Total</span>
              <span className="cart-summary__total-value">RM {total.toFixed(2)}</span>
            </div>
          </div>

          <button type="button" className="cart-checkout-btn" onClick={() => navigate('/checkout')}>
            Proceed to Checkout
          </button>
        </>
      )}

      <BottomNav />
    </div>
  );
}
