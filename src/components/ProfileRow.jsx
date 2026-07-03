import './ProfileRow.css';

/**
 * Shared icon + label (+ optional trailing content/chevron) row
 * used across Profile / Settings menu lists.
 */
export default function ProfileRow({
  icon,
  label,
  trailing,
  showChevron = true,
  danger = false,
  bordered = true,
  onClick,
  as = 'button',
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      className={`profile-row${bordered ? ' profile-row--bordered' : ''}${danger ? ' profile-row--danger' : ''}`}
      onClick={onClick}
      type={Tag === 'button' ? 'button' : undefined}
    >
      {icon && <span className="profile-row__icon">{icon}</span>}
      <span className="profile-row__label">{label}</span>
      {trailing && <span className="profile-row__trailing">{trailing}</span>}
      {showChevron && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="profile-row__chevron">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </Tag>
  );
}
