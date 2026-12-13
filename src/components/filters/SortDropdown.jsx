import '../../styles/filters.css';

const SORT_OPTIONS = [
  { value: 'dueDate-asc', label: 'Due date (nearest first)' },
  { value: 'dueDate-desc', label: 'Due date (farthest first)' },
  { value: 'priority-desc', label: 'Priority (High → Low)' },
  { value: 'priority-asc', label: 'Priority (Low → High)' },
];

export default function SortDropdown({ value, onChange }) {
  return (
    <div className="filter-field">
      <label htmlFor="sort-by">Sort by</label>
      <select id="sort-by" value={value} onChange={(e) => onChange(e.target.value)}>
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}
