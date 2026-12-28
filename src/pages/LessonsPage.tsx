import { useState } from 'react';
import { LEVEL_ORDER, LEVELS, type Level } from '../types';
import { LESSONS } from '../data/lessons';
import { getTheme } from '../data/themes';
import { countCompleted, lessonProgressPercent, type ProgressState } from '../lib/progress';
import { LevelBadge } from '../components/LevelBadge';
import { ProgressBar } from '../components/ProgressBar';
import { CheckIcon } from '../components/Icons';

interface LessonsPageProps {
  progress: ProgressState;
  onOpenLesson: (lessonId: string) => void;
}

/** Liste des leçons, filtrable par niveau. */
export function LessonsPage({ progress, onOpenLesson }: LessonsPageProps) {
  const [level, setLevel] = useState<Level | 'tous'>('tous');
  const lessons = level === 'tous' ? LESSONS : LESSONS.filter((lesson) => lesson.level === level);
  const done = countCompleted(LESSONS, progress);

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Parcours</p>
        <h1>Les leçons</h1>
        <p className="page-lead">
          {LESSONS.length} leçons complètes, du premier bonjour à la réunion de travail.{' '}
          <strong>{done}</strong> déjà validée{done > 1 ? 's' : ''}.
        </p>
      </header>

      <div className="filter-chips" role="group" aria-label="Filtrer par niveau">
        <button
          type="button"
          className={`chip ${level === 'tous' ? 'is-active' : ''}`}
          aria-pressed={level === 'tous'}
          onClick={() => setLevel('tous')}
        >
          Tous les niveaux
        </button>
        {LEVEL_ORDER.map((item) => (
          <button
            key={item}
            type="button"
            className={`chip ${level === item ? 'is-active' : ''}`}
            aria-pressed={level === item}
            onClick={() => setLevel(item)}
          >
            {LEVELS[item].label}
          </button>
        ))}
      </div>

      <ul className="lesson-list">
        {lessons.map((lesson) => {
          const lessonProgress = progress.lessons[lesson.id];
          const pct = lessonProgressPercent(lessonProgress) * 100;
          return (
            <li key={lesson.id}>
              <button
                type="button"
                className={`lesson-card ${lessonProgress?.completed ? 'is-done' : ''}`}
                onClick={() => onOpenLesson(lesson.id)}
              >
                <span className="lesson-card-num" aria-hidden="true">
                  {lesson.emoji}
                </span>
                <span className="lesson-card-body">
                  <span className="lesson-card-top">
                    <span className="lesson-card-index">Leçon {lesson.number}</span>
                    <LevelBadge level={lesson.level} short />
                    {lessonProgress?.completed && (
                      <span className="done-pill">
                        <CheckIcon size={13} /> Terminée
                      </span>
                    )}
                  </span>
                  <span className="lesson-card-title">{lesson.title}</span>
                  <span className="lesson-card-sub" lang="en">
                    {lesson.subtitleEn}
                  </span>
                  <span className="lesson-card-meta">
                    {getTheme(lesson.theme).label} · {lesson.minutes} min ·{' '}
                    {lesson.vocab.length + lesson.phrases.length} expressions
                  </span>
                  <ProgressBar value={pct} label={`Progression : ${lesson.title}`} tone="green" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
