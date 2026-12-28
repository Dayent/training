import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'marche',
  number: 2,
  title: 'Au marché et dans les boutiques',
  subtitleEn: 'At the market and in stores',
  level: 'debutant',
  theme: 'marche',
  minutes: 14,
  emoji: '🧺',
  summary: 'Demander un prix, négocier avec le sourire, choisir une quantité et payer à la caisse.',
  objectives: [
    'Demander le prix d’un article.',
    'Dire que c’est trop cher et proposer un autre prix.',
    'Utiliser « this », « that » et les nombres.',
    'Comprendre ce que dit le vendeur ou la caissière.',
  ],
  vocab: [
    { en: 'How much is it?', fr: 'Combien ça coûte ?', aid: 'haou match iz it' },
    { en: 'That’s too expensive', fr: 'C’est trop cher', aid: 'zats tou iks-PÈN-siv' },
    {
      en: 'Can you give me a discount?',
      fr: 'Pouvez-vous me faire une réduction ?',
      aid: 'kèn you guiv mî e DIS-kaount',
    },
    { en: 'I’ll take it', fr: 'Je le prends', aid: 'aïl TÉÏK it' },
    { en: 'Do you have…?', fr: 'Avez-vous… ?', aid: 'dou you HAV' },
    { en: 'Cash or card?', fr: 'Espèces ou carte ?', aid: 'kache or kard' },
    { en: 'Receipt', fr: 'Reçu', aid: 'ri-SÎT (le p final se prononce)' },
    { en: 'Change', fr: 'Monnaie (rendu de monnaie)', aid: 'tchéndj' },
  ],
  phrases: [
    {
      en: 'How much is a pound of tomatoes?',
      fr: 'Combien coûte une livre de tomates ?',
      note: 'Aux États-Unis, on pèse souvent en pounds (livres), pas en kilos.',
    },
    { en: 'I’m just looking, thanks.', fr: 'Je regarde seulement, merci.' },
    { en: 'Can I pay with my card?', fr: 'Je peux payer par carte ?' },
    { en: 'Keep the change.', fr: 'Gardez la monnaie.' },
  ],
  dialogue: {
    title: 'Au stand de légumes',
    lines: [
      {
        speaker: 'Vendor',
        en: 'Good afternoon! What can I get you?',
        fr: 'Bonjour ! Qu’est-ce que je vous sers ?',
      },
      { speaker: 'Fatou', en: 'How much are the tomatoes?', fr: 'Combien coûtent les tomates ?' },
      { speaker: 'Vendor', en: 'Three dollars a pound.', fr: 'Trois dollars la livre.' },
      {
        speaker: 'Fatou',
        en: 'That’s a little expensive. Can you give me a discount?',
        fr: 'C’est un peu cher. Pouvez-vous me faire une réduction ?',
      },
      {
        speaker: 'Vendor',
        en: 'Okay, for you: two dollars fifty.',
        fr: 'D’accord, pour vous : deux dollars cinquante.',
      },
      {
        speaker: 'Fatou',
        en: 'Great, I’ll take two pounds.',
        fr: 'Parfait, je prends deux livres.',
      },
      { speaker: 'Vendor', en: 'Cash or card?', fr: 'Espèces ou carte ?' },
      {
        speaker: 'Fatou',
        en: 'Cash. Here you go. Keep the change.',
        fr: 'Espèces. Voilà. Gardez la monnaie.',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « r » américain',
      detail:
        'Le « r » américain se prononce avec la langue reculée, sans la faire rouler. On arrondit un peu les lèvres.',
      examples: [
        { en: 'price', hint: '« praïss »' },
        { en: 'receipt', hint: '« ri-SÎT »' },
      ],
    },
    {
      title: 'Le « u » de « much »',
      detail:
        'Le son de « much » et « discount » ressemble à un « e » très court, bouche détendue, pas à un « ou » français.',
      examples: [
        { en: 'much', hint: '« match »' },
        { en: 'customer', hint: '« KAS-teu-meur »' },
      ],
    },
    {
      title: 'L’accent tonique change le sens',
      detail:
        'En anglais, la syllabe forte est plus haute et plus longue. Dans « receipt », c’est la deuxième syllabe.',
      examples: [
        { en: 'discount', hint: 'DIS-kaount' },
        { en: 'expensive', hint: 'iks-PÈN-siv' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment demandez-vous le prix d’un article ?',
      options: ['How are you?', 'How much is it?', 'What’s your name?', 'Where is it?'],
      answer: 1,
      explanation: '« How much is it? » = « Combien ça coûte ? ».',
    },
    {
      prompt: 'Un vendeur vous dit « Cash or card? ». Que propose-t-il ?',
      options: [
        'De choisir un légume',
        'De payer en espèces ou par carte',
        'De revenir demain',
        'De prendre un reçu',
      ],
      answer: 1,
      explanation: '« Cash » = espèces, « card » = carte bancaire.',
    },
    {
      prompt: 'Quelle phrase utilisez-vous pour dire que le prix est trop élevé ?',
      options: ['I’ll take it', 'That’s too expensive', 'Keep the change', 'I’m just looking'],
      answer: 1,
      explanation: '« Too expensive » = trop cher.',
    },
    {
      prompt: 'Que signifie « I’ll take it » ?',
      options: ['Je le prends', 'Je le laisse', 'Je reviens', 'C’est gratuit'],
      answer: 0,
      explanation: 'On le dit quand on décide d’acheter l’article.',
    },
    {
      prompt: 'Comment prononce-t-on la première syllabe de « discount » ?',
      options: [
        '« dis » avec un i long',
        '« daï »',
        '« di » court et détendu',
        '« di » avec un d mouillé',
      ],
      answer: 2,
      explanation: 'L’accent tombe sur « DIS », et le « i » est court.',
    },
  ],
};

export default lesson;
