import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { demoReviewTarget, demoReviewPhotos } from './demoOrderData';
import './RatingReview.css';

const MOOD_OPTIONS = [
  { id: 'loved', label: '😍 Loved it' },
  { id: 'good', label: '👍 Good' },
  { id: 'okay', label: '😐 Okay' },
];

export default function RatingReview() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(4);
  const [mood, setMood] = useState('loved');
  const [review, setReview] = useState('');

  return (
    <div className="screen rating-review-screen">
      <div className="rating-review-header">
        <button type="button" className="rating-review-back-btn" aria-label="Go back" onClick={() => navigate(-1)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 4.5L6 10l6.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="rating-review-header__title">Rate Your Order</h1>
        <span className="rating-review-header__spacer" />
      </div>

      <div className="rating-review-body">
        <div className="rating-review-order-card">
          <img className="rating-review-order-card__image" src={demoReviewTarget.image} alt={demoReviewTarget.itemName} />
          <div className="rating-review-order-card__text">
            <p className="rating-review-order-card__name">{demoReviewTarget.itemName}</p>
            <p className="rating-review-order-card__id">Order #{demoReviewTarget.orderId}</p>
          </div>
        </div>

        <div className="rating-review-rating-block">
          <div className="rating-review-stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className="rating-review-star-btn"
                aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
                onClick={() => setRating(n)}
              >
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <path
                    d="M18 3l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3L18 26.5 8.7 31.5l1.8-10.3-7.5-7.3 10.4-1.5L18 3Z"
                    fill={n <= rating ? 'var(--color-star)' : 'none'}
                    stroke="var(--color-star)"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>

          <div className="rating-review-mood">
            <p className="rating-review-mood__label">How was your coffee?</p>
            <div className="rating-review-mood__options">
              {MOOD_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`rating-review-mood__pill${mood === opt.id ? ' rating-review-mood__pill--active' : ''}`}
                  onClick={() => setMood(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rating-review-section">
          <h2 className="rating-review-section-title">Write a review</h2>
          <textarea
            className="rating-review-textarea"
            placeholder="Share your experience..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
        </div>

        <div className="rating-review-section">
          <h2 className="rating-review-section-title">Add Photos</h2>
          <div className="rating-review-photos">
            <button type="button" className="rating-review-photo-slot" aria-label="Take a photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 8h3l1.5-2h7L17 8h3v11H4V8Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="13.5" r="3.2" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button type="button" className="rating-review-photo-slot" aria-label="Choose from gallery">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="8.5" cy="9.5" r="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M4 17l5-5 3.5 3.5L16 12l4 5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </button>
            {demoReviewPhotos.map((photo) => (
              <img key={photo} className="rating-review-photo-preview" src={photo} alt="Review attachment" />
            ))}
          </div>
        </div>

        <div className="rating-review-footer">
          <button type="button" className="rating-review-submit-btn" onClick={() => navigate('/order-history')}>
            Submit Review
          </button>
          <button type="button" className="rating-review-skip-btn" onClick={() => navigate('/order-history')}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
