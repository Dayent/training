import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'travail',
  number: 9,
  title: 'Se présenter au travail',
  subtitleEn: 'Introducing yourself at work',
  level: 'avance',
  theme: 'travail',
  minutes: 16,
  emoji: '💼',
  summary:
    'Faire bonne impression dans un nouvel emploi : présenter son rôle, son équipe et ses responsabilités.',
  objectives: [
    'Présenter son poste et son parcours en quelques phrases.',
    'Parler de son équipe et de ses tâches quotidiennes.',
    'Demander poliment une information à un collègue.',
    'Utiliser un registre professionnel mais naturel.',
  ],
  vocab: [
    { en: 'Team lead', fr: 'Chef d’équipe', aid: 'TÎM lîd' },
    { en: 'In charge of', fr: 'Responsable de', aid: 'in TCHARDJ ov' },
    { en: 'Colleague / Coworker', fr: 'Collègue', aid: 'KO-lîg / KO-ouor-keur' },
    { en: 'Schedule', fr: 'Emploi du temps', aid: 'SKÈ-djoul (à l’américaine)' },
    { en: 'Deadline', fr: 'Date limite', aid: 'DÈD-laïn' },
    { en: 'Report to', fr: 'Rendre compte à', aid: 'ri-PORT tou' },
    { en: 'Onboarding', fr: 'Intégration des nouveaux employés', aid: 'ON-bor-ding' },
    { en: 'Reach out', fr: 'Prendre contact', aid: 'rîtch AOUT' },
  ],
  phrases: [
    {
      en: 'I’m the new data analyst on the operations team.',
      fr: 'Je suis le nouveau data analyst de l’équipe opérations.',
    },
    {
      en: 'I’ll be working closely with your department.',
      fr: 'Je vais travailler en étroite collaboration avec votre service.',
    },
    {
      en: 'Feel free to reach out if you have any questions.',
      fr: 'N’hésitez pas à me contacter si vous avez des questions.',
    },
    {
      en: 'Could you show me how the system works?',
      fr: 'Pourriez-vous me montrer comment le système fonctionne ?',
    },
  ],
  dialogue: {
    title: 'Premier jour chez TechBridge',
    lines: [
      {
        speaker: 'Manager',
        en: 'Welcome aboard, Aicha! Tell us a little about yourself.',
        fr: 'Bienvenue, Aïcha ! Parlez-nous un peu de vous.',
      },
      {
        speaker: 'Aicha',
        en: 'Thank you. I’m a software engineer, and I’m joining the payments team.',
        fr: 'Merci. Je suis ingénieure logiciel et je rejoins l’équipe paiements.',
      },
      {
        speaker: 'Manager',
        en: 'Great. What will you be working on first?',
        fr: 'Très bien. Sur quoi allez-vous travailler d’abord ?',
      },
      {
        speaker: 'Aicha',
        en: 'I’ll be in charge of the mobile app update. The deadline is next Friday.',
        fr: 'Je serai responsable de la mise à jour de l’application mobile. La date limite est vendredi prochain.',
      },
      {
        speaker: 'Manager',
        en: 'Perfect. Who do you report to?',
        fr: 'Parfait. À qui rendez-vous compte ?',
      },
      {
        speaker: 'Aicha',
        en: 'I report to Sarah, the team lead. I’ll work closely with her and with the designers.',
        fr: 'Je rends compte à Sarah, la chef d’équipe. Je travaillerai étroitement avec elle et avec les designers.',
      },
      {
        speaker: 'Manager',
        en: 'Feel free to reach out if you need anything.',
        fr: 'N’hésitez pas à me contacter si vous avez besoin de quoi que ce soit.',
      },
      {
        speaker: 'Aicha',
        en: 'Thanks, I will. I’m excited to get started.',
        fr: 'Merci, je n’y manquerai pas. J’ai hâte de commencer.',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « ch » de « schedule »',
      detail:
        'Aux États-Unis, « schedule » se prononce « SKÈ-djoul » avec le son « sk ». En Grande-Bretagne, on dit « CHÈ-djoul ».',
      examples: [
        { en: 'schedule', hint: 'SKÈ-djoul' },
        { en: 'school', hint: '« skoul »' },
      ],
    },
    {
      title: 'Le « r » de « report » et « work »',
      detail:
        'Le « r » américain est rond et discret. Dans « work », le « or » se prononce comme un « e » nasalisé suivi d’un « r » : « ouork ».',
      examples: [
        { en: 'work', hint: '« ouork »' },
        { en: 'report', hint: 'ri-PORT' },
      ],
    },
    {
      title: 'L’accent de phrase',
      detail:
        'En anglais, on appuie sur les mots porteurs de sens (noms, verbes) et on avale les petits mots : « a little about yourself » sonne « e-li-tle-baout-yor-sèlf ».',
      examples: [
        { en: 'Tell us a little about yourself.', hint: 'accent sur TELL, LIT, SELF' },
        { en: 'I’m in charge of the team.', hint: 'accent sur CHARGE et TEAM' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Comment dit-on « Je suis responsable de l’équipe mobile » ?',
      options: [
        'I’m in charge of the mobile team.',
        'I’m in the mobile team charge.',
        'I report the mobile team.',
        'I reach out the mobile team.',
      ],
      answer: 0,
      explanation: '« In charge of » = responsable de.',
    },
    {
      prompt: 'Que signifie « I report to Sarah » ?',
      options: [
        'Je fais un rapport sur Sarah',
        'Je rends compte à Sarah',
        'Je remplace Sarah',
        'Je travaille pour le compte de Sarah uniquement le soir',
      ],
      answer: 1,
      explanation: '« Report to » = travailler sous la responsabilité de quelqu’un.',
    },
    {
      prompt: 'Comment invitez-vous poliment un collègue à vous contacter ?',
      options: [
        'Feel free to reach out.',
        'Call back wrong number.',
        'Keep the change.',
        'Hold on, please.',
      ],
      answer: 0,
      explanation: '« Feel free to reach out » = n’hésitez pas à me contacter.',
    },
    {
      prompt: 'Aux États-Unis, comment prononce-t-on « schedule » ?',
      options: ['« CHÈ-djoul »', '« SKÈ-djoul »', '« ské-du-lé »', '« sè-djoul »'],
      answer: 1,
      explanation: 'La prononciation américaine commence par le son « sk ».',
    },
    {
      prompt: 'Que veut dire « The deadline is next Friday » ?',
      options: [
        'La livraison est vendredi dernier',
        'La date limite est vendredi prochain',
        'La réunion est vendredi prochain',
        'Le rapport est envoyé vendredi',
      ],
      answer: 1,
      explanation: '« Deadline » = date limite.',
    },
  ],
};

export default lesson;
