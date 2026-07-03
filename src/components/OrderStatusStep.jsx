import './OrderStatusStep.css';

/**
 * A single step in an order-tracking progress list.
 * status: 'done' | 'current' | 'upcoming'
 */
export default function OrderStatusStep({ status, title, subtitle, isLast }) {
  return (
    <div className={`order-status-step order-status-step--${status}`}>
      <div className="order-status-step__rail">
        <span className="order-status-step__dot" />
        {!isLast && <span className="order-status-step__line" />}
      </div>
      <div className="order-status-step__text">
        <p className="order-status-step__title">{title}</p>
        {subtitle && <p className="order-status-step__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
