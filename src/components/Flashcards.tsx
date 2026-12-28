import { useMemo, useState } from 'react';
import type { Expression } from '../types';
import { seededShuffle } from '../lib/quiz';
import { ShuffleIcon } from './Icons';
import { SpeakButton } from './SpeakButton';
import { ProgressBar } from './ProgressBar';

interface FlashcardsProps {
  cards: Expression[];
  /** Appelé quand une carte est terminée (répondue « Je sais » ou « À revoir »). */
  onReview?: (count: number) => void;
}

function buildDeck(cards: Expression[], round: number, shuffle: boolean): Expression[] {
  return shuffle ? seededShuffle(cards, round * 7919 + cards.length) : cards;
}

/**
 * Cartes mémo : cliquez sur la carte (ou appuyez sur Entrée) pour voir la traduction.
 * L'écoute de l'anglais reste disponible au-dessus de la carte.
 */
export function Flashcards({ cards, onReview }: FlashcardsProps) {
  const [round, setRound] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [seen, setSeen] = useState(0);

  // La graine change à chaque nouveau tour ou mélange.
  const deck = useMemo(() => buildDeck(cards, round + 1, shuffle), [cards, round, shuffle]);

  const total = deck.length;
  const card = deck[index];

  if (total === 0) {
    return <p className="empty-state">Aucune carte à réviser pour ce filtre.</p>;
  }

  const restart = (nextShuffle = shuffle) => {
    setShuffle(nextShuffle);
    setRound((value) => value + 1);
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    setSeen(0);
  };

  const finished = index >= total;

  if (finished && card === undefined) {
    return (
      <div className="flash-done">
        <p className="flash-done-title">Session terminée !</p>
        <p>
          {seen} carte{seen > 1 ? 's' : ''} revue{seen > 1 ? 's' : ''} · {known} sue
          {known > 1 ? 's' : ''}
        </p>
        <div className="btn-row">
          <button type="button" className="btn btn--primary" onClick={() => restart()}>
            Recommencer
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => restart(!shuffle)}>
            <ShuffleIcon size={16} /> Mélanger
          </button>
        </div>
      </div>
    );
  }

  if (!card) return null;

  const answer = (didKnow: boolean) => {
    if (didKnow) setKnown((value) => value + 1);
    setSeen((value) => value + 1);
    onReview?.(1);
    setIndex((value) => value + 1);
    setFlipped(false);
  };

  return (
    <div className="flashcards">
      <div className="flash-top">
        <span className="flash-counter">
          Carte {Math.min(index + 1, total)} sur {total}
        </span>
        <button
          type="button"
          className="icon-btn"
          onClick={() => restart(!shuffle)}
          aria-label="Mélanger les cartes"
          title="Mélanger"
        >
          <ShuffleIcon size={18} />
        </button>
      </div>
      <ProgressBar value={(index / total) * 100} label="Progression des cartes" tone="gold" />

      <div className="flash-stage">
        <div
          className={`flash-card ${flipped ? 'is-flipped' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={
            flipped ? 'Carte retournée. Cliquez pour revenir au recto.' : 'Retourner la carte'
          }
          onClick={() => setFlipped((value) => !value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setFlipped((value) => !value);
            }
          }}
        >
          <div className="flash-face flash-face--front">
            <span className="flash-tag">
              {card.kind === 'mot' ? 'Mot' : 'Phrase'} · {card.lessonTitle}
            </span>
            <p className="flash-en" lang="en">
              {card.en}
            </p>
            {card.aid && <p className="flash-aid">{card.aid}</p>}
            <span className="flash-hint">Touchez pour voir la traduction</span>
          </div>
          <div className="flash-face flash-face--back">
            <span className="flash-tag">Traduction</span>
            <p className="flash-fr">{card.fr}</p>
            <p className="flash-en-small" lang="en">
              {card.en}
            </p>
            <span className="flash-hint">Touchez pour revenir</span>
          </div>
        </div>
      </div>

      <div className="flash-tools">
        <SpeakButton text={card.en} label="Écouter" />
      </div>

      <div className="flash-actions">
        <button type="button" className="btn btn--ghost" onClick={() => answer(false)}>
          À revoir
        </button>
        <button type="button" className="btn btn--primary" onClick={() => answer(true)}>
          Je sais
        </button>
      </div>
    </div>
  );
}
