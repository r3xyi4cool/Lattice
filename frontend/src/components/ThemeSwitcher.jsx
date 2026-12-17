import { THEMES, useTheme } from '../context/ThemeContext';

function ThemeSwitcher({ className = '' }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className={`inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 p-1 backdrop-blur-md ${className}`}
    >
      {Object.values(THEMES).map((item) => {
        const isActive = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTheme(item.id)}
            title={item.label}
            aria-label={item.label}
            aria-pressed={isActive}
            className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-all duration-200 ${
              isActive
                ? 'scale-105 ring-2 ring-[var(--text)]/80 ring-offset-1 ring-offset-[var(--bg)]'
                : 'opacity-70 hover:opacity-100'
            }`}
            style={{ backgroundColor: item.bg }}
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{
                backgroundColor: item.accent,
                boxShadow: isActive ? `0 0 8px ${item.accent}` : 'none',
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

export default ThemeSwitcher;
