import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'salutations',
  number: 1,
  title: 'Dire bonjour et se présenter',
  subtitleEn: 'Saying hello and introducing yourself',
  level: 'debutant',
  theme: 'salutations',
  minutes: 12,
  emoji: '👋',
  summary:
    'Les toutes premières phrases pour saluer quelqu’un, dire son nom et d’où l’on vient, avec politesse.',
  objectives: [
    'Saluer selon le moment de la journée (matin, soir).',
    'Dire son nom et demander celui de l’autre.',
    'Dire d’où l’on vient et où l’on habite.',
    'Prononcer correctement « th » et le « h » aspiré.',
  ],
  vocab: [
    { en: 'Hello', fr: 'Bonjour (salutation générale)', aid: 'hé-LO (h soufflé)' },
    { en: 'Good morning', fr: 'Bonjour (le matin)', aid: 'goud MOR-ning' },
    { en: 'Good evening', fr: 'Bonsoir', aid: 'goud IV-ning (le h ne se prononce pas)' },
    { en: 'How are you?', fr: 'Comment ça va ?', aid: 'haou ar you' },
    { en: 'I’m fine, thank you', fr: 'Je vais bien, merci', aid: 'aïm FAÏN, thènk you' },
    { en: 'Nice to meet you', fr: 'Enchanté(e)', aid: 'naïss tou MÎT you' },
    { en: 'Goodbye', fr: 'Au revoir', aid: 'goud-BAÏ' },
    { en: 'See you later', fr: 'À plus tard', aid: 'sî you LÉÏ-teur' },
  ],
  phrases: [
    { en: 'What’s your name?', fr: 'Comment tu t’appelles ? / Comment vous appelez-vous ?' },
    {
      en: 'My name is David. I’m from Burkina Faso.',
      fr: 'Je m’appelle David. Je viens du Burkina Faso.',
    },
    { en: 'I live in Ouagadougou.', fr: 'J’habite à Ouagadougou.' },
    {
      en: 'Have a good day!',
      fr: 'Bonne journée !',
      note: 'Très courant aux États-Unis quand on quitte quelqu’un.',
    },
  ],
  dialogue: {
    title: 'Le nouveau voisin',
    lines: [
      {
        speaker: 'Mrs. Carter',
        en: 'Good morning! Are you new here?',
        fr: 'Bonjour ! Vous êtes nouveau ici ?',
      },
      {
        speaker: 'Ali',
        en: 'Good morning. Yes, I am. My name is Ali.',
        fr: 'Bonjour. Oui. Je m’appelle Ali.',
      },
      {
        speaker: 'Mrs. Carter',
        en: 'Nice to meet you, Ali. I’m Mrs. Carter. Where are you from?',
        fr: 'Enchantée, Ali. Je suis Mme Carter. D’où venez-vous ?',
      },
      {
        speaker: 'Ali',
        en: 'I’m from Burkina Faso. I live on Maple Street now.',
        fr: 'Je viens du Burkina Faso. J’habite maintenant dans Maple Street.',
      },
      {
        speaker: 'Mrs. Carter',
        en: 'Wonderful! How are you today?',
        fr: 'Formidable ! Comment allez-vous aujourd’hui ?',
      },
      { speaker: 'Ali', en: 'I’m fine, thank you. And you?', fr: 'Je vais bien, merci. Et vous ?' },
      {
        speaker: 'Mrs. Carter',
        en: 'I’m good, thanks. Have a good day!',
        fr: 'Je vais bien, merci. Bonne journée !',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « th » soufflé',
      detail:
        'Placez doucement le bout de la langue entre les dents et soufflez. Ne dites pas « z » ni « s » : la gorge ne vibre pas.',
      examples: [
        { en: 'thank you', hint: 'souffler « thènk »' },
        { en: 'think', hint: '« thïnke », sans dire « sink »' },
      ],
    },
    {
      title: 'Le « h » aspiré',
      detail:
        'En anglais, le « h » au début d’un mot se prononce par un petit souffle. En français, on ne souffle pas.',
      examples: [
        { en: 'hello', hint: '« hé-LO »' },
        { en: 'how', hint: '« haou »' },
      ],
    },
    {
      title: 'Les voyelles longues',
      detail: 'Le son « ee » est long, comme un « i » que l’on tient. Ne le raccourcissez pas.',
      examples: [
        { en: 'see', hint: '« sîî » long' },
        { en: 'meet', hint: '« mîît » long' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Il est 8 h du matin. Comment saluez-vous votre voisin ?',
      options: ['Good evening', 'Good morning', 'Goodbye', 'See you later'],
      answer: 1,
      explanation: '« Good morning » s’utilise le matin, jusqu’au début de l’après-midi.',
    },
    {
      prompt: 'Que signifie « Nice to meet you » ?',
      options: ['À plus tard', 'Comment ça va ?', 'Enchanté(e)', 'Bonne nuit'],
      answer: 2,
      explanation: 'On le dit quand on rencontre quelqu’un pour la première fois.',
    },
    {
      prompt: 'Comment dit-on « Je viens du Burkina Faso » ?',
      options: [
        'I live in Burkina Faso.',
        'I’m from Burkina Faso.',
        'My name is Burkina Faso.',
        'I’m fine, thank you.',
      ],
      answer: 1,
      explanation: '« I’m from… » veut dire « Je viens de… ».',
    },
    {
      prompt: 'Quelle réponse convient à « How are you? » ?',
      options: ['I’m fine, thank you.', 'My name is Ali.', 'Goodbye.', 'Nice to meet you.'],
      answer: 0,
      explanation: 'On répond avec son état : « I’m fine », « I’m good », etc.',
    },
    {
      prompt: 'Dans « thank you », comment prononce-t-on « th » ?',
      options: [
        'Comme un « z »',
        'Comme un « s »',
        'Langue entre les dents, en soufflant',
        'Comme un « t » sec',
      ],
      answer: 2,
      explanation: 'Le « th » de « thank » est soufflé : la langue touche légèrement les dents.',
    },
  ],
};

export default lesson;
