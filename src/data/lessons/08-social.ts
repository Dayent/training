import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'social',
  number: 8,
  title: 'Discuter et créer des liens',
  subtitleEn: 'Small talk and making friends',
  level: 'intermediaire',
  theme: 'social',
  minutes: 15,
  emoji: '💬',
  summary:
    'Bavarder aux États-Unis : parler de la météo, du week-end, de sa famille et inviter quelqu’un à sortir.',
  objectives: [
    'Engager une conversation informelle (« small talk »).',
    'Réagir avec intérêt et poser des questions de suivi.',
    'Parler de sa famille et de ses loisirs.',
    'Proposer une invitation simple.',
  ],
  vocab: [
    { en: 'Weekend', fr: 'Week-end', aid: 'OUÏK-ènd' },
    { en: 'Hobbies', fr: 'Loisirs', aid: 'HO-bi-z' },
    { en: 'By the way', fr: 'Au fait', aid: 'baï ze OUÉÏ' },
    { en: 'That sounds fun', fr: 'Ça a l’air amusant', aid: 'zat saoundz feun' },
    { en: 'What about you?', fr: 'Et vous ? / Et toi ?', aid: 'ouat e-BAOUT you' },
    { en: 'I’d love to', fr: 'Avec plaisir', aid: 'aïd lov tou' },
    { en: 'Maybe another time', fr: 'Peut-être une autre fois', aid: 'MÉÏ-bi e-NE-zeur taïm' },
    { en: 'See you around', fr: 'À bientôt dans le coin', aid: 'sî you e-RAOUND' },
  ],
  phrases: [
    { en: 'How was your weekend?', fr: 'C’était comment ton week-end ?' },
    {
      en: 'Do you want to grab a coffee sometime?',
      fr: 'Tu veux prendre un café un de ces jours ?',
    },
    { en: 'I really enjoyed talking with you.', fr: 'J’ai vraiment aimé discuter avec vous.' },
    { en: 'What do you do for fun?', fr: 'Qu’est-ce que tu fais pour t’amuser ?' },
  ],
  dialogue: {
    title: 'Une rencontre à la salle de sport',
    lines: [
      { speaker: 'Mike', en: 'Hey, great workout today!', fr: 'Hé, super séance aujourd’hui !' },
      {
        speaker: 'Bintou',
        en: 'Thanks! I’m pretty tired now.',
        fr: 'Merci ! Je suis assez fatiguée maintenant.',
      },
      {
        speaker: 'Mike',
        en: 'By the way, what do you do for fun?',
        fr: 'Au fait, qu’est-ce que tu fais pour t’amuser ?',
      },
      {
        speaker: 'Bintou',
        en: 'I like cooking and reading. What about you?',
        fr: 'J’aime cuisiner et lire. Et toi ?',
      },
      {
        speaker: 'Mike',
        en: 'I play soccer on weekends. Do you want to grab a coffee sometime?',
        fr: 'Je joue au foot le week-end. Tu veux prendre un café un de ces jours ?',
      },
      {
        speaker: 'Bintou',
        en: 'I’d love to! How about Saturday afternoon?',
        fr: 'Avec plaisir ! Samedi après-midi, ça te va ?',
      },
      {
        speaker: 'Mike',
        en: 'That sounds fun. See you around!',
        fr: 'Ça a l’air chouette. À bientôt dans le coin !',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « w » de « weekend »',
      detail:
        'Le « w » se prononce « ou » très court. « Weekend » se dit « OUÏK-ènd », pas « ouikende » avec un e final.',
      examples: [
        { en: 'weekend', hint: 'OUÏK-ènd' },
        { en: 'what', hint: '« ouat »' },
      ],
    },
    {
      title: 'Le « th » sonore de « that » et « the »',
      detail:
        'La langue touche légèrement les dents du haut et la voix vibre. « That » ressemble à « zat » avec la langue entre les dents.',
      examples: [
        { en: 'that', hint: '« zat » (langue entre les dents)' },
        { en: 'another', hint: 'e-NE-zeur' },
      ],
    },
    {
      title: 'Les contractions',
      detail:
        'À l’oral, « I would love to » devient « I’d love to ». Les contractions sont la norme à l’oral aux États-Unis.',
      examples: [
        { en: 'I’d love to', hint: '« aïd lov tou »' },
        { en: 'What about you?', hint: '« ouat e-BAOUT you »' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment demandez-vous gentiment à quelqu’un de prendre un café ?',
      options: [
        'Do you want to grab a coffee sometime?',
        'Give me a coffee.',
        'Where is the coffee?',
        'I’ll take it.',
      ],
      answer: 0,
      explanation: '« Grab a coffee » est une façon informelle et amicale de proposer un café.',
    },
    {
      prompt: 'Que répond-on pour accepter une invitation avec enthousiasme ?',
      options: ['I’d love to!', 'Maybe another time.', 'Wrong number.', 'Keep the change.'],
      answer: 0,
      explanation: '« I’d love to » = « Avec plaisir ».',
    },
    {
      prompt: 'Que signifie « By the way » ?',
      options: ['Au fait', 'À bientôt', 'Par ici', 'Bonne journée'],
      answer: 0,
      explanation: 'On l’utilise pour introduire un nouveau sujet.',
    },
    {
      prompt: 'Un ami vous demande « What about you? ». Que veut-il dire ?',
      options: ['Où es-tu ?', 'Et toi ?', 'Qui es-tu ?', 'Tu viens ?'],
      answer: 1,
      explanation: 'On renvoie la question à son interlocuteur.',
    },
    {
      prompt: 'Comment prononce-t-on « weekend » ?',
      options: ['« ouikende »', '« OUÏK-ènd »', '« vik-end »', '« oui-kèndé »'],
      answer: 1,
      explanation: 'Deux syllabes, accent sur la première, sans « e » final.',
    },
  ],
};

export default lesson;
