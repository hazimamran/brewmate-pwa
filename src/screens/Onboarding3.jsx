import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/onboarding/onboarding3-hero.png';
import './Onboarding.css';

export default function Onboarding3() {
  const navigate = useNavigate();

  return (
    <div className="screen onboarding-screen">
      <div className="onboarding-body">
        <div className="onboarding-hero">
          <img src={heroImage} alt="Coffee beans and stars forming a loyalty ring" className="onboarding-hero-image" />
        </div>

        <div className="onboarding-copy">
          <h1 className="onboarding-title">Earn Beans, Unlock Rewards</h1>
          <p className="onboarding-subtitle">
            Collect points on every purchase and redeem them for free drinks and exclusive drops.
          </p>
        </div>
      </div>

      <div className="onboarding-footer">
        <div className="onboarding-controls">
          <div className="onboarding-dots">
            <span className="onboarding-dot" />
            <span className="onboarding-dot" />
            <span className="onboarding-dot onboarding-dot-active" />
          </div>

          <button className="onboarding-get-started" onClick={() => navigate('/login')}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
