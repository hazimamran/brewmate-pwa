import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/onboarding/onboarding1-hero.png';
import './Onboarding.css';

export default function Onboarding1() {
  const navigate = useNavigate();

  return (
    <div className="screen onboarding-screen">
      <div className="onboarding-body">
        <div className="onboarding-hero">
          <img src={heroImage} alt="Freshly brewed coffee" className="onboarding-hero-image" />
        </div>

        <div className="onboarding-copy">
          <h1 className="onboarding-title">Specialty Coffee, Delivered Fast</h1>
          <p className="onboarding-subtitle">
            Expertly roasted beans and precision-crafted beverages at your doorstep in minutes.
          </p>
        </div>
      </div>

      <div className="onboarding-footer">
        <div className="onboarding-controls">
          <div className="onboarding-dots">
            <span className="onboarding-dot onboarding-dot-active" />
            <span className="onboarding-dot" />
            <span className="onboarding-dot" />
          </div>

          <div className="onboarding-actions">
            <button className="onboarding-skip" onClick={() => navigate('/login')}>
              Skip
            </button>
            <button className="onboarding-next" onClick={() => navigate('/onboarding/2')}>
              Next
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.75 3.75 12 9l-5.25 5.25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
