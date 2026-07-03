import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileRow from '../components/ProfileRow';
import './Settings.css';

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle${checked ? ' toggle--on' : ''}`}
      onClick={onChange}
    >
      <span className="toggle__thumb" />
    </button>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState({
    darkMode: true,
    push: true,
    email: false,
    orderUpdates: true,
    promotions: true,
    location: true,
  });

  const toggle = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="screen settings-screen">
      <div className="settings-navbar">
        <button type="button" className="back-btn" onClick={() => navigate('/profile')} aria-label="Back">
          <BackIcon />
        </button>
        <h1 className="settings-title">Settings</h1>
        <div className="settings-navbar__spacer" />
      </div>

      <section className="settings-group">
        <p className="settings-group__label">Account</p>
        <div className="settings-card">
          <ProfileRow label="Edit Profile" onClick={() => {}} />
          <ProfileRow label="Change Password" onClick={() => {}} />
          <ProfileRow label="Linked Accounts" onClick={() => {}} bordered={false} />
        </div>
      </section>

      <section className="settings-group">
        <p className="settings-group__label">Preferences</p>
        <div className="settings-card">
          <ProfileRow
            label="Dark Mode"
            showChevron={false}
            trailing={<Toggle checked={prefs.darkMode} onChange={() => toggle('darkMode')} label="Dark Mode" />}
          />
          <ProfileRow label="Language" trailing="English" onClick={() => {}} />
          <ProfileRow label="Units" trailing="Metric" onClick={() => {}} bordered={false} />
        </div>
      </section>

      <section className="settings-group">
        <p className="settings-group__label">Notifications</p>
        <div className="settings-card">
          <ProfileRow
            label="Push Notifications"
            showChevron={false}
            trailing={<Toggle checked={prefs.push} onChange={() => toggle('push')} label="Push Notifications" />}
          />
          <ProfileRow
            label="Email Notifications"
            showChevron={false}
            trailing={<Toggle checked={prefs.email} onChange={() => toggle('email')} label="Email Notifications" />}
          />
          <ProfileRow
            label="Order Updates"
            showChevron={false}
            trailing={<Toggle checked={prefs.orderUpdates} onChange={() => toggle('orderUpdates')} label="Order Updates" />}
          />
          <ProfileRow
            label="Promotions"
            showChevron={false}
            bordered={false}
            trailing={<Toggle checked={prefs.promotions} onChange={() => toggle('promotions')} label="Promotions" />}
          />
        </div>
      </section>

      <section className="settings-group">
        <p className="settings-group__label">Privacy</p>
        <div className="settings-card">
          <ProfileRow
            label="Location Access"
            showChevron={false}
            trailing={<Toggle checked={prefs.location} onChange={() => toggle('location')} label="Location Access" />}
          />
          <ProfileRow label="Data & Privacy" onClick={() => {}} bordered={false} />
        </div>
      </section>

      <section className="settings-group">
        <p className="settings-group__label">About</p>
        <div className="settings-card">
          <ProfileRow label="App Version" trailing="v2.4.0" showChevron={false} />
          <ProfileRow label="Terms of Service" onClick={() => {}} />
          <ProfileRow label="Privacy Policy" onClick={() => {}} />
          <ProfileRow label="Rate the App" onClick={() => {}} bordered={false} />
        </div>
      </section>

      <section className="settings-danger">
        <ProfileRow
          icon={<TrashIcon />}
          label="Delete Account"
          showChevron={false}
          bordered={false}
          danger
          onClick={() => {}}
        />
        <ProfileRow
          icon={<LogOutIcon />}
          label="Log Out"
          showChevron={false}
          bordered={false}
          danger
          onClick={() => navigate('/login')}
        />
      </section>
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

function TrashIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function LogOutIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
