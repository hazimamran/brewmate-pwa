/**
 * Small pill-shaped filter chip. Wraps the global .pill / .pill.selected utility classes.
 */
export default function CategoryPill({ label, selected, onClick }) {
  return (
    <button type="button" className={`pill${selected ? ' selected' : ''}`} onClick={onClick}>
      {label}
    </button>
  );
}
