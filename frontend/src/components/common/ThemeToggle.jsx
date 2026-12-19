import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/profile.css';

const OPTIONS = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
];

// ThemeContext بيحفظ الاختيار في localStorage، فبيفضل بعد إعادة فتح التطبيق
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="radiogroup" aria-label="Theme">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={theme === value}
          className={theme === value ? 'theme-option active' : 'theme-option'}
          onClick={() => setTheme(value)}
        >
          <Icon size={16} /> {label}
        </button>
      ))}
    </div>
  );
}
