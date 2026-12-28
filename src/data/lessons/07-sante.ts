import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'sante',
  number: 7,
  title: 'Chez le médecin et à la pharmacie',
  subtitleEn: 'At the doctor’s and the pharmacy',
  level: 'intermediaire',
  theme: 'sante',
  minutes: 16,
  emoji: '🩺',
  summary:
    'Décrire un symptôme, comprendre les questions du médecin et demander un médicament à la pharmacie.',
  objectives: [
    'Dire où vous avez mal avec « I have a… ».',
    'Décrire la durée et l’intensité d’un symptôme.',
    'Comprendre les consignes de prise d’un médicament.',
    'Appeler les secours et dire « I need help ».',
  ],
  vocab: [
    { en: 'Headache', fr: 'Mal de tête', aid: 'HÈD-éïk' },
    { en: 'Stomachache', fr: 'Mal de ventre', aid: 'STA-meuk-éïk' },
    { en: 'Fever', fr: 'Fièvre', aid: 'FÎ-veur' },
    { en: 'Cough', fr: 'Toux', aid: 'kof' },
    { en: 'Prescription', fr: 'Ordonnance', aid: 'pri-SKRIP-cheun' },
    { en: 'Painkiller', fr: 'Antidouleur', aid: 'PÉÏN-ki-leur' },
    { en: 'Twice a day', fr: 'Deux fois par jour', aid: 'TOUAÏSS e déï' },
    { en: 'Insurance', fr: 'Assurance santé', aid: 'in-CHOU-reunce' },
  ],
  phrases: [
    { en: 'I have a sore throat and a fever.', fr: 'J’ai mal à la gorge et de la fièvre.' },
    { en: 'It hurts right here.', fr: 'Ça fait mal juste ici.' },
    { en: 'I’m allergic to penicillin.', fr: 'Je suis allergique à la pénicilline.' },
    { en: 'How often should I take it?', fr: 'À quelle fréquence dois-je le prendre ?' },
  ],
  dialogue: {
    title: 'Une consultation au cabinet',
    lines: [
      {
        speaker: 'Doctor',
        en: 'What brings you in today?',
        fr: 'Qu’est-ce qui vous amène aujourd’hui ?',
      },
      {
        speaker: 'Issa',
        en: 'I have a headache and a fever since yesterday.',
        fr: 'J’ai mal à la tête et de la fièvre depuis hier.',
      },
      {
        speaker: 'Doctor',
        en: 'Do you have a cough or a sore throat?',
        fr: 'Avez-vous une toux ou mal à la gorge ?',
      },
      {
        speaker: 'Issa',
        en: 'Yes, my throat hurts when I swallow.',
        fr: 'Oui, ma gorge me fait mal quand j’avale.',
      },
      {
        speaker: 'Doctor',
        en: 'Let me take a look. You have a mild infection.',
        fr: 'Laissez-moi regarder. Vous avez une légère infection.',
      },
      { speaker: 'Issa', en: 'Is it serious?', fr: 'C’est grave ?' },
      {
        speaker: 'Doctor',
        en: 'No. I’ll give you a prescription. Take one pill twice a day for five days.',
        fr: 'Non. Je vous donne une ordonnance. Prenez un comprimé deux fois par jour pendant cinq jours.',
      },
      {
        speaker: 'Issa',
        en: 'Thank you, doctor. How much do I owe you?',
        fr: 'Merci, docteur. Combien vous dois-je ?',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « ea » de « headache »',
      detail:
        'Le « ea » de « head » se prononce comme un « è » court. On ne dit pas « hi-dèk » ni « hédéak ».',
      examples: [
        { en: 'headache', hint: 'HÈD-éïk' },
        { en: 'health', hint: '« hèlth »' },
      ],
    },
    {
      title: 'Le « ou » de « cough »',
      detail:
        '« Cough » rime avec « off » : le son est « of », court. Attention à l’orthographe trompeuse.',
      examples: [
        { en: 'cough', hint: '« kof »' },
        { en: 'enough', hint: '« i-NOF »' },
      ],
    },
    {
      title: 'Le « h » de « hurt »',
      detail:
        'Soufflez bien le « h » au début de « hurt » : « heurt ». Sans le souffle, on entend « art » (l’art).',
      examples: [
        { en: 'hurt', hint: '« heurte »' },
        { en: 'how often', hint: '« haou OF-eun »' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment dit-on « J’ai mal à la tête » ?',
      options: [
        'I have a headache.',
        'I have a stomachache.',
        'I have a cough.',
        'I have a fever.',
      ],
      answer: 0,
      explanation: '« Headache » = mal de tête.',
    },
    {
      prompt: 'Le médecin vous dit « Take one pill twice a day ». Que faites-vous ?',
      options: [
        'Un comprimé par semaine',
        'Un comprimé deux fois par jour',
        'Deux comprimés une fois par jour',
        'Un comprimé toutes les deux heures',
      ],
      answer: 1,
      explanation: '« Twice a day » = deux fois par jour.',
    },
    {
      prompt: 'Que signifie « I’m allergic to penicillin » ?',
      options: [
        'Je suis sensible au froid',
        'Je suis allergique à la pénicilline',
        'Je prends de la pénicilline',
        'Je n’ai pas d’ordonnance',
      ],
      answer: 1,
      explanation: '« Allergic to… » = allergique à…',
    },
    {
      prompt: '« I have a sore throat » se traduit par :',
      options: [
        'J’ai mal à la gorge',
        'J’ai mal aux dents',
        'J’ai de la fièvre',
        'J’ai mal au dos',
      ],
      answer: 0,
      explanation: '« Sore throat » = mal à la gorge.',
    },
    {
      prompt: 'Comment prononce-t-on « cough » ?',
      options: ['« kof »', '« kofe »', '« kaoug »', '« kou-gh »'],
      answer: 0,
      explanation: '« cough » se prononce « kof », avec un son court.',
    },
  ],
};

export default lesson;
