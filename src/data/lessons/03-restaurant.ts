import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'restaurant',
  number: 3,
  title: 'Commander au restaurant',
  subtitleEn: 'Ordering at a restaurant',
  level: 'debutant',
  theme: 'restaurant',
  minutes: 14,
  emoji: '🍽️',
  summary:
    'Réserver une table, commander un plat et une boisson, demander l’addition et laisser un pourboire.',
  objectives: [
    'Commander poliment avec « I’d like… » et « Could I have…? ».',
    'Poser des questions sur un plat.',
    'Demander l’addition et payer.',
    'Comprendre les mots courants d’un menu américain.',
  ],
  vocab: [
    {
      en: 'Table for two, please',
      fr: 'Une table pour deux, s’il vous plaît',
      aid: 'TÉÏ-beul for tou, plîz',
    },
    { en: 'Menu', fr: 'Menu', aid: 'MÈN-you' },
    { en: 'Appetizer', fr: 'Entrée', aid: 'A-pi-taï-zeur' },
    { en: 'Main course', fr: 'Plat principal', aid: 'MÉÏN kors' },
    { en: 'Water', fr: 'Eau', aid: 'OUO-deur (r américain)' },
    { en: 'Bill / Check', fr: 'Addition', aid: 'bil / tchèk' },
    { en: 'Tip', fr: 'Pourboire', aid: 'tip' },
    { en: 'Waitress / Server', fr: 'Serveuse / Serveur', aid: 'OUÉÏ-trèss / SEUR-veur' },
  ],
  phrases: [
    { en: 'Could I have the chicken, please?', fr: 'Puis-je avoir le poulet, s’il vous plaît ?' },
    { en: 'What do you recommend?', fr: 'Que recommandez-vous ?' },
    {
      en: 'No ice, please.',
      fr: 'Sans glace, s’il vous plaît.',
      note: 'Aux États-Unis, les boissons sont souvent servies avec beaucoup de glace.',
    },
    {
      en: 'Can we have the check, please?',
      fr: 'Pouvons-nous avoir l’addition, s’il vous plaît ?',
    },
  ],
  dialogue: {
    title: 'Dîner chez « Rosa’s Diner »',
    lines: [
      { speaker: 'Server', en: 'Hi! Table for two?', fr: 'Bonjour ! Une table pour deux ?' },
      {
        speaker: 'Kofi',
        en: 'Yes, please. Could we sit by the window?',
        fr: 'Oui, s’il vous plaît. Pouvons-nous nous asseoir près de la fenêtre ?',
      },
      {
        speaker: 'Server',
        en: 'Of course. Here are your menus.',
        fr: 'Bien sûr. Voici vos menus.',
      },
      {
        speaker: 'Kofi',
        en: 'Thank you. What do you recommend?',
        fr: 'Merci. Que recommandez-vous ?',
      },
      {
        speaker: 'Server',
        en: 'The grilled chicken is very good tonight.',
        fr: 'Le poulet grillé est très bon ce soir.',
      },
      {
        speaker: 'Kofi',
        en: 'Great. I’d like the grilled chicken and a glass of water, no ice, please.',
        fr: 'Parfait. Je voudrais le poulet grillé et un verre d’eau, sans glace, s’il vous plaît.',
      },
      { speaker: 'Server', en: 'Coming right up!', fr: 'Tout de suite !' },
      {
        speaker: 'Kofi',
        en: 'Can we have the check, please?',
        fr: 'Pouvons-nous avoir l’addition, s’il vous plaît ?',
      },
      { speaker: 'Server', en: 'Sure. Here you go.', fr: 'Bien sûr. Voilà.' },
    ],
  },
  pronunciation: [
    {
      title: 'Le « t » américain entre deux voyelles',
      detail:
        'Entre deux voyelles, le « t » devient très léger, presque comme un « d » mou. C’est normal aux États-Unis.',
      examples: [
        { en: 'water', hint: '« OUO-deur »' },
        { en: 'table', hint: '« TÉÏ-beul »' },
      ],
    },
    {
      title: 'Le « l » final',
      detail: 'Le « l » en fin de mot est plus sombre qu’en français. La langue se recule un peu.',
      examples: [
        { en: 'table', hint: '« TÉÏ-beul »' },
        { en: 'bill', hint: '« bil »' },
      ],
    },
    {
      title: 'Le son « er »',
      detail:
        'Dans « server » ou « water », la fin « er » se prononce comme un « e » court suivi d’un léger « r ».',
      examples: [
        { en: 'server', hint: 'SEUR-veur' },
        { en: 'dinner', hint: 'DI-neur' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment demandez-vous poliment le poulet ?',
      options: [
        'Give me chicken.',
        'Could I have the chicken, please?',
        'Chicken is expensive.',
        'Where is the chicken?',
      ],
      answer: 1,
      explanation: '« Could I have…, please? » est la formule polie pour commander.',
    },
    {
      prompt: 'Que signifie « Can we have the check, please? » ?',
      options: [
        'Pouvons-nous avoir le menu ?',
        'Pouvons-nous avoir l’addition ?',
        'Pouvons-nous changer de table ?',
        'Pouvons-nous commander ?',
      ],
      answer: 1,
      explanation: '« Check » (ou « bill ») = l’addition.',
    },
    {
      prompt: 'Aux États-Unis, que laisse-t-on pour le serveur ?',
      options: ['Un ticket', 'Un pourboire (tip)', 'Rien du tout', 'Un reçu'],
      answer: 1,
      explanation: 'Le pourboire (« tip ») est une pratique courante au restaurant.',
    },
    {
      prompt: 'Comment dit-on « sans glace, s’il vous plaît » ?',
      options: ['No ice, please', 'No water, please', 'No salt, please', 'No table, please'],
      answer: 0,
      explanation: '« Ice » = glace. « No ice, please » est très utile aux États-Unis.',
    },
    {
      prompt: 'Dans « water », comment sonne le « t » ?',
      options: [
        'Un « t » fort comme en français',
        'Comme un « d » très léger',
        'Un « th »',
        'Il ne se prononce pas du tout',
      ],
      answer: 1,
      explanation:
        'Entre deux voyelles, le « t » américain s’adoucit et ressemble presque à un « d ».',
    },
  ],
};

export default lesson;
