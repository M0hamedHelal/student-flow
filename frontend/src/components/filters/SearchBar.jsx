import { useRef } from 'react';
import { Search, X } from 'lucide-react';
import '../../styles/filters.css';

export default function SearchBar({ value, onChange, placeholder = 'Search tasks by title...' }) {
  const inputRef = useRef(null);

  // مسح البحث + رجوع الفوكس للـ input عن طريق useRef
  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <div className="search-bar">
      <Search size={18} className="search-bar-icon" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search tasks"
      />
      {value && (
        <button type="button" className="search-bar-clear" onClick={handleClear} aria-label="Clear search">
          <X size={16} />
        </button>
      )}
    </div>
  );
}
