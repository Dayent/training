import { useEffect, useMemo, useState } from 'react';
import type { Lesson } from './types';
import { EXPRESSIONS } from './data/expressions';
import { getLesson } from './data/lessons';
import { dayKey } from './lib/date';
import {
  createInitialState,
  recordPractice,
  recordQuiz,
  recordReview,
  type PracticeAnswer,
  type ProgressState,
} from './lib/progress';
import { clearProgress, canUseStorage, loadProgress, saveProgress } from './lib/storage';
import { applyTheme, loadTheme, saveTheme, type ThemeMode } from './lib/theme';
import type { QuizResult } from './lib/quiz';
import { Nav, ThemeToggle, Logo, type TabId } from './components/Nav';
import { LessonPage } from './components/LessonPage';
import { HomePage } from './pages/HomePage';
import { LessonsPage } from './pages/LessonsPage';
import { ExpressionsPage } from './pages/ExpressionsPage';
import { ReviewPage } from './pages/ReviewPage';
import { ProgressPage } from './pages/ProgressPage';

export default function App() {
  const [mode, setMode] = useState<ThemeMode>(() => loadTheme());
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [storageOk] = useState(canUseStorage);
  const [tab, setTab] = useState<TabId>('today');
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  const today = dayKey(now);

  useEffect(() => {
    applyTheme(mode);
    saveTheme(mode);
  }, [mode]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const goToTab = (next: TabId) => {
    setTab(next);
    setLessonId(null);
    setNow(new Date());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const openLesson = (id: string) => {
    setLessonId(id);
    setTab('lessons');
    setNow(new Date());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReview = (count: number) => {
    setProgress((prev) => recordReview(prev, today, count));
  };

  const handleSubmitQuiz = (lesson: Lesson, answers: (number | null)[]): QuizResult => {
    const { state, result } = recordQuiz(progress, lesson, answers, today);
    setProgress(state);
    return result;
  };

  const handlePractice = (results: PracticeAnswer[]) => {
    setProgress((prev) => recordPractice(prev, today, results));
  };

  const handleReset = () => {
    clearProgress();
    setProgress(createInitialState());
  };

  const activeLesson = tab === 'lessons' && lessonId ? getLesson(lessonId) : undefined;
  const lessonCards = useMemo(
    () => (activeLesson ? EXPRESSIONS.filter((item) => item.lessonId === activeLesson.id) : []),
    [activeLesson],
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <Nav active={tab} onSelect={goToTab} />
        <div className="sidebar-foot">
          <ThemeToggle mode={mode} onToggle={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
          <p className="sidebar-note">
            Hors ligne, sans compte. Vos progrès restent sur cet appareil.
          </p>
        </div>
      </aside>

      <div className="main-col">
        <header className="mobile-bar">
          <Logo compact />
          <span className="mobile-bar-title">Speak American</span>
          <ThemeToggle mode={mode} onToggle={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
        </header>

        <div className="mobile-nav-wrap">
          <Nav active={tab} onSelect={goToTab} />
        </div>

        <main id="contenu" className="content">
          {!storageOk && (
            <p className="notice notice--warn" role="status">
              Le stockage local est indisponible dans ce navigateur : votre progression ne sera pas
              conservée après la fermeture.
            </p>
          )}

          {tab === 'today' && (
            <HomePage
              progress={progress}
              today={today}
              date={now}
              onOpenLesson={openLesson}
              onReview={handleReview}
            />
          )}

          {tab === 'lessons' &&
            (activeLesson ? (
              <LessonPage
                key={activeLesson.id}
                lesson={activeLesson}
                progress={progress.lessons[activeLesson.id]}
                cards={lessonCards}
                onBack={() => goToTab('lessons')}
                onSubmitQuiz={handleSubmitQuiz}
                onReview={handleReview}
              />
            ) : (
              <LessonsPage progress={progress} onOpenLesson={openLesson} />
            ))}

          {tab === 'expressions' && <ExpressionsPage onOpenLesson={openLesson} />}

          {tab === 'review' && (
            <ReviewPage
              progress={progress}
              onReview={handleReview}
              onSubmitPractice={handlePractice}
              onOpenLesson={openLesson}
            />
          )}

          {tab === 'progress' && (
            <ProgressPage
              progress={progress}
              today={today}
              onReset={handleReset}
              onOpenLesson={openLesson}
            />
          )}
        </main>

        <footer className="site-foot">
          <p>
            Speak American · Projet open source (MIT) · Fait avec ❤️ pour les francophones qui
            apprennent l’anglais américain.
          </p>
        </footer>
      </div>
    </div>
  );
}
