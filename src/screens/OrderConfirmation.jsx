import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppState';
import { demoCartItems, demoOrder } from './demoOrderData';
import './OrderConfirmation.css';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const { cartItems } = useAppState();

  const items = cartItems.length === 0 ? demoCartItems : cartItems;
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="screen order-confirmation-screen">
      <div className="order-confirmation-content">
        <div className="order-confirmation-hero">
          <div className="order-confirmation-check">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M12 25l7 7 17-17" stroke="var(--color-status-success)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="order-confirmation-copy">
            <h1 className="order-confirmation-title">Order Placed!</h1>
            <p className="order-confirmation-subtitle">
              Your order #{demoOrder.id} has been confirmed and is being prepared.
            </p>
          </div>
          <span className="order-confirmation-eta">ETA: {demoOrder.etaMinutes} min</span>
        </div>

        <div className="order-confirmation-card">
          <p className="order-confirmation-card__title">Delivery to {demoOrder.address}</p>
          <p className="order-confirmation-card__detail">
            {itemCount} items · Paid via {demoOrder.paymentBrand} •••• {demoOrder.paymentLast4}
          </p>
        </div>

        <div className="order-confirmation-actions">
          <button type="button" className="order-confirmation-track-btn" onClick={() => navigate('/order-tracking')}>
            Track My Order
          </button>
          <button type="button" className="order-confirmation-home-btn" onClick={() => navigate('/home')}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
