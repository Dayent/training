import { LEVEL_ORDER, LEVELS } from '../types';
import { LESSONS } from '../data/lessons';
import { EXPRESSIONS } from '../data/expressions';
import { getTheme } from '../data/themes';
import { shiftDay } from '../lib/date';
import {
  accuracy,
  activeDaysCount,
  activeStreak,
  countCompleted,
  dailyPercent,
  listMistakes,
  type ProgressState,
} from '../lib/progress';
import { ProgressBar } from '../components/ProgressBar';
import { CheckIcon } from '../components/Icons';

interface ProgressPageProps {
  progress: ProgressState;
  today: string;
  onReset: () => void;
  onOpenLesson: (lessonId: string) => void;
}

function lastDays(today: string, count: number): string[] {
  const [y, m, d] = today.split('-').map(Number);
  const base = new Date(y ?? 2026, (m ?? 1) - 1, d ?? 1);
  return Array.from({ length: count }, (_, index) => shiftDay(base, index - (count - 1)));
}

/** Statistiques locales : série, activité, niveaux, leçons validées et réinitialisation. */
export function ProgressPage({ progress, today, onReset, onOpenLesson }: ProgressPageProps) {
  const streak = activeStreak(progress.streak, today);
  const done = countCompleted(LESSONS, progress);
  const mistakes = listMistakes(progress);
  const days = lastDays(today, 14);
  const activityByDay = new Map(progress.activity.map((day) => [day.date, day]));
  const maxReviewed = Math.max(1, ...days.map((day) => activityByDay.get(day)?.reviewed ?? 0));
  const reviewedTotal = progress.totals.reviews;

  const handleReset = () => {
    const ok = window.confirm(
      'Réinitialiser toute votre progression ? Les scores, la série de jours et les erreurs seront effacés. Cette action est définitive.',
    );
    if (ok) onReset();
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Vos statistiques</p>
        <h1>Progrès</h1>
        <p className="page-lead">
          Toutes ces données sont enregistrées uniquement sur cet appareil. Rien n’est envoyé sur
          Internet.
        </p>
      </header>

      <section className="stat-grid" aria-label="Statistiques">
        <div className="stat-card stat-card--gold">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">série actuelle (jours)</span>
        </div>
        <div className="stat-card stat-card--gold">
          <span className="stat-value">{progress.streak.longest}</span>
          <span className="stat-label">record de série</span>
        </div>
        <div className="stat-card stat-card--green">
          <span className="stat-value">
            {done}/{LESSONS.length}
          </span>
          <span className="stat-label">leçons validées</span>
        </div>
        <div className="stat-card stat-card--indigo">
          <span className="stat-value">{accuracy(progress)} %</span>
          <span className="stat-label">bonnes réponses aux quiz</span>
        </div>
        <div className="stat-card stat-card--indigo">
          <span className="stat-value">{reviewedTotal}</span>
          <span className="stat-label">éléments révisés</span>
        </div>
        <div className="stat-card stat-card--green">
          <span className="stat-value">{activeDaysCount(progress)}</span>
          <span className="stat-label">jours d’activité</span>
        </div>
      </section>

      <section className="panel" aria-labelledby="activity-title">
        <h2 id="activity-title">Objectif du jour et 14 derniers jours</h2>
        <p className="panel-lead">
          Objectif quotidien : {progress.daily.date === today ? progress.daily.reviewed : 0} /{' '}
          {progress.daily.goal} éléments.
        </p>
        <ProgressBar
          value={dailyPercent(progress.daily, today)}
          label="Objectif quotidien"
          tone="green"
          showValue
        />
        <div className="activity-chart" role="img" aria-label="Activité des 14 derniers jours">
          {days.map((day) => {
            const entry = activityByDay.get(day);
            const reviewed = entry?.reviewed ?? 0;
            const height = Math.round((reviewed / maxReviewed) * 100);
            const short = day.slice(8) + '/' + day.slice(5, 7);
            return (
              <div
                key={day}
                className="activity-col"
                title={`${short} : ${reviewed} élément(s) révisé(s)`}
              >
                <div className="activity-bar-track">
                  <span
                    className={`activity-bar ${day === today ? 'is-today' : ''}`}
                    style={{ height: `${reviewed > 0 ? Math.max(8, height) : 2}%` }}
                  />
                </div>
                <span className="activity-day">{day.slice(8)}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel" aria-labelledby="levels-title">
        <h2 id="levels-title">Progression par niveau</h2>
        <ul className="level-progress-list">
          {LEVEL_ORDER.map((level) => {
            const levelLessons = LESSONS.filter((lesson) => lesson.level === level);
            const levelDone = countCompleted(levelLessons, progress);
            const pct = levelLessons.length ? (levelDone / levelLessons.length) * 100 : 0;
            return (
              <li key={level}>
                <div className="level-progress-head">
                  <span>{LEVELS[level].label}</span>
                  <span className="muted">
                    {levelDone} / {levelLessons.length} leçons
                  </span>
                </div>
                <ProgressBar
                  value={pct}
                  label={`Progression ${LEVELS[level].label}`}
                  tone={
                    level === 'debutant' ? 'green' : level === 'intermediaire' ? 'gold' : 'indigo'
                  }
                />
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel" aria-labelledby="done-title">
        <h2 id="done-title">Leçons validées</h2>
        {done === 0 ? (
          <p className="panel-lead">
            Aucune leçon validée pour l’instant. Ouvrez une leçon et réussissez son quiz à 70 % ou
            plus.
          </p>
        ) : (
          <ul className="done-list">
            {LESSONS.filter((lesson) => progress.lessons[lesson.id]?.completed).map((lesson) => (
              <li key={lesson.id}>
                <button type="button" className="done-item" onClick={() => onOpenLesson(lesson.id)}>
                  <span className="done-item-title">
                    <CheckIcon size={16} /> {lesson.emoji} {lesson.title}
                  </span>
                  <span className="muted">
                    {getTheme(lesson.theme).label} · meilleur score{' '}
                    {progress.lessons[lesson.id]?.quizBest} %
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="footnote">
          {mistakes.length} erreur{mistakes.length > 1 ? 's' : ''} en attente de révision ·{' '}
          {EXPRESSIONS.length} expressions dans la bibliothèque.
        </p>
      </section>

      <section className="panel panel--danger" aria-labelledby="reset-title">
        <h2 id="reset-title">Réinitialiser</h2>
        <p className="panel-lead">
          Efface les scores, la série de jours, l’objectif quotidien et les erreurs enregistrées sur
          cet appareil.
        </p>
        <button type="button" className="btn btn--danger" onClick={handleReset}>
          Réinitialiser ma progression
        </button>
      </section>
    </div>
  );
}
