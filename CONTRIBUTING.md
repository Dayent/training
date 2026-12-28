# Contribuer à Speak American

Merci de l’intérêt porté au projet ! Toute contribution est bienvenue : nouvelle leçon, expression
supplémentaire, correction linguistique, amélioration de l’accessibilité, correction de bug ou
documentation.

## Avant de commencer

- Ouvrez une _issue_ pour discuter d’une idée importante (nouvelle fonctionnalité, changement de
  contenu majeur) avant d’écrire beaucoup de code.
- Pour une petite correction (faute de frappe, traduction, aide de prononciation), une _pull
  request_ directe suffit.
- Respectez le [Code de conduite](CODE_OF_CONDUCT.md).

## Mettre en place le projet

```bash
git clone https://github.com/<votre-compte>/training.git
cd training
npm install
npm run dev
```

## Ajouter ou modifier du contenu pédagogique

Le contenu se trouve dans `src/data/lessons/`, un fichier par leçon.

1. Dupliquez un fichier existant et donnez-lui un `id` unique en anglais, en minuscules et sans
   espace (par exemple `restaurant`).
2. Remplissez les champs demandés par le type `Lesson` (`src/types.ts`) :
   - `objectives` : au moins 3 objectifs clairs ;
   - `vocab` : 8 mots ou plus, avec traduction française et aide de prononciation ;
   - `phrases` : 4 phrases utiles ou plus ;
   - `dialogue` : au moins 4 répliques avec traduction ;
   - `pronunciation` : au moins 2 points de prononciation américaine avec exemples ;
   - `quiz` : au moins 4 questions, avec une seule bonne réponse et une explication.
3. Ajoutez la leçon dans `LESSONS` (`src/data/lessons/index.ts`).
4. Pour l’aide de prononciation, écrivez les syllabes accentuées en majuscules
   (exemple : `e-POÏNT-meunt`) et gardez un style simple, compréhensible par un francophone.

Pour les aides de prononciation, quelques conventions :

- les syllabes fortes sont en MAJUSCULES ;
- les sons sont écrits comme un francophone les lit (« thènk », « haou », « OUÏK-ènd ») ;
- le « r » américain est signalé quand c’est utile.

## Modifier le code

- TypeScript strict : pas de `any` non justifié.
- La logique testable (quiz, progression, recherche, série de jours) reste dans `src/lib/`.
- Mobile d’abord : testez sur une largeur d’environ 360 px puis sur ordinateur.
- Utilisez les variables CSS existantes (`src/styles/base.css`) pour les couleurs et les espacements.
- Accessibilité : chaque bouton a un libellé clair, l’interface reste utilisable au clavier, les
  contrastes sont suffisants dans les deux thèmes.

## Vérifications avant d’ouvrir une pull request

```bash
npm run lint
npm test
npm run build
```

Les trois commandes doivent passer. Si vous modifiez le formatage, lancez aussi `npm run format`.

## Ajouter un test

Les tests sont dans les fichiers `*.test.ts` à côté du code testé, et dans
`src/data/content.test.ts` pour le contenu. Ajoutez un test pour toute nouvelle règle de logique
(par exemple un nouveau calcul de progression).

## Messages de commit

Utilisez des messages courts et clairs, de préférence en français et au format conventionnel :

```text
feat(contenu): ajoute la leçon sur la banque
fix(quiz): corrige le calcul du score quand une question est vide
docs: précise la procédure d’activation de GitHub Pages
```

## Ouvrir une pull request

- Décrivez ce que fait la pull request et pourquoi.
- Indiquez les vérifications effectuées (`lint`, `test`, `build`).
- Liez l’_issue_ concernée si elle existe.

Merci pour votre aide ! 🇧🇫
