import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import ProfileRow from '../components/ProfileRow';
import avatar from '../assets/profile/avatar.png';
import './Profile.css';

const stats = [
  { label: 'Orders', value: 24 },
  { label: 'Favorites', value: 12 },
  { label: 'Reviews', value: 8 },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="screen profile-screen">
      <h1 className="screen-title">Profile</h1>

      <div className="profile-hero">
        <div className="profile-avatar-ring">
          <img src={avatar} alt="Alex Mwangi" className="profile-avatar" />
        </div>
        <div className="profile-name-block">
          <p className="profile-name">Alex Mwangi</p>
          <p className="profile-email">alex.mwangi@email.com</p>
        </div>
        <button type="button" className="profile-edit-btn">
          Edit Profile
        </button>
      </div>

      <div className="reward-card">
        <div className="reward-card__glow" />
        <div className="reward-card__top">
          <div>
            <p className="reward-card__eyebrow">BrewMate Rewards</p>
            <p className="reward-card__title">Gold Member</p>
          </div>
          <div className="reward-card__beans">
            <BeanIcon />
            <span>340</span>
          </div>
        </div>
        <div className="reward-card__progress">
          <div className="reward-card__track">
            <div className="reward-card__fill" style={{ width: '60%' }} />
          </div>
          <p className="reward-card__caption">160 beans to next reward</p>
        </div>
      </div>

      <div className="stats-row">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <p className="stat-card__value">{s.value}</p>
            <p className="stat-card__label">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="menu-list">
        <ProfileRow icon={<OrdersIcon />} label="My Orders" onClick={() => navigate('/order-history')} />
        <ProfileRow icon={<CardIcon />} label="Payment Methods" onClick={() => navigate('/settings')} />
        <ProfileRow icon={<PinIcon />} label="Addresses" onClick={() => navigate('/profile/addresses')} />
        <ProfileRow icon={<BellIcon />} label="Notifications" onClick={() => navigate('/notifications')} />
        <ProfileRow icon={<HelpIcon />} label="Help & Support" onClick={() => navigate('/settings')} />
        <ProfileRow
          icon={<LogOutIcon />}
          label="Sign Out"
          showChevron={false}
          danger
          bordered={false}
          onClick={() => navigate('/login')}
        />
      </div>

      <BottomNav />
    </div>
  );
}

function BeanIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C7 2 3 6.5 3 11.5S7 21 12 21s9-4.5 9-9.5S17 2 12 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M12 3.5c-2.5 2-4 5-4 8s1.5 6 4 8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10h18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 22s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 16v-5a6 6 0 1 0-12 0v5l-1.5 2.5h15L18 16Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M10 21a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.35-1 .8-1 1.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

function LogOutIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
