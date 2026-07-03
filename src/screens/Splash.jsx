import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/onboarding/splash-hero.png';
import './Splash.css';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding/1');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="screen splash-screen">
      <div className="splash-hero">
        <img src={heroImage} alt="" className="splash-hero-image" />
        <div className="splash-hero-scrim" />
      </div>

      <div className="splash-content">
        <div className="splash-logo-container">
          <div className="splash-logo-mark">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 20h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10v-8Z" stroke="var(--color-brand-accent)" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M34 22h2a5 5 0 0 1 0 10h-2" stroke="var(--color-brand-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 8c0 2-2 2-2 4s2 2 2 4" stroke="var(--color-brand-accent)" strokeWidth="2" strokeLinecap="round" />
              <path d="M24 8c0 2-2 2-2 4s2 2 2 4" stroke="var(--color-brand-accent)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="splash-title">BrewMate</p>
        </div>

        <div className="splash-actions">
          <button className="btn-primary" onClick={() => navigate('/onboarding/1')}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
