import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'telephone',
  number: 5,
  title: 'Au téléphone',
  subtitleEn: 'On the phone',
  level: 'intermediaire',
  theme: 'telephone',
  minutes: 15,
  emoji: '📞',
  summary:
    'Répondre au téléphone, se présenter, laisser un message et prendre un rendez-vous sans perdre le fil.',
  objectives: [
    'Répondre et se présenter au téléphone.',
    'Demander à parler à quelqu’un et patienter.',
    'Laisser un message clair avec un numéro.',
    'Prendre et confirmer un rendez-vous.',
  ],
  vocab: [
    {
      en: 'This is Aminata speaking',
      fr: 'Aminata à l’appareil',
      aid: 'ziss iz a-mi-NA-ta SPI-king',
    },
    { en: 'Hold on, please', fr: 'Patientez, s’il vous plaît', aid: 'hold on plîz' },
    {
      en: 'Can I take a message?',
      fr: 'Puis-je prendre un message ?',
      aid: 'kèn aï TÉÏK e MÈ-sidj',
    },
    { en: 'Call back', fr: 'Rappeler', aid: 'kol BAK' },
    { en: 'Wrong number', fr: 'Mauvais numéro', aid: 'rong NEUM-beur' },
    { en: 'Appointment', fr: 'Rendez-vous', aid: 'e-POÏNT-meunt' },
    { en: 'Available', fr: 'Disponible', aid: 'e-VÉÏ-le-beul' },
    { en: 'Voicemail', fr: 'Messagerie vocale', aid: 'VOÏSS-méïl' },
  ],
  phrases: [
    {
      en: 'May I speak to Mr. Johnson, please?',
      fr: 'Puis-je parler à M. Johnson, s’il vous plaît ?',
    },
    { en: 'Could you say that again, please?', fr: 'Pouvez-vous répéter, s’il vous plaît ?' },
    {
      en: 'Let me repeat my number: five-five-five, two-three-four-one.',
      fr: 'Je répète mon numéro : cinq-cinq-cinq, deux-trois-quatre-un.',
    },
    {
      en: 'I’m calling to reschedule my appointment.',
      fr: 'J’appelle pour reporter mon rendez-vous.',
    },
  ],
  dialogue: {
    title: 'Un rendez-vous chez le dentiste',
    lines: [
      {
        speaker: 'Receptionist',
        en: 'Good morning, Smile Dental. How can I help you?',
        fr: 'Bonjour, cabinet Smile Dental. Comment puis-je vous aider ?',
      },
      {
        speaker: 'Salif',
        en: 'Hello, this is Salif Ouédraogo. May I speak to Dr. Lee, please?',
        fr: 'Bonjour, Salif Ouédraogo à l’appareil. Puis-je parler au Dr Lee, s’il vous plaît ?',
      },
      {
        speaker: 'Receptionist',
        en: 'Dr. Lee is with a patient. Can I take a message?',
        fr: 'Le Dr Lee est avec un patient. Puis-je prendre un message ?',
      },
      {
        speaker: 'Salif',
        en: 'Yes, please. I’m calling to reschedule my appointment.',
        fr: 'Oui, s’il vous plaît. J’appelle pour reporter mon rendez-vous.',
      },
      {
        speaker: 'Receptionist',
        en: 'Sure. Are you available on Thursday at 3 p.m.?',
        fr: 'Bien sûr. Êtes-vous disponible jeudi à 15 h ?',
      },
      {
        speaker: 'Salif',
        en: 'Thursday at 3 works for me. Could you say that again?',
        fr: 'Jeudi à 15 h me convient. Pouvez-vous répéter ?',
      },
      {
        speaker: 'Receptionist',
        en: 'Thursday, 3 p.m. We’ll call you back to confirm.',
        fr: 'Jeudi, 15 h. Nous vous rappellerons pour confirmer.',
      },
      { speaker: 'Salif', en: 'Thank you very much. Goodbye.', fr: 'Merci beaucoup. Au revoir.' },
    ],
  },
  pronunciation: [
    {
      title: 'Le « th » sonore',
      detail:
        'Dans « this » et « the », le « th » vibre dans la gorge. C’est le même geste que pour « thank », mais avec la voix.',
      examples: [
        { en: 'this', hint: '« ziss » avec la langue entre les dents' },
        { en: 'the', hint: '« ze » avec la langue entre les dents' },
      ],
    },
    {
      title: 'Le « ng » de « speaking »',
      detail: 'Le « ng » se prononce dans le nez, sans prononcer le « g » final.',
      examples: [
        { en: 'speaking', hint: 'SPÎ-king' },
        { en: 'calling', hint: 'KO-ling' },
      ],
    },
    {
      title: 'L’intonation qui monte',
      detail:
        'Dans une question fermée (oui/non), la voix monte à la fin. Dans une question ouverte, elle descend.',
      examples: [
        { en: 'Are you available?', hint: 'voix qui monte à la fin' },
        { en: 'Where are you from?', hint: 'voix qui descend à la fin' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment vous présentez-vous au téléphone ?',
      options: [
        'This is Salif speaking.',
        'I am Salif, goodbye.',
        'Who is this?',
        'Hold on, please.',
      ],
      answer: 0,
      explanation: 'Au téléphone, on dit « This is … speaking » pour se présenter.',
    },
    {
      prompt: 'Que signifie « Could you say that again, please? » ?',
      options: [
        'Pouvez-vous parler plus fort ?',
        'Pouvez-vous répéter ?',
        'Pouvez-vous rappeler plus tard ?',
        'Pouvez-vous donner votre numéro ?',
      ],
      answer: 1,
      explanation: 'On le dit quand on n’a pas bien entendu.',
    },
    {
      prompt: 'Un inconnu vous demande « Can I take a message? ». Que se passe-t-il ?',
      options: [
        'Il veut raccrocher',
        'Il propose de transmettre un message',
        'Il demande votre adresse',
        'Il vous donne un rendez-vous',
      ],
      answer: 1,
      explanation: 'La personne que vous demandez n’est pas là, on propose de noter un message.',
    },
    {
      prompt: 'Que dites-vous pour faire patienter votre interlocuteur ?',
      options: ['Hold on, please.', 'Wrong number.', 'Call back.', 'Goodbye.'],
      answer: 0,
      explanation: '« Hold on, please » = « Patientez, s’il vous plaît ».',
    },
    {
      prompt: 'Comment prononcez-vous « speaking » ?',
      options: [
        '« spi-kè-ne-guue »',
        '« SPÎ-king » (son nasal, sans g final)',
        '« spé-kingue »',
        '« spi-kin-gé »',
      ],
      answer: 1,
      explanation: 'Le « ng » est nasal et le « g » final ne s’entend pas.',
    },
  ],
};

export default lesson;
