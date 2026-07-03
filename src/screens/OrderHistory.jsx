import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { demoOrderHistory } from './demoOrderData';
import './OrderHistory.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export default function OrderHistory() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const orders = useMemo(() => {
    if (filter === 'all') return demoOrderHistory;
    if (filter === 'completed') return demoOrderHistory.filter((o) => o.status === 'delivered');
    if (filter === 'cancelled') return demoOrderHistory.filter((o) => o.status === 'cancelled');
    if (filter === 'active') return demoOrderHistory.filter((o) => o.status === 'active');
    return demoOrderHistory;
  }, [filter]);

  const handleRate = (order) => {
    navigate('/rating-review', { state: { orderId: order.id } });
  };

  const handleReorder = (order) => {
    // Reordering is out of scope for this pass; navigate to the order's tracking
    // when active, otherwise just acknowledge via rating flow entry point.
    if (order.status === 'active') {
      navigate('/order-tracking');
    }
  };

  return (
    <div className="screen order-history-screen">
      <div className="order-history-header">
        <button type="button" className="order-history-back-btn" aria-label="Go back" onClick={() => navigate('/profile')}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="order-history-header__title">Order History</h1>
        <span className="order-history-header__spacer" />
      </div>

      <div className="order-history-filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`order-history-filter${filter === f.id ? ' order-history-filter--active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            <span>{f.label}</span>
            {filter === f.id && <span className="order-history-filter__underline" />}
          </button>
        ))}
      </div>

      <div className="order-history-list">
        {orders.length === 0 && (
          <p className="order-history-empty">No orders in this category yet.</p>
        )}
        {orders.map((order) => (
          <div key={order.id} className="order-history-card">
            <div className="order-history-card__top">
              <div className="order-history-card__info">
                <img className="order-history-card__thumb" src={order.image} alt={order.itemName} />
                <div className="order-history-card__meta">
                  <p className="order-history-card__date">{order.date}</p>
                  <p className="order-history-card__detail">
                    {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'} · RM {order.total.toFixed(2)}
                  </p>
                </div>
              </div>
              <span className={`order-history-status order-history-status--${order.status}`}>
                {order.status === 'delivered' ? 'Delivered' : order.status === 'cancelled' ? 'Cancelled' : 'Active'}
              </span>
            </div>
            <div className="order-history-card__actions">
              <button
                type="button"
                className="order-history-card__reorder"
                onClick={() => handleReorder(order)}
              >
                Reorder
              </button>
              <button
                type="button"
                className="order-history-card__rate"
                onClick={() => handleRate(order)}
              >
                Rate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
