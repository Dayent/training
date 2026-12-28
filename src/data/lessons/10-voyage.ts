import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'voyage',
  number: 10,
  title: 'Voyager et passer l’administration',
  subtitleEn: 'Travel and paperwork',
  level: 'avance',
  theme: 'voyage',
  minutes: 18,
  emoji: '✈️',
  summary:
    'Aéroport, douane, visa et papiers : les phrases clés pour voyager sereinement et répondre aux questions officielles.',
  objectives: [
    'Répondre aux questions d’un agent d’immigration.',
    'Comprendre un formulaire et demander de l’aide.',
    'Expliquer le motif de son voyage et sa durée.',
    'Gérer un bagage perdu ou un vol retardé.',
  ],
  vocab: [
    { en: 'Passport', fr: 'Passeport', aid: 'PASS-port' },
    { en: 'Boarding pass', fr: 'Carte d’embarquement', aid: 'BOR-ding pass' },
    { en: 'Luggage / Baggage', fr: 'Bagages', aid: 'LEU-guidj / BA-guidj' },
    { en: 'Delay', fr: 'Retard', aid: 'di-LÉÏ' },
    { en: 'Customs', fr: 'Douane', aid: 'KEUS-teumz' },
    { en: 'Purpose of your visit', fr: 'Motif de votre visite', aid: 'PEUR-peuss ov yor VI-zit' },
    { en: 'Proof', fr: 'Justificatif / preuve', aid: 'prouf' },
    { en: 'Renew', fr: 'Renouveler', aid: 'ri-NYOU' },
  ],
  phrases: [
    {
      en: 'I’m here for a business conference.',
      fr: 'Je suis ici pour une conférence professionnelle.',
    },
    { en: 'I’m staying for two weeks.', fr: 'Je reste deux semaines.' },
    { en: 'Here is my invitation letter.', fr: 'Voici ma lettre d’invitation.' },
    {
      en: 'My flight was delayed and my luggage is missing.',
      fr: 'Mon vol a été retardé et mes bagages sont perdus.',
    },
  ],
  dialogue: {
    title: 'Au contrôle des passeports',
    lines: [
      {
        speaker: 'Officer',
        en: 'Good evening. Passport and boarding pass, please.',
        fr: 'Bonsoir. Passeport et carte d’embarquement, s’il vous plaît.',
      },
      { speaker: 'Rasmané', en: 'Here you go, officer.', fr: 'Voici, monsieur l’agent.' },
      {
        speaker: 'Officer',
        en: 'What is the purpose of your visit?',
        fr: 'Quel est le motif de votre visite ?',
      },
      {
        speaker: 'Rasmané',
        en: 'I’m here to attend a training program at Howard University.',
        fr: 'Je suis ici pour suivre une formation à l’université Howard.',
      },
      {
        speaker: 'Officer',
        en: 'How long will you be staying?',
        fr: 'Combien de temps restez-vous ?',
      },
      {
        speaker: 'Rasmané',
        en: 'Two weeks. I have my invitation letter and my return ticket.',
        fr: 'Deux semaines. J’ai ma lettre d’invitation et mon billet de retour.',
      },
      {
        speaker: 'Officer',
        en: 'Do you have an address in the United States?',
        fr: 'Avez-vous une adresse aux États-Unis ?',
      },
      {
        speaker: 'Rasmané',
        en: 'Yes, I’ll be staying at the Capitol Hotel in Washington, D.C.',
        fr: 'Oui, je logerai au Capitol Hotel à Washington, D.C.',
      },
      {
        speaker: 'Officer',
        en: 'Alright. Welcome to the United States.',
        fr: 'Très bien. Bienvenue aux États-Unis.',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « o » de « passport »',
      detail:
        'Dans « pass » et « passport », le « a » se prononce comme un « a » de « passe ». Ne dites pas « pesse-port ».',
      examples: [
        { en: 'passport', hint: 'PASS-port' },
        { en: 'baggage', hint: 'BA-guidj' },
      ],
    },
    {
      title: 'Le « s » sonore',
      detail:
        'Un seul « s » entre deux voyelles se prononce comme un « z » : « purpose » se dit « PEUR-peuss » avec un « s » final soufflé.',
      examples: [
        { en: 'business', hint: 'BIZ-ness' },
        { en: 'visit', hint: 'VI-zit' },
      ],
    },
    {
      title: 'Le « dg » de « luggage »',
      detail:
        'Les lettres « g » et « e » finales donnent le son « dj » : « baggage » se prononce « BA-guidj ».',
      examples: [
        { en: 'luggage', hint: 'LEU-guidj' },
        { en: 'boarding', hint: 'BOR-ding' },
      ],
    },
  ],
  quiz: [
    {
      prompt:
        'Un agent vous demande « What is the purpose of your visit? ». Que répond-il attend ?',
      options: [
        'Votre adresse',
        'Le motif de votre voyage',
        'Votre numéro de téléphone',
        'Le nom de votre hôtel',
      ],
      answer: 1,
      explanation: '« Purpose » = but, motif.',
    },
    {
      prompt: 'Comment dit-on « Je reste deux semaines » ?',
      options: [
        'I’m staying for two weeks.',
        'I stay two week ago.',
        'I’m going for two weeks before.',
        'I have two weeks staying.',
      ],
      answer: 0,
      explanation: '« I’m staying for + durée » exprime la durée du séjour.',
    },
    {
      prompt: 'Que signifie « My flight was delayed » ?',
      options: [
        'Mon vol a été annulé',
        'Mon vol a été retardé',
        'Mon vol est complet',
        'Mon vol est arrivé',
      ],
      answer: 1,
      explanation: '« Delayed » = retardé.',
    },
    {
      prompt: 'À l’aéroport, que montrez-vous à l’embarquement ?',
      options: ['Une facture', 'Un boarding pass', 'Un reçu de douane', 'Une ordonnance'],
      answer: 1,
      explanation: 'Le « boarding pass » est la carte d’embarquement.',
    },
    {
      prompt: 'Comment se prononce « baggage » ?',
      options: ['« ba-gad-gé »', '« BA-guidj »', '« ba-gue-ji »', '« bagage »'],
      answer: 1,
      explanation: 'Le « g » et le « e » forment le son « dj ».',
    },
  ],
};

export default lesson;
