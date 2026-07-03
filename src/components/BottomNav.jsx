import { NavLink } from 'react-router-dom';
import { useAppState } from '../context/AppState';

const items = [
  { to: '/home', label: 'Home', icon: HomeIcon },
  { to: '/search', label: 'Search', icon: SearchIcon },
  { to: '/cart', label: 'Cart', icon: CartIcon },
  { to: '/profile', label: 'Profile', icon: ProfileIcon },
];

export default function BottomNav() {
  const { cartCount } = useAppState();
  return (
    <nav className="bottom-nav">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
          <span className="nav-icon-wrap">
            <Icon />
            {to === '/cart' && cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </span>
          <span className="nav-label">{label}</span>
        </NavLink>
      ))}
      <style>{`
        .bottom-nav{
          flex-shrink:0;
          display:flex;
          justify-content:space-around;
          align-items:center;
          background: var(--color-bg-nav);
          border-top:1px solid var(--color-border-strong);
          padding:10px 16px calc(env(safe-area-inset-bottom) + 8px);
          position: sticky;
          bottom: 0;
        }
        .nav-item{
          display:flex;
          flex-direction:column;
          align-items:center;
          gap:4px;
          color: var(--color-text-placeholder);
          font-size: 11px;
          font-weight: 600;
        }
        .nav-item.active{ color: var(--color-brand-accent); }
        .nav-icon-wrap{ position: relative; display:flex; }
        .nav-badge{
          position:absolute;
          top:-6px;
          right:-8px;
          background: var(--color-brand-accent);
          color:#fff;
          font-size:10px;
          font-weight:700;
          border-radius:9999px;
          min-width:16px;
          height:16px;
          display:flex;
          align-items:center;
          justify-content:center;
          padding:0 3px;
        }
      `}</style>
    </nav>
  );
}

function HomeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 10.5L12 3l9 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 20l-4.3-4.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 5.5c0-1 .7-1 .7-2M12 5.5c0-1 .7-1 .7-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ProfileIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 20c1.4-3.5 4.4-5.5 7.5-5.5s6.1 2 7.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
