# Speak American 🇧🇫🇺🇸

**Apprenez l’anglais américain du quotidien, en français, même sans connexion Internet.**

[![CI](https://github.com/Dayent/training/actions/workflows/ci.yml/badge.svg)](https://github.com/Dayent/training/actions/workflows/ci.yml)
[![Déploiement GitHub Pages](https://github.com/Dayent/training/actions/workflows/deploy.yml/badge.svg)](https://github.com/Dayent/training/actions/workflows/deploy.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-e0a12e.svg)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-installable-1f8a63.svg)](https://dayent.github.io/training/)
[![React](https://img.shields.io/badge/React-19-1c2a6b.svg)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-1c2a6b.svg)](https://vite.dev)

**Démo en ligne :** <https://dayent.github.io/training/>

Speak American est une application web progressive (PWA) pensée pour les francophones, en
particulier au Burkina Faso et en Afrique de l’Ouest. L’interface est entièrement en français ; le
contenu pédagogique est en anglais américain avec des traductions françaises et des aides de
prononciation simples.

Pas de compte, pas de serveur, pas de publicité : la progression est stockée sur votre appareil et
l’application fonctionne hors ligne après le premier chargement.

## Aperçu

L’application s’ouvre sur un tableau de bord quotidien : en-tête « Bonjour » avec la date,
trois cartes de statistiques (série de jours, objectif du jour, leçons terminées), puis la carte
« Expression du jour » avec boutons « Écouter » et « Je l’ai révisée ». En dessous viennent
l’objectif du jour et la reprise du parcours.

Sur mobile, une barre supérieure affiche le logo et le bouton de thème, et la navigation se fait
par cinq onglets fixes en bas de l’écran : Aujourd’hui, Leçons, Expressions, Réviser, Progrès. Sur
ordinateur, ces mêmes onglets forment une barre latérale à gauche.

Les couleurs s’inspirent de l’Afrique de l’Ouest : indigo pour la structure, or pour les accents
et les boutons d’action, vert pour la progression. Une frise indigo-or-vert rappelle les tissus
kenté en haut des pages. Le thème clair (fond sable chaud) et le thème sombre (bleu nuit) sont
disponibles depuis un bouton unique.

## Captures d’écran

Captures prises sur l’application en ligne, en affichage mobile et sur ordinateur.

| Tableau de bord (mobile)                     | Leçons                                       | Leçon                                    |
| -------------------------------------------- | -------------------------------------------- | ---------------------------------------- |
| ![Tableau de bord](docs/capture-mobile.png)  | ![Liste des leçons](docs/capture-lecons.png) | ![Leçon](docs/capture-lecon.png)         |
| **Expressions**                              | **Cartes mémo**                              | **Quiz**                                 |
| ![Expressions](docs/capture-expressions.png) | ![Cartes mémo](docs/capture-cartes.png)      | ![Quiz](docs/capture-quiz.png)           |
| **Réviser**                                  | **Progrès**                                  | **Thème sombre**                         |
| ![Réviser](docs/capture-reviser.png)         | ![Progrès](docs/capture-progres.png)         | ![Thème sombre](docs/capture-sombre.png) |

![Tableau de bord sur ordinateur](docs/capture-desktop.png)

## Fonctionnalités

- **12 leçons complètes** réparties en trois niveaux : Débutant, Intermédiaire, Avancé.
- **144 expressions** (mots de vocabulaire et phrases utiles) avec traduction française et aide de
  prononciation écrite pour francophones.
- **Chaque leçon contient** : objectifs, vocabulaire, phrases utiles, dialogue court, points de
  prononciation américaine (th, r, h, voyelles, accents toniques) et un quiz de fin.
- **Section Expressions** : recherche instantanée en anglais ou en français (insensible aux accents)
  et filtres par thème, niveau et type.
- **Parcours quotidien** : expression du jour, objectif quotidien réglable, série de jours
  (streak) et progression par leçon.
- **Modes d’apprentissage** :
  - leçons avec écoute de chaque mot et de chaque phrase ;
  - cartes mémo (flashcards) à retourner, avec mélange ;
  - quiz à choix multiples, correction immédiate et explication, score sur 100 ;
  - révision des erreurs : les questions ratées reviennent dans un quiz dédié ;
  - écoute en anglais américain grâce à la synthèse vocale du navigateur.
- **Progression locale** : statistiques, activité des 14 derniers jours, taux de bonnes réponses,
  réinitialisation complète.
- **PWA installable** sur Android et iPhone, utilisable hors ligne.
- **Accessibilité** : contrastes, labels, navigation clavier, focus visible, respect de
  `prefers-reduced-motion`.

## Thèmes couverts

1. Salutations et présentations
2. Au marché et dans les boutiques
3. Au restaurant
4. Demander son chemin
5. Au téléphone
6. Transport
7. Santé
8. Conversations sociales
9. Se présenter au travail
10. Voyage et administration
11. Entretien d’embauche
12. Réunions et e-mails professionnels

## Installation locale

Prérequis : Node.js 20 ou plus récent et npm.

```bash
git clone https://github.com/Dayent/training.git
cd training
npm install
npm run dev
```

Ouvrez ensuite l’adresse affichée par Vite (en général <http://localhost:5173/training/>).

## Scripts

| Commande               | Rôle                                                          |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Serveur de développement avec rechargement à chaud            |
| `npm run build`        | Vérification TypeScript puis build de production dans `dist/` |
| `npm run preview`      | Sert le build de production localement                        |
| `npm run lint`         | Analyse ESLint (TypeScript, React, hooks)                     |
| `npm test`             | Tests unitaires Vitest                                        |
| `npm run test:watch`   | Tests en mode surveillance                                    |
| `npm run format`       | Formate le code avec Prettier                                 |
| `npm run format:check` | Vérifie le formatage sans modifier les fichiers               |
| `npm run icons`        | Régénère les icônes PWA dans `public/`                        |

## Structure du projet

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/       # Modèles de tickets (bug, nouvelle leçon)
│   ├── workflows/            # CI et déploiement GitHub Pages
│   └── pull_request_template.md
├── public/                   # Favicon et icônes PWA (générées par scripts/generate-icons.mjs)
├── scripts/
│   └── generate-icons.mjs    # Génère les PNG de l’application sans dépendance
├── src/
│   ├── components/           # Composants d’interface (Quiz, Flashcards, Nav, LessonPage…)
│   ├── data/
│   │   ├── lessons/          # Une leçon par fichier (contenu facile à étendre)
│   │   ├── expressions.ts    # Index plat des expressions pour la recherche
│   │   └── themes.ts         # Liste des thèmes
│   ├── lib/                  # Logique testable : quiz, progression, série, recherche, stockage, voix
│   ├── pages/                # Écrans principaux : Aujourd’hui, Leçons, Expressions, Réviser, Progrès
│   ├── App.tsx               # Navigation et état global
│   ├── styles/                 # Styles (variables CSS, mode sombre, mobile d’abord)
│   ├── main.tsx              # Point d’entrée et enregistrement du service worker
│   └── types.ts              # Types partagés
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

### Ajouter une leçon

Le contenu est séparé du code. Pour ajouter une leçon :

1. Copiez un fichier de `src/data/lessons/` et renommez-le (par exemple `13-mon-fichier.ts`).
2. Remplissez les champs : `id`, `number`, `title`, `subtitleEn`, `level`, `theme`, `minutes`,
   `emoji`, `summary`, `objectives`, `vocab`, `phrases`, `dialogue`, `pronunciation`, `quiz`.
3. Ajoutez la leçon dans la liste `LESSONS` de `src/data/lessons/index.ts` et, si besoin, le thème
   dans `src/data/themes.ts` et `ThemeId` dans `src/types.ts`.
4. Lancez `npm test` : les tests de contenu vérifient que chaque leçon est complète et que les
   réponses des quiz sont valides.

Les expressions de la section « Expressions » sont générées automatiquement à partir du vocabulaire
et des phrases de chaque leçon.

## Tests

Les tests unitaires couvrent :

- le score des quiz et le seuil de réussite (`src/lib/quiz.test.ts`) ;
- le calcul de progression et les statistiques (`src/lib/progress.test.ts`) ;
- la série de jours, y compris les changements de mois et d’année (`src/lib/streak.test.ts`) ;
- la recherche et les filtres d’expressions, insensibles aux accents (`src/lib/search.test.ts`) ;
- la voix anglaise choisie pour la synthèse vocale (`src/lib/speech.test.ts`) ;
- l’intégrité du contenu : 12 leçons, au moins 120 expressions, quiz valides
  (`src/data/content.test.ts`).

```bash
npm run lint
npm test
npm run build
```

## Déploiement

Le site est publié automatiquement sur GitHub Pages à chaque poussée sur `main` par le workflow
`.github/workflows/deploy.yml` (build avec Vite, puis publication de `dist/`). Le chemin de base
de Vite est `/training/` pour fonctionner à l’adresse <https://dayent.github.io/training/>.

## Contribuer

Les contributions sont bienvenues : nouvelles leçons, corrections de traductions, améliorations de
l’interface, accessibilité, tests. Lisez [CONTRIBUTING.md](CONTRIBUTING.md) et respectez le
[Code de conduite](CODE_OF_CONDUCT.md).

Idées simples pour commencer :

- ajouter une expression ou corriger une aide de prononciation ;
- proposer une nouvelle leçon (utilisez le modèle de ticket « Nouvelle leçon ») ;
- signaler un bug ou une faute de français avec le modèle de ticket prévu.

## Feuille de route

- [ ] Mode défi chronométré et quiz mixtes sur plusieurs leçons.
- [ ] Dialogue audio avec deux voix (si le navigateur le permet).
- [ ] Objectif quotidien réglable depuis l’interface.
- [ ] Export et import de la progression (fichier local).
- [ ] Nouvelles leçons : banque, urgence, location de logement, études.
- [ ] Traductions de l’interface pour d’autres locuteurs (anglais, mooré, dioula).

## Vie privée

Aucune donnée n’est envoyée à un serveur. La progression et le thème sont enregistrés dans le
`localStorage` du navigateur. La prononciation utilise la synthèse vocale intégrée au navigateur ;
si elle est indisponible, les boutons d’écoute sont désactivés et le reste de l’application
fonctionne normalement.

## Crédits

- Auteur et mainteneur : **David Thiombiano** ([@Dayent](https://github.com/Dayent)), Burkina Faso.
- Construit avec [React](https://react.dev), [Vite](https://vite.dev),
  [vite-plugin-pwa](https://vite-pwa-org.netlify.app/), [Vitest](https://vitest.dev),
  [ESLint](https://eslint.org) et [Prettier](https://prettier.io).
- Le [Contributor Covenant](https://www.contributor-covenant.org/) sert de base au code de conduite.

## Licence

[MIT](LICENSE) © 2026 David Thiombiano.
