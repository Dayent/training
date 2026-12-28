import type { ThemeMode } from '../lib/theme';
import { BookIcon, ChartIcon, HomeIcon, MoonIcon, ReviewIcon, SearchIcon, SunIcon } from './Icons';

export type TabId = 'today' | 'lessons' | 'expressions' | 'review' | 'progress';

export interface TabDefinition {
  id: TabId;
  label: string;
  shortLabel: string;
}

const TABS: TabDefinition[] = [
  { id: 'today', label: 'Aujourd’hui', shortLabel: 'Aujourd’hui' },
  { id: 'lessons', label: 'Leçons', shortLabel: 'Leçons' },
  { id: 'expressions', label: 'Expressions', shortLabel: 'Expressions' },
  { id: 'review', label: 'Réviser', shortLabel: 'Réviser' },
  { id: 'progress', label: 'Progrès', shortLabel: 'Progrès' },
];

function TabIcon({ id, size = 22 }: { id: TabId; size?: number }) {
  switch (id) {
    case 'today':
      return <HomeIcon size={size} />;
    case 'lessons':
      return <BookIcon size={size} />;
    case 'expressions':
      return <SearchIcon size={size} />;
    case 'review':
      return <ReviewIcon size={size} />;
    case 'progress':
      return <ChartIcon size={size} />;
  }
}

interface LogoProps {
  compact?: boolean;
}

/** Logo : bulle de parole dorée sur carré indigo, clin d'œil aux couleurs ouest-africaines. */
export function Logo({ compact = false }: LogoProps) {
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="36" height="36">
          <rect width="48" height="48" rx="12" fill="#1c2a6b" />
          <path
            d="M11 15.5A4.5 4.5 0 0 1 15.5 11h17a4.5 4.5 0 0 1 4.5 4.5v11a4.5 4.5 0 0 1-4.5 4.5H24l-7.5 6v-6H15.5A4.5 4.5 0 0 1 11 26.5z"
            fill="#e0a12e"
          />
          <path
            d="M17 20.5h14M17 25.5h9"
            stroke="#1c2a6b"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="brand-text">
          <strong>Speak American</strong>
          <small>L’anglais américain, simplement.</small>
        </span>
      )}
    </div>
  );
}

interface NavProps {
  active: TabId;
  onSelect: (tab: TabId) => void;
}

/** Navigation principale : colonne à gauche sur ordinateur, barre d'onglets en bas sur mobile. */
export function Nav({ active, onSelect }: NavProps) {
  return (
    <nav className="nav" aria-label="Navigation principale">
      <ul className="nav-list">
        {TABS.map((tab) => (
          <li key={tab.id}>
            <button
              type="button"
              className={`nav-item ${active === tab.id ? 'is-active' : ''}`}
              aria-current={active === tab.id ? 'page' : undefined}
              onClick={() => onSelect(tab.id)}
            >
              <TabIcon id={tab.id} />
              <span className="nav-label">{tab.label}</span>
              <span className="nav-label-short" aria-hidden="true">
                {tab.shortLabel}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface ThemeToggleProps {
  mode: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ mode, onToggle }: ThemeToggleProps) {
  const next = mode === 'dark' ? 'clair' : 'sombre';
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={`Passer au mode ${next}`}
      title={`Mode ${next}`}
    >
      {mode === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
      <span className="theme-toggle-label">Mode {next}</span>
    </button>
  );
}
