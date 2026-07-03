import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Notifications.css';

const filters = ['All', 'Orders', 'Promotions', 'Reminders'];

const todayNotifs = [
  {
    id: 1,
    icon: <OrdersIcon />,
    tone: 'gold',
    title: 'Your order is on the way!',
    body: 'Rider is heading to Westlands Commercial Center.',
    time: '10:24 AM',
    unread: true,
  },
  {
    id: 2,
    icon: <TagIcon />,
    tone: 'accent',
    title: '2-for-1 Cold Brew today only',
    body: 'Grab a mate and visit BrewMate Riverside.',
    time: '09:00 AM',
    unread: true,
  },
];

const yesterdayNotifs = [
  {
    id: 3,
    icon: <ClockIcon />,
    tone: 'primary',
    title: "Don't forget your morning coffee ☕",
    body: 'Reorder your regular Oat Milk Latte.',
    time: '07:30 AM',
    unread: false,
  },
];

export default function Notifications() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="screen notifications-screen">
      <div className="notifications-navbar">
        <button type="button" className="back-btn" onClick={() => navigate('/profile')} aria-label="Back">
          <BackIcon />
        </button>
        <h1 className="notifications-title">Notifications</h1>
        <button type="button" className="mark-read-btn">
          Mark all as read
        </button>
      </div>

      <div className="notif-filters">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`notif-filter${activeFilter === f ? ' notif-filter--active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="notif-list">
        <section className="notif-section">
          <p className="notif-section__label">Today</p>
          {todayNotifs.map((n) => (
            <NotifCard key={n.id} notif={n} />
          ))}
        </section>
        <section className="notif-section">
          <p className="notif-section__label">Yesterday</p>
          {yesterdayNotifs.map((n) => (
            <NotifCard key={n.id} notif={n} muted />
          ))}
        </section>
      </div>
    </div>
  );
}

function NotifCard({ notif, muted }) {
  return (
    <div className={`notif-card${muted ? ' notif-card--muted' : ''}`}>
      <span className={`notif-card__icon notif-card__icon--${notif.tone}`}>{notif.icon}</span>
      <div className="notif-card__body">
        <div className="notif-card__row">
          <p className="notif-card__title">{notif.title}</p>
          {notif.unread && <span className="notif-card__dot" />}
        </div>
        <p className="notif-card__text">{notif.body}</p>
        <p className="notif-card__time">{notif.time}</p>
      </div>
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

function OrdersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M20.6 12.2 12.4 20.4a2 2 0 0 1-2.8 0l-6-6a2 2 0 0 1 0-2.8L11.8 3.4a2 2 0 0 1 1.4-.6H19a2 2 0 0 1 2 2v5.9a2 2 0 0 1-.4 1.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="16.5" cy="7.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
