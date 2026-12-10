import './FilterChip.css';

export default function FilterChip({ checked, onChange, label }) {
  return (
    <label className={`filter-chip${checked ? ' active' : ''}`}>
      <input 
        type="checkbox" 
        checked={checked} 
        onChange={(e) => onChange(e.target.checked)} 
      />
      <span className="dot"></span>
      {label}
    </label>
  );
}