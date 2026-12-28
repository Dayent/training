import type { Lesson } from '../../types';

const lesson: Lesson = {
  id: 'pro',
  number: 12,
  title: 'Réunions et e-mails professionnels',
  subtitleEn: 'Meetings and professional emails',
  level: 'avance',
  theme: 'pro',
  minutes: 18,
  emoji: '📧',
  summary:
    'Animer ou suivre une réunion et écrire des e-mails clairs, polis et efficaces en anglais américain.',
  objectives: [
    'Ouvrir, animer et clôturer une réunion.',
    'Donner son avis et exprimer un désaccord avec tact.',
    'Écrire un e-mail professionnel structuré.',
    'Utiliser les formules de politesse courantes aux États-Unis.',
  ],
  vocab: [
    { en: 'Agenda', fr: 'Ordre du jour', aid: 'e-DJÈN-de' },
    { en: 'Follow-up', fr: 'Suivi', aid: 'FO-lo AOP' },
    { en: 'Action item', fr: 'Tâche à faire', aid: 'AK-cheun AÏ-teum' },
    {
      en: 'On the same page',
      fr: 'D’accord / sur la même longueur d’onde',
      aid: 'on ze SÉÏM péïdj',
    },
    { en: 'Attached', fr: 'En pièce jointe', aid: 'e-TATCHT' },
    { en: 'Looking forward to', fr: 'Dans l’attente de', aid: 'LOU-king FOR-ouord tou' },
    { en: 'Circle back', fr: 'Revenir sur le sujet', aid: 'SEUR-keul bak' },
    { en: 'Best regards', fr: 'Cordialement', aid: 'bèst ri-GARDZ' },
  ],
  phrases: [
    { en: 'Thanks for joining. Let’s get started.', fr: 'Merci d’être là. Commençons.' },
    {
      en: 'I see your point, but I have a different view.',
      fr: 'Je comprends votre point de vue, mais j’ai un avis différent.',
    },
    {
      en: 'Please find the report attached to this email.',
      fr: 'Veuillez trouver le rapport en pièce jointe.',
    },
    {
      en: 'Could you send me the details by end of day?',
      fr: 'Pourriez-vous m’envoyer les détails avant la fin de la journée ?',
    },
  ],
  dialogue: {
    title: 'Réunion de suivi de projet',
    lines: [
      {
        speaker: 'Sarah',
        en: 'Thanks for joining, everyone. Let’s get started.',
        fr: 'Merci à tous d’être là. Commençons.',
      },
      {
        speaker: 'Sarah',
        en: 'First item on the agenda: the launch date.',
        fr: 'Premier point à l’ordre du jour : la date de lancement.',
      },
      {
        speaker: 'David',
        en: 'I think we should move the launch to June 15.',
        fr: 'Je pense que nous devrions reporter le lancement au 15 juin.',
      },
      {
        speaker: 'Sarah',
        en: 'I see your point, but the client expects it in May. Are we on the same page?',
        fr: 'Je comprends, mais le client l’attend en mai. Sommes-nous d’accord ?',
      },
      {
        speaker: 'David',
        en: 'Yes. Then let’s keep May 30 and add more resources.',
        fr: 'Oui. Alors gardons le 30 mai et ajoutons des ressources.',
      },
      {
        speaker: 'Sarah',
        en: 'Great. David, I’m sending you an action item: confirm the budget by Friday.',
        fr: 'Parfait. David, je vous assigne une tâche : confirmer le budget avant vendredi.',
      },
      {
        speaker: 'David',
        en: 'Got it. I’ll follow up by email today.',
        fr: 'Compris. Je fais un suivi par e-mail aujourd’hui.',
      },
      {
        speaker: 'Sarah',
        en: 'Perfect. Thanks, everyone. Let’s circle back next Monday.',
        fr: 'Parfait. Merci à tous. Reparlons-en lundi prochain.',
      },
    ],
  },
  pronunciation: [
    {
      title: 'Le « j » de « agenda »',
      detail:
        '« Agenda » commence par un son « e » puis « DJÈN » : « e-DJÈN-de ». Le « a » initial ne se dit pas « a ».',
      examples: [
        { en: 'agenda', hint: 'e-DJÈN-de' },
        { en: 'attached', hint: 'e-TATCHT' },
      ],
    },
    {
      title: 'Le « -ed » du passé',
      detail:
        'Le « -ed » final se prononce « t » après un son sourd, « d » après un son sonore, et « id » après « t » ou « d ».',
      examples: [
        { en: 'attached', hint: 'e-TATCHT (son « t »)' },
        { en: 'started', hint: 'STAR-tid' },
      ],
    },
    {
      title: 'L’accent sur les verbes à particule',
      detail:
        'Dans « follow up » et « circle back », l’accent porte sur la particule : « fo-lo AOP », « seur-keul BAK ».',
      examples: [
        { en: 'follow up', hint: 'FO-lo AOP' },
        { en: 'circle back', hint: 'SEUR-keul BAK' },
      ],
    },
  ],
  quiz: [
    {
      prompt: 'Que signifie « Let’s get started » en début de réunion ?',
      options: ['Commençons', 'Asseyons-nous', 'Terminons', 'Revenons-en au sujet'],
      answer: 0,
      explanation: 'C’est la formule courante pour ouvrir une réunion.',
    },
    {
      prompt: 'Comment exprimez-vous poliment un désaccord ?',
      options: [
        'You are wrong.',
        'I see your point, but I have a different view.',
        'No, impossible.',
        'I don’t care.',
      ],
      answer: 1,
      explanation: 'On reconnaît d’abord l’avis de l’autre avant de donner le sien.',
    },
    {
      prompt: 'Dans un e-mail, que signifie « Please find the report attached » ?',
      options: [
        'Veuillez trouver le rapport en pièce jointe',
        'Veuillez signer le rapport',
        'Veuillez supprimer le rapport',
        'Veuillez imprimer le rapport',
      ],
      answer: 0,
      explanation: '« Attached » = en pièce jointe.',
    },
    {
      prompt: 'Que veut dire « We are on the same page » ?',
      options: [
        'Nous sommes sur la même page du document',
        'Nous sommes d’accord',
        'Nous écrivons un livre',
        'Nous avons fini',
      ],
      answer: 1,
      explanation: 'L’expression signifie que tout le monde partage le même point de vue.',
    },
    {
      prompt: 'Comment prononce-t-on « agenda » aux États-Unis ?',
      options: ['« a-gué-ne-da »', '« e-DJÈN-de »', '« a-djén-da »', '« e-guène-de »'],
      answer: 1,
      explanation: 'Le « g » devant « e » donne le son « dj ».',
    },
  ],
};

export default lesson;
