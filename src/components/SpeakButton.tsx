import { useState } from 'react';
import { isSpeechSupported, speak, stopSpeaking } from '../lib/speech';
import { SpeakerIcon } from './Icons';

interface SpeakButtonProps {
  text: string;
  /** Texte affiché à côté de l'icône. Sans ce texte, le bouton est un bouton d'icône. */
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Bouton d'écoute : prononce le texte en anglais américain avec la synthèse vocale du navigateur.
 * Si la synthèse vocale n'est pas disponible, le bouton est désactivé avec une explication.
 */
export function SpeakButton({ text, label, size = 'md', className = '' }: SpeakButtonProps) {
  const [supported] = useState(isSpeechSupported);
  const [speaking, setSpeaking] = useState(false);

  if (!supported) {
    return (
      <button
        type="button"
        className={`speak-btn ${label ? 'speak-btn--label' : ''} ${className}`}
        disabled
        title="La lecture audio n’est pas disponible sur ce navigateur."
        aria-label={`Lecture audio indisponible pour « ${text} »`}
      >
        <SpeakerIcon size={size === 'sm' ? 16 : 18} />
        {label && <span>{label}</span>}
      </button>
    );
  }

  const handleClick = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    speak(text, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      className={`speak-btn ${label ? 'speak-btn--label' : ''} ${speaking ? 'is-speaking' : ''} ${className}`}
      onClick={handleClick}
      aria-label={speaking ? `Arrêter la lecture de « ${text} »` : `Écouter « ${text} »`}
      aria-pressed={speaking}
      title={speaking ? 'Arrêter' : 'Écouter en anglais américain'}
    >
      <SpeakerIcon size={size === 'sm' ? 16 : 18} />
      {label && <span>{speaking ? 'Arrêter' : label}</span>}
    </button>
  );
}
