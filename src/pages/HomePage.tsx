import { useState } from 'react';
import type { Expression, Lesson } from '../types';
import { LESSONS } from '../data/lessons';
import { EXPRESSIONS } from '../data/expressions';
import { getTheme } from '../data/themes';
import { getDailyExpression } from '../lib/daily';
import { formatFrenchDate } from '../lib/date';
import { activeStreak, countCompleted, dailyPercent, type ProgressState } from '../lib/progress';
import { ProgressBar } from '../components/ProgressBar';
import { SpeakButton } from '../components/SpeakButton';
import { CheckIcon, FlameIcon, TargetIcon, TrophyIcon } from '../components/Icons';

interface HomePageProps {
  progress: ProgressState;
  today: string;
  date: Date;
  onOpenLesson: (lessonId: string) => void;
  onReview: (count: number) => void;
}

function nextLesson(progress: ProgressState): Lesson {
  return (
    LESSONS.find((lesson) => !progress.lessons[lesson.id]?.completed) ??
    LESSONS[0] ??
    (null as never)
  );
}

/** Page « Aujourd'hui » : expression du jour, objectif quotidien, série et reprise du parcours. */
export function HomePage({ progress, today, date, onOpenLesson, onReview }: HomePageProps) {
  const dailyExpression: Expression | null = getDailyExpression(EXPRESSIONS, date);
  const [reviewedToday, setReviewedToday] = useState(false);

  const streak = activeStreak(progress.streak, today);
  const dailyPct = dailyPercent(progress.daily, today);
  const dailyCount = progress.daily.date === today ? progress.daily.reviewed : 0;
  const done = countCompleted(LESSONS, progress);
  const next = nextLesson(progress);
  const nextDone = done === LESSONS.length;

  const markReviewed = () => {
    if (reviewedToday) return;
    onReview(1);
    setReviewedToday(true);
  };

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">{formatFrenchDate(date)}</p>
        <h1>Bonjour 👋</h1>
        <p className="page-lead">
          Un peu d’anglais américain chaque jour, et vous progresserez vite.
        </p>
      </header>

      <section className="stat-row" aria-label="Votre progression en un coup d’œil">
        <div className="stat-card stat-card--gold">
          <FlameIcon size={22} />
          <span className="stat-value">{streak}</span>
          <span className="stat-label">jour{streak > 1 ? 's' : ''} de série</span>
        </div>
        <div className="stat-card stat-card--green">
          <TargetIcon size={22} />
          <span className="stat-value">
            {dailyCount}/{progress.daily.goal}
          </span>
          <span className="stat-label">objectif du jour</span>
        </div>
        <div className="stat-card stat-card--indigo">
          <TrophyIcon size={22} />
          <span className="stat-value">
            {done}/{LESSONS.length}
          </span>
          <span className="stat-label">leçons terminées</span>
        </div>
      </section>

      {dailyExpression && (
        <section className="panel panel--feature" aria-labelledby="daily-title">
          <p className="eyebrow eyebrow--gold" id="daily-title">
            ✨ Expression du jour
          </p>
          <p className="daily-en" lang="en">
            {dailyExpression.en}
          </p>
          <p className="daily-fr">{dailyExpression.fr}</p>
          {dailyExpression.aid && (
            <p className="daily-aid">Prononciation : {dailyExpression.aid}</p>
          )}
          <div className="btn-row">
            <SpeakButton text={dailyExpression.en} label="Écouter" />
            <button
              type="button"
              className="btn btn--primary"
              onClick={markReviewed}
              disabled={reviewedToday}
            >
              {reviewedToday ? (
                <>
                  <CheckIcon size={16} /> Révisée, bravo !
                </>
              ) : (
                'Je l’ai révisée'
              )}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onOpenLesson(dailyExpression.lessonId)}
            >
              Voir la leçon
            </button>
          </div>
        </section>
      )}

      <div className="two-col">
        <section className="panel" aria-labelledby="goal-title">
          <h2 id="goal-title">Objectif du jour</h2>
          <p className="panel-lead">
            {dailyPct >= 100
              ? 'Objectif atteint ! Continuez si vous avez envie.'
              : `Encore ${Math.max(0, progress.daily.goal - dailyCount)} élément${progress.daily.goal - dailyCount > 1 ? 's' : ''} pour tenir votre objectif.`}
          </p>
          <ProgressBar value={dailyPct} label="Objectif quotidien" tone="green" showValue />
        </section>

        <section className="panel" aria-labelledby="continue-title">
          <h2 id="continue-title">{nextDone ? 'Parcours terminé' : 'Continuer le parcours'}</h2>
          {nextDone ? (
            <p className="panel-lead">
              Vous avez validé les {LESSONS.length} leçons. Révisez les expressions ou améliorez vos
              scores dans l’onglet Progrès.
            </p>
          ) : (
            <>
              <p className="panel-lead">
                Leçon {next.number} · {getTheme(next.theme).emoji} {next.title}
              </p>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onOpenLesson(next.id)}
              >
                {progress.lessons[next.id]?.attempts ? 'Reprendre la leçon' : 'Commencer la leçon'}
              </button>
            </>
          )}
        </section>
      </div>

      <section className="panel panel--soft">
        <h2>Comment ça marche ?</h2>
        <ul className="how-list">
          <li>Cinq questions par leçon, avec correction immédiate et explication.</li>
          <li>Cartes mémo et quiz d’écoute pour mémoriser les expressions.</li>
          <li>Vos progrès restent sur cet appareil, même sans connexion Internet.</li>
        </ul>
      </section>
    </div>
  );
}
