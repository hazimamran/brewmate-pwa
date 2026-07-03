import { useNavigate } from 'react-router-dom';
import OrderStatusStep from '../components/OrderStatusStep';
import { demoCourier, demoOrder } from './demoOrderData';
import './OrderTracking.css';

const STEPS = [
  { status: 'done', title: 'Preparing your brew...' },
  { status: 'current', title: 'On the way', subtitle: 'David is near the pick-up point' },
  { status: 'upcoming', title: 'Delivered' },
];

export default function OrderTracking() {
  const navigate = useNavigate();

  return (
    <div className="order-tracking-screen">
      <div className="order-tracking-map">
        <svg viewBox="0 0 390 320" className="order-tracking-map__svg" preserveAspectRatio="xMidYMid slice">
          <rect width="390" height="320" fill="var(--color-bg-surface-2)" />
          <g stroke="var(--color-border-strong)" strokeWidth="1.5">
            <line x1="0" y1="60" x2="390" y2="160" />
            <line x1="0" y1="220" x2="390" y2="90" />
            <line x1="80" y1="0" x2="200" y2="320" />
            <line x1="260" y1="0" x2="150" y2="320" />
          </g>
          <path
            d="M90 90 C 140 110, 150 150, 210 160 S 280 190, 300 230"
            fill="none"
            stroke="var(--color-brand-accent)"
            strokeWidth="3"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <circle cx="90" cy="90" r="9" fill="var(--color-text-primary)" />
          <circle cx="300" cy="230" r="9" fill="var(--color-brand-accent)" />
        </svg>
        <button type="button" className="order-tracking-back" aria-label="Go back" onClick={() => navigate(-1)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="order-tracking-sheet">
        <div className="order-tracking-sheet__handle" />

        <div className="order-tracking-sheet__body">
          <div className="order-tracking-eta-row">
            <div>
              <p className="order-tracking-eta-label">ESTIMATED DELIVERY</p>
              <p className="order-tracking-eta-value">10:15 AM</p>
            </div>
            <span className="order-tracking-eta-badge">12 min left</span>
          </div>

          <div className="order-tracking-courier">
            <img className="order-tracking-courier__photo" src={demoCourier.photo} alt={demoCourier.name} />
            <div className="order-tracking-courier__text">
              <p className="order-tracking-courier__name">{demoCourier.name}</p>
              <div className="order-tracking-courier__rating">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="var(--color-star)">
                  <path d="M6 0.5l1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.6l-3.3 1.9.8-3.7L.7 4.3l3.7-.4L6 .5Z" />
                </svg>
                <span>{demoCourier.rating} (Courier)</span>
              </div>
            </div>
            <div className="order-tracking-courier__actions">
              <button type="button" className="order-tracking-icon-btn" aria-label="Call courier">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M3.5 3h2.6l1 3.3-1.6 1.4a9 9 0 0 0 4.8 4.8l1.4-1.6 3.3 1v2.6c0 .8-.7 1.4-1.5 1.3A12.5 12.5 0 0 1 2.2 4.5c-.1-.8.5-1.5 1.3-1.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button type="button" className="order-tracking-icon-btn" aria-label="Message courier">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M2.5 3.5h13v8h-8L4 14v-2.5H2.5v-8Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="order-tracking-steps">
            {STEPS.map((step, i) => (
              <OrderStatusStep key={step.title} {...step} isLast={i === STEPS.length - 1} />
            ))}
          </div>

          <button type="button" className="order-tracking-rate-link" onClick={() => navigate('/rating-review')}>
            Rate your order #{demoOrder.id}
          </button>

          <button type="button" className="order-tracking-done-btn" onClick={() => navigate('/home')}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
