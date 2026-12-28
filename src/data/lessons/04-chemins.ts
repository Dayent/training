import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'chemins',
  number: 4,
  title: 'Demander et indiquer son chemin',
  subtitleEn: 'Asking for and giving directions',
  level: 'debutant',
  theme: 'chemins',
  minutes: 12,
  emoji: '🧭',
  summary:
    'Trouver son chemin dans une ville américaine : demander où se trouve un lieu et comprendre la réponse.',
  objectives: [
    'Demander où se trouve un lieu.',
    'Comprendre « left », « right », « straight » et « block ».',
    'Demander si c’est loin ou si c’est à pied.',
    'Donner un itinéraire simple à quelqu’un.',
  ],
  vocab: [
    { en: 'Excuse me', fr: 'Excusez-moi', aid: 'iks-KYOUZ mî' },
    { en: 'Where is…?', fr: 'Où est… ?', aid: 'OUÈR iz' },
    { en: 'Turn left', fr: 'Tournez à gauche', aid: 'teurn LÈFT' },
    { en: 'Turn right', fr: 'Tournez à droite', aid: 'teurn RAÏT' },
    { en: 'Go straight', fr: 'Allez tout droit', aid: 'go STRÉÏT' },
    { en: 'Block', fr: 'Rue / pâté de maisons', aid: 'blok' },
    { en: 'Corner', fr: 'Coin de rue', aid: 'KOR-neur' },
    { en: 'Is it far?', fr: 'C’est loin ?', aid: 'iz it far' },
  ],
  phrases: [
    { en: 'Excuse me, where is the bus station?', fr: 'Excusez-moi, où est la gare routière ?' },
    { en: 'It’s a five-minute walk.', fr: 'C’est à cinq minutes à pied.' },
    { en: 'It’s across from the bank.', fr: 'C’est juste en face de la banque.' },
    { en: 'Sorry, I’m not from here.', fr: 'Désolé, je ne suis pas d’ici.' },
  ],
  dialogue: {
    title: 'Trouver la poste',
    lines: [
      {
        speaker: 'Mariam',
        en: 'Excuse me, where is the post office?',
        fr: 'Excusez-moi, où est la poste ?',
      },
      {
        speaker: 'Stranger',
        en: 'Go straight for two blocks.',
        fr: 'Allez tout droit pendant deux rues.',
      },
      {
        speaker: 'Mariam',
        en: 'Okay, straight for two blocks. Then what?',
        fr: 'D’accord, tout droit pendant deux rues. Et ensuite ?',
      },
      {
        speaker: 'Stranger',
        en: 'Then turn left at the corner. It’s next to the bank.',
        fr: 'Ensuite, tournez à gauche au coin. C’est à côté de la banque.',
      },
      { speaker: 'Mariam', en: 'Is it far?', fr: 'C’est loin ?' },
      {
        speaker: 'Stranger',
        en: 'No, it’s a five-minute walk.',
        fr: 'Non, c’est à cinq minutes à pied.',
      },
      { speaker: 'Mariam', en: 'Thank you so much!', fr: 'Merci beaucoup !' },
    ],
  },
  pronunciation: [
    {
      title: 'Le « w »',
      detail:
        'Le « w » se prononce en arrondissant les lèvres comme pour un « ou », puis en ouvrant vite : « ou-a ».',
      examples: [
        { en: 'where', hint: '« ouèr »' },
        { en: 'walk', hint: '« ouok »' },
      ],
    },
    {
      title: 'Le « i » long de « right » et « five »',
      detail:
        'Le « igh » et le « i » devant consonne se prononcent « aï », avec un son qui glisse.',
      examples: [
        { en: 'right', hint: '« raït »' },
        { en: 'five', hint: '« faïv »' },
      ],
    },
    {
      title: 'Le « r » final de « far » et « corner »',
      detail:
        'Le « r » final se prononce toujours en anglais américain : la langue se recule, les lèvres s’arrondissent.',
      examples: [
        { en: 'far', hint: '« far »' },
        { en: 'corner', hint: 'KOR-neur' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment demandez-vous où est la banque ?',
      options: ['Where is the bank?', 'How is the bank?', 'Who is the bank?', 'When is the bank?'],
      answer: 0,
      explanation: '« Where is…? » = « Où est… ? ».',
    },
    {
      prompt: '« Turn right at the corner » veut dire :',
      options: [
        'Tournez à gauche au coin',
        'Tournez à droite au coin',
        'Allez tout droit',
        'Traversez la rue',
      ],
      answer: 1,
      explanation: '« Right » = droite. « Left » = gauche.',
    },
    {
      prompt: 'Que signifie « a five-minute walk » ?',
      options: ['Cinq minutes en voiture', 'Cinq minutes à pied', 'Cinq rues', 'Cinq dollars'],
      answer: 1,
      explanation: '« Walk » = marche à pied.',
    },
    {
      prompt: 'Quelle phrase utilisez-vous si vous ne connaissez pas le quartier ?',
      options: [
        'Sorry, I’m not from here.',
        'Keep the change.',
        'I’ll take it.',
        'Have a good day!',
      ],
      answer: 0,
      explanation: 'Cela veut dire « Désolé, je ne suis pas d’ici ».',
    },
    {
      prompt: 'Combien de syllabes entend-on dans « straight » ?',
      options: ['Une seule, longue', 'Deux', 'Trois', 'Aucune'],
      answer: 0,
      explanation: '« Straight » se prononce « stréït » en une syllabe.',
    },
  ],
};

export default lesson;
