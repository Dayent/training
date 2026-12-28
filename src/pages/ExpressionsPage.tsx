import { useMemo, useState } from 'react';
import { LEVEL_ORDER, LEVELS, type Level, type ThemeId } from '../types';
import { EXPRESSIONS } from '../data/expressions';
import { THEMES, getThemeLabel } from '../data/themes';
import { filterExpressions } from '../lib/search';
import { SpeakButton } from '../components/SpeakButton';
import { SearchIcon, CloseIcon } from '../components/Icons';
import { LevelBadge } from '../components/LevelBadge';

interface ExpressionsPageProps {
  onOpenLesson: (lessonId: string) => void;
}

/** Recherche et filtre dans toutes les expressions (mots et phrases). */
export function ExpressionsPage({ onOpenLesson }: ExpressionsPageProps) {
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState<ThemeId | 'tous'>('tous');
  const [level, setLevel] = useState<Level | 'tous'>('tous');
  const [kind, setKind] = useState<'mot' | 'phrase' | 'tous'>('tous');

  const results = useMemo(
    () => filterExpressions(EXPRESSIONS, { query, theme, level, kind }),
    [query, theme, level, kind],
  );

  const hasFilters = query !== '' || theme !== 'tous' || level !== 'tous' || kind !== 'tous';
  const resetFilters = () => {
    setQuery('');
    setTheme('tous');
    setLevel('tous');
    setKind('tous');
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Dictionnaire de poche</p>
        <h1>Expressions</h1>
        <p className="page-lead">
          {EXPRESSIONS.length} mots et phrases de la vie quotidienne, avec traduction et aide à la
          prononciation.
        </p>
      </header>

      <div className="filters">
        <label className="search-field">
          <SearchIcon size={18} />
          <span className="sr-only">Rechercher une expression</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher en anglais ou en français…"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="Effacer la recherche"
            >
              <CloseIcon size={16} />
            </button>
          )}
        </label>
        <div className="filter-selects">
          <label>
            <span>Thème</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemeId | 'tous')}
            >
              <option value="tous">Tous les thèmes</option>
              {THEMES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.emoji} {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Niveau</span>
            <select
              value={level}
              onChange={(event) => setLevel(event.target.value as Level | 'tous')}
            >
              <option value="tous">Tous les niveaux</option>
              {LEVEL_ORDER.map((item) => (
                <option key={item} value={item}>
                  {LEVELS[item].label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Type</span>
            <select
              value={kind}
              onChange={(event) => setKind(event.target.value as 'mot' | 'phrase' | 'tous')}
            >
              <option value="tous">Mots et phrases</option>
              <option value="mot">Mots</option>
              <option value="phrase">Phrases</option>
            </select>
          </label>
        </div>
      </div>

      <div className="results-bar" aria-live="polite">
        <p>
          {results.length} résultat{results.length > 1 ? 's' : ''}
          {hasFilters ? ' avec vos filtres' : ''}
        </p>
        {hasFilters && (
          <button type="button" className="link-btn" onClick={resetFilters}>
            Tout effacer
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <p>Aucune expression ne correspond à votre recherche.</p>
          <button type="button" className="btn btn--ghost" onClick={resetFilters}>
            Effacer les filtres
          </button>
        </div>
      ) : (
        <ul className="expression-list">
          {results.map((expression) => (
            <li key={expression.id} className="expression-card">
              <div className="expression-main">
                <p className="expression-en" lang="en">
                  {expression.en}
                </p>
                <p className="expression-fr">{expression.fr}</p>
                {expression.aid && (
                  <p className="expression-aid">
                    <span className="aid-label">Prononciation</span> {expression.aid}
                  </p>
                )}
                <p className="expression-meta">
                  <span className="tag">{expression.kind === 'mot' ? 'Mot' : 'Phrase'}</span>
                  <LevelBadge level={expression.level} short />
                  <span className="tag tag--plain">{getThemeLabel(expression.theme)}</span>
                </p>
              </div>
              <div className="expression-side">
                <SpeakButton text={expression.en} size="sm" />
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => onOpenLesson(expression.lessonId)}
                >
                  Leçon
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
