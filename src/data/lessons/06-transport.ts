import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'transport',
  number: 6,
  title: 'Prendre le taxi, le bus et le métro',
  subtitleEn: 'Taking a taxi, the bus and the subway',
  level: 'intermediaire',
  theme: 'transport',
  minutes: 14,
  emoji: '🚌',
  summary:
    'Se déplacer en ville : héler un taxi, acheter un ticket, demander l’arrêt et comprendre les annonces.',
  objectives: [
    'Indiquer une destination au chauffeur de taxi.',
    'Demander le prix et le temps de trajet.',
    'Acheter un ticket et demander où descendre.',
    'Comprendre les mots « stop », « line », « transfer » et « fare ».',
  ],
  vocab: [
    { en: 'Taxi stand', fr: 'Station de taxis', aid: 'TAK-sî stènd' },
    { en: 'Fare', fr: 'Tarif (d’un trajet)', aid: 'fèr' },
    { en: 'Drop off', fr: 'Déposer (un passager)', aid: 'drope OF' },
    { en: 'Pick up', fr: 'Prendre (un passager)', aid: 'pik OP' },
    { en: 'Ticket', fr: 'Ticket / billet', aid: 'TI-kit' },
    { en: 'Subway', fr: 'Métro', aid: 'SAB-ouéï' },
    { en: 'Next stop', fr: 'Prochain arrêt', aid: 'nèkst stop' },
    { en: 'Round trip', fr: 'Aller-retour', aid: 'raOUND trip' },
  ],
  phrases: [
    {
      en: 'Could you take me to this address, please?',
      fr: 'Pouvez-vous m’emmener à cette adresse, s’il vous plaît ?',
    },
    { en: 'How long does it take?', fr: 'Combien de temps faut-il ?' },
    { en: 'Does this bus go downtown?', fr: 'Ce bus va-t-il au centre-ville ?' },
    { en: 'Which stop should I get off at?', fr: 'À quel arrêt dois-je descendre ?' },
  ],
  dialogue: {
    title: 'De l’aéroport à l’hôtel',
    lines: [
      { speaker: 'Driver', en: 'Where to?', fr: 'Où allez-vous ?' },
      {
        speaker: 'Awa',
        en: 'Could you take me to the Holiday Inn on Main Street, please?',
        fr: 'Pouvez-vous m’emmener au Holiday Inn, à Main Street, s’il vous plaît ?',
      },
      {
        speaker: 'Driver',
        en: 'Sure. Is that the one near the airport?',
        fr: 'Bien sûr. C’est celui près de l’aéroport ?',
      },
      {
        speaker: 'Awa',
        en: 'Yes, that’s right. How long does it take?',
        fr: 'Oui, c’est cela. Combien de temps faut-il ?',
      },
      {
        speaker: 'Driver',
        en: 'About twenty minutes, depending on traffic.',
        fr: 'Environ vingt minutes, selon la circulation.',
      },
      {
        speaker: 'Awa',
        en: 'Okay. How much is the fare to the hotel?',
        fr: 'D’accord. Quel est le tarif jusqu’à l’hôtel ?',
      },
      {
        speaker: 'Driver',
        en: 'It’s around thirty-five dollars.',
        fr: 'Environ trente-cinq dollars.',
      },
      {
        speaker: 'Awa',
        en: 'That’s fine. Please drop me off at the front door.',
        fr: 'Très bien. Déposez-moi à l’entrée, s’il vous plaît.',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « ou » de « downtown »',
      detail:
        'Le « ow » de « downtown » se prononce « aou », comme dans « house ». n’dites pas « o » ni « ou » simple.',
      examples: [
        { en: 'downtown', hint: 'DAON-taoun' },
        { en: 'round trip', hint: 'RAOUND trip' },
      ],
    },
    {
      title: 'Le « u » court de « bus » et « subway »',
      detail:
        'Le « u » de « bus » est court, entre « e » et « a ». Le « y » de « subway » se prononce « i ».',
      examples: [
        { en: 'bus', hint: '« basse »' },
        { en: 'subway', hint: 'SAB-ouéï' },
      ],
    },
    {
      title: 'Lier les mots',
      detail:
        'Les Américains enchaînent les mots : « take me » sonne comme « té-ki-mî » et « get off at » comme « guè-to-fat ».',
      examples: [
        { en: 'take me', hint: '« TÉÏ-ki-mî »' },
        { en: 'get off at', hint: '« guè-TO-fat »' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Vous montez dans un taxi. Que dites-vous ?',
      options: [
        'Could you take me to this address, please?',
        'Can I take a message?',
        'I’ll take two pounds.',
        'Keep the change.',
      ],
      answer: 0,
      explanation: 'On indique sa destination au chauffeur avec « take me to… ».',
    },
    {
      prompt: 'Que signifie « How long does it take? » ?',
      options: [
        'Combien ça coûte ?',
        'Combien de temps faut-il ?',
        'C’est à quelle distance ?',
        'C’est quel arrêt ?',
      ],
      answer: 1,
      explanation: '« How long » demande une durée ; « how much » demande un prix.',
    },
    {
      prompt: 'Dans le bus, que demandez-vous pour savoir où descendre ?',
      options: ['Which stop should I get off at?', 'Where to?', 'Cash or card?', 'Is it far?'],
      answer: 0,
      explanation: '« Get off » = descendre d’un bus ou d’un train.',
    },
    {
      prompt: 'Que veut dire « a round trip » ?',
      options: ['Un aller simple', 'Un aller-retour', 'Un abonnement', 'Un arrêt'],
      answer: 1,
      explanation: 'Un « round trip » est un aller-retour ; un « one-way » est un aller simple.',
    },
    {
      prompt: 'Comment se prononce « downtown » ?',
      options: ['« donne-taune »', '« DAON-taoun »', '« doune-toune »', '« do-ne-to-ne »'],
      answer: 1,
      explanation: '« ow » se prononce « aou », avec l’accent sur la première syllabe.',
    },
  ],
};

export default lesson;
