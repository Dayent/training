import { afterEach, describe, expect, it, vi } from 'vitest';
import { pickAmericanVoice } from './speech';

const voices = [
  { lang: 'fr-FR', name: 'Amelie', localService: true },
  { lang: 'en-GB', name: 'Daniel', localService: true },
  { lang: 'en-US', name: 'Samantha', localService: false },
];

describe('pickAmericanVoice', () => {
  afterEach(() => vi.restoreAllMocks());

  it('préfère une voix en-US', () => {
    expect(pickAmericanVoice(voices)?.name).toBe('Samantha');
  });

  it('préfère une voix en-US locale quand elle existe', () => {
    const withLocal = [...voices, { lang: 'en-US', name: 'Alex', localService: true }];
    expect(pickAmericanVoice(withLocal)?.name).toBe('Alex');
  });

  it('se rabat sur une autre voix anglaise', () => {
    expect(pickAmericanVoice(voices.filter((voice) => voice.lang !== 'en-US'))?.name).toBe(
      'Daniel',
    );
  });

  it('renvoie null sans voix anglaise', () => {
    expect(pickAmericanVoice(voices.filter((voice) => !voice.lang.startsWith('en')))).toBeNull();
    expect(pickAmericanVoice([])).toBeNull();
  });
});
