/** Synthèse vocale : voix en-US quand elle existe, sinon voix anglaise, sinon voix par défaut. */

export interface SpeechOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Choisit la meilleure voix pour l'anglais américain.
 * Priorité : en-US local > en-US > en-GB > autre voix anglaise > null.
 */
export function pickAmericanVoice(
  voices: Pick<SpeechSynthesisVoice, 'lang' | 'name' | 'localService'>[],
): Pick<SpeechSynthesisVoice, 'lang' | 'name' | 'localService'> | null {
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'));
  if (english.length === 0) return null;
  const isUs = (voice: { lang: string }) => voice.lang.toLowerCase().replace('_', '-') === 'en-us';
  return (
    english.find((voice) => isUs(voice) && voice.localService) ??
    english.find(isUs) ??
    english.find((voice) => voice.lang.toLowerCase().startsWith('en-gb')) ??
    english[0] ??
    null
  );
}

/** Retourne la voix disponible, ou null si aucune voix anglaise n'est installée. */
export function getVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  return pickAmericanVoice(voices) as SpeechSynthesisVoice | null;
}

/**
 * Prononce un texte en anglais américain.
 * Renvoie false si la synthèse vocale n'est pas disponible ; l'interface affiche alors un message.
 */
export function speak(text: string, options: SpeechOptions = {}): boolean {
  if (!isSpeechSupported() || !text.trim()) {
    options.onError?.();
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = options.rate ?? 0.9;
    utterance.pitch = 1;
    const voice = getVoice();
    if (voice) utterance.voice = voice;
    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.();
    synth.speak(utterance);
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignoré : rien à arrêter.
  }
}
