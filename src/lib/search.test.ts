import { describe, expect, it } from 'vitest';
import { EXPRESSIONS } from '../data/expressions';
import { filterExpressions, normalizeText } from './search';
import type { Expression } from '../types';

const sample: Expression[] = [
  {
    id: 'a',
    en: 'How much is it?',
    fr: 'Combien ça coûte ?',
    kind: 'phrase',
    theme: 'marche',
    level: 'debutant',
    lessonId: 'marche',
    lessonTitle: 'Au marché et dans les boutiques',
  },
  {
    id: 'b',
    en: 'Appointment',
    fr: 'Rendez-vous',
    aid: 'e-POÏNT-meunt',
    kind: 'mot',
    theme: 'telephone',
    level: 'intermediaire',
    lessonId: 'telephone',
    lessonTitle: 'Au téléphone',
  },
  {
    id: 'c',
    en: 'Deadline',
    fr: 'Date limite',
    aid: 'DÈD-laïn',
    kind: 'mot',
    theme: 'travail',
    level: 'avance',
    lessonId: 'travail',
    lessonTitle: 'Se présenter au travail',
  },
];

describe('normalizeText', () => {
  it('retire accents, majuscules et espaces superflus', () => {
    expect(normalizeText('  Marché   DE Noël ')).toBe('marche de noel');
    expect(normalizeText('Qu’est-ce que')).toBe("qu'est-ce que");
  });
});

describe('filterExpressions', () => {
  it('renvoie tout sans filtre', () => {
    expect(filterExpressions(sample, {})).toHaveLength(3);
  });

  it('cherche dans l’anglais et le français sans tenir compte des accents', () => {
    expect(filterExpressions(sample, { query: 'much' }).map((e) => e.id)).toEqual(['a']);
    expect(filterExpressions(sample, { query: 'rendez vous' }).map((e) => e.id)).toEqual(['b']);
    expect(filterExpressions(sample, { query: 'RENDEZ-VOUS' }).map((e) => e.id)).toEqual(['b']);
    expect(filterExpressions(sample, { query: 'marché' }).map((e) => e.id)).toEqual(['a']);
  });

  it('exige que tous les mots de la recherche soient présents', () => {
    expect(filterExpressions(sample, { query: 'how it' }).map((e) => e.id)).toEqual(['a']);
    expect(filterExpressions(sample, { query: 'how deadline' })).toEqual([]);
  });

  it('filtre par thème, niveau et type', () => {
    expect(filterExpressions(sample, { theme: 'travail' }).map((e) => e.id)).toEqual(['c']);
    expect(filterExpressions(sample, { level: 'intermediaire' }).map((e) => e.id)).toEqual(['b']);
    expect(filterExpressions(sample, { kind: 'phrase' }).map((e) => e.id)).toEqual(['a']);
    expect(filterExpressions(sample, { theme: 'marche', kind: 'mot' })).toEqual([]);
    expect(filterExpressions(sample, { theme: 'tous', level: 'tous', kind: 'tous' })).toHaveLength(
      3,
    );
  });

  it('trouve des résultats dans le contenu réel de l’application', () => {
    const result = filterExpressions(EXPRESSIONS, { query: 'check', theme: 'restaurant' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((e) => e.theme === 'restaurant')).toBe(true);
    const avance = filterExpressions(EXPRESSIONS, { level: 'avance' });
    expect(avance.length).toBeGreaterThan(0);
    expect(avance.every((e) => e.level === 'avance')).toBe(true);
  });
});
