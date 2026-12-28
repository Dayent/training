import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'entretien',
  number: 11,
  title: 'Réussir un entretien d’embauche',
  subtitleEn: 'Acing a job interview',
  level: 'avance',
  theme: 'entretien',
  minutes: 18,
  emoji: '🤝',
  summary:
    'Parler de ses forces, raconter une expérience avec la méthode STAR et poser des questions qui font la différence.',
  objectives: [
    'Se présenter en une minute (« Tell me about yourself »).',
    'Parler de ses points forts avec un exemple concret.',
    'Répondre à une question difficile sur un échec.',
    'Poser des questions pertinentes au recruteur.',
  ],
  vocab: [
    { en: 'Strengths', fr: 'Points forts', aid: 'STRÈNGKS' },
    { en: 'Weakness', fr: 'Point faible', aid: 'OUÏK-ness' },
    { en: 'Work experience', fr: 'Expérience professionnelle', aid: 'ouork iks-PÎ-ri-ence' },
    { en: 'Responsible for', fr: 'Chargé de', aid: 'ri-SPON-si-beul for' },
    { en: 'Teamwork', fr: 'Travail d’équipe', aid: 'TÎM-ouork' },
    { en: 'Challenge', fr: 'Défi / difficulté', aid: 'TCHA-lindj' },
    { en: 'Growth', fr: 'Progression / développement', aid: 'grousse (th sonore)' },
    { en: 'Follow up', fr: 'Assurer un suivi', aid: 'FO-lo AOP' },
  ],
  phrases: [
    {
      en: 'I’m a results-driven project manager with five years of experience.',
      fr: 'Je suis une cheffe de projet orientée résultats avec cinq ans d’expérience.',
    },
    {
      en: 'In my last role, I was responsible for training new staff.',
      fr: 'Dans mon dernier poste, j’étais chargé de former le nouveau personnel.',
    },
    {
      en: 'I’m looking for a role where I can grow and contribute.',
      fr: 'Je cherche un poste où je peux progresser et contribuer.',
    },
    { en: 'Do you have any questions for us?', fr: 'Avez-vous des questions à nous poser ?' },
  ],
  dialogue: {
    title: 'Entretien pour un poste de chef de projet',
    lines: [
      {
        speaker: 'Recruiter',
        en: 'Thank you for coming. Tell me a little about yourself.',
        fr: 'Merci d’être venu. Parlez-moi un peu de vous.',
      },
      {
        speaker: 'Nadia',
        en: 'I’m a project manager with five years of experience in logistics. I’m responsible for planning deliveries and coordinating teams.',
        fr: 'Je suis cheffe de projet avec cinq ans d’expérience en logistique. Je m’occupe de planifier les livraisons et de coordonner les équipes.',
      },
      {
        speaker: 'Recruiter',
        en: 'What is your biggest strength?',
        fr: 'Quel est votre plus grand point fort ?',
      },
      {
        speaker: 'Nadia',
        en: 'Teamwork. In my last job, I led a team of eight people and we cut delivery delays by twenty percent.',
        fr: 'Le travail d’équipe. Dans mon dernier poste, j’ai dirigé une équipe de huit personnes et nous avons réduit les retards de livraison de vingt pour cent.',
      },
      {
        speaker: 'Recruiter',
        en: 'And what is a challenge you faced?',
        fr: 'Et quelle difficulté avez-vous rencontrée ?',
      },
      {
        speaker: 'Nadia',
        en: 'A supplier canceled a delivery at the last minute. I called three other suppliers and we met the deadline.',
        fr: 'Un fournisseur a annulé une livraison à la dernière minute. J’ai appelé trois autres fournisseurs et nous avons respecté la date limite.',
      },
      {
        speaker: 'Recruiter',
        en: 'Great answer. Do you have any questions for us?',
        fr: 'Excellente réponse. Avez-vous des questions à nous poser ?',
      },
      {
        speaker: 'Nadia',
        en: 'Yes. What does success look like in this role after six months?',
        fr: 'Oui. À quoi ressemble la réussite dans ce poste après six mois ?',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « th » sonore de « strengths »',
      detail:
        'Dans « strengths », la langue touche les dents pour le « th », puis enchaîne sur « ngks ». Entraînez-vous lentement.',
      examples: [
        { en: 'strengths', hint: '« strèngk-ths »' },
        { en: 'growth', hint: '« grou-th » (th sonore)' },
      ],
    },
    {
      title: 'Le « ou » de « growth »',
      detail: 'Le « ow » de « growth » se prononce « gou », un son long, puis le « th » sonore.',
      examples: [
        { en: 'growth', hint: '« grousse » avec th sonore' },
        { en: 'role', hint: '« rol »' },
      ],
    },
    {
      title: 'Le rythme des mots longs',
      detail:
        'Dans « responsible », l’accent tombe sur « SPON ». Les syllabes faibles sont avalées : « ri-SPON-si-beul ».',
      examples: [
        { en: 'responsible', hint: 'ri-SPON-si-beul' },
        { en: 'experience', hint: 'iks-PÎ-ri-ence' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Le recruteur dit « Tell me about yourself ». Que faites-vous ?',
      options: [
        'Vous racontez votre vie depuis l’enfance',
        'Vous présentez votre parcours et votre poste en une minute',
        'Vous demandez un café',
        'Vous parlez du temps',
      ],
      answer: 1,
      explanation:
        'La réponse idéale est courte : expérience, compétences, objectif professionnel.',
    },
    {
      prompt: 'Comment dit-on « J’étais chargé de former le nouveau personnel » ?',
      options: [
        'I was responsible for training new staff.',
        'I was responsible to train new staff.',
        'I was in charge to train new staff.',
        'I was responsible of train new staff.',
      ],
      answer: 0,
      explanation: 'La forme correcte est « responsible for + verbe en -ing ».',
    },
    {
      prompt: 'Dans le dialogue, que veut dire « we cut delivery delays by twenty percent » ?',
      options: [
        'Nous avons augmenté les retards de 20 %',
        'Nous avons réduit les retards de 20 %',
        'Nous avons supprimé toutes les livraisons',
        'Nous avons livré 20 colis',
      ],
      answer: 1,
      explanation: '« Cut … by twenty percent » = réduire de vingt pour cent.',
    },
    {
      prompt: 'Quelle question poser au recruteur en fin d’entretien ?',
      options: [
        'What does success look like in this role after six months?',
        'How much is it?',
        'Cash or card?',
        'Can I take a message?',
      ],
      answer: 0,
      explanation: 'Poser une question sur le poste montre votre intérêt.',
    },
    {
      prompt: 'Comment prononce-t-on « growth » ?',
      options: [
        '« gro-ou-te »',
        '« grousse » avec un « th » sonore',
        '« grôth » avec un « t » fort',
        '« grô-ou »',
      ],
      answer: 1,
      explanation: 'Le « ow » donne « ou » long, suivi du « th » sonore.',
    },
  ],
};

export default lesson;
