import { useNavigate } from 'react-router-dom';
import mapHome from '../assets/profile/map-home.png';
import mapWork from '../assets/profile/map-work.png';
import './Addresses.css';

const addresses = [
  {
    id: 'home',
    label: 'Home',
    detail: 'Riverside Drive, Apartment 4B, Nairobi',
    map: mapHome,
    icon: <HomeIcon />,
  },
  {
    id: 'work',
    label: 'Work',
    detail: 'Westlands Commercial Center, 12th Floor',
    map: mapWork,
    icon: <BriefcaseIcon />,
  },
];

export default function Addresses() {
  const navigate = useNavigate();

  return (
    <div className="screen addresses-screen">
      <div className="addresses-navbar">
        <button type="button" className="back-btn" onClick={() => navigate('/profile')} aria-label="Back">
          <BackIcon />
        </button>
        <h1 className="addresses-title">Saved Addresses</h1>
        <div className="addresses-navbar__spacer" />
      </div>

      <button type="button" className="add-new-btn">
        <span className="add-new-btn__icon">
          <PlusIcon />
        </span>
        <span>Add New Address</span>
      </button>

      {addresses.map((addr) => (
        <div className="address-card" key={addr.id}>
          <div className="address-card__top">
            <div className="address-card__info">
              <span className="address-card__icon">{addr.icon}</span>
              <div>
                <p className="address-card__label">{addr.label}</p>
                <p className="address-card__detail">{addr.detail}</p>
              </div>
            </div>
            <div className="address-card__actions">
              <button type="button" className="icon-btn" aria-label={`Edit ${addr.label}`}>
                <EditIcon />
              </button>
              <button type="button" className="icon-btn" aria-label={`Delete ${addr.label}`}>
                <TrashIcon />
              </button>
            </div>
          </div>
          <div className="address-card__map-wrap">
            <img src={addr.map} alt={`Map for ${addr.label}`} className="address-card__map" />
          </div>
        </div>
      ))}

      <button type="button" className="add-suggestion">
        <PlusCircleIcon />
        <span>Add 'Gym' or 'Other'</span>
      </button>

      <button type="button" className="addresses-fab" aria-label="Add address">
        <PlusIcon size={28} />
      </button>
    </div>
  );
}

function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PlusCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 10.5L12 3l9 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 12h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 20h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
