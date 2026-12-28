# Journal des modifications

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et respecte le
[versionnage sémantique](https://semver.org/lang/fr/).

## [1.0.0] — 2026-12-28

Première version publique de Speak American.

### Ajouté

- **Application PWA** React + Vite + TypeScript, installable et utilisable hors ligne, sans compte
  ni serveur.
- **12 leçons complètes** en trois niveaux (Débutant, Intermédiaire, Avancé), couvrant douze
  thèmes de la vie quotidienne.
- **144 expressions** avec traduction française et aide de prononciation pour francophones.
- **Mode d’apprentissage** : cours, cartes mémo à retourner, quiz à choix multiples avec
  correction immédiate et explication, révision des erreurs.
- **Écoute** de chaque mot, phrase et réplique de dialogue avec la synthèse vocale du navigateur
  (voix `en-US` privilégiée, repli propre si indisponible).
- **Parcours quotidien** : expression du jour, objectif quotidien, série de jours (streak),
  progression par leçon et par niveau.
- **Statistiques locales** : taux de bonnes réponses, activité des 14 derniers jours, liste des
  erreurs, réinitialisation.
- **Design** : interface en français, mobile d’abord, navigation par onglets en bas sur mobile et
  barre latérale sur ordinateur, thèmes clair et sombre, couleurs indigo, or et vert.
- **Tests unitaires** Vitest sur les quiz, la progression, la série de jours, la recherche et
  l’intégrité du contenu (43 tests).
- **Dépôt open source** : licence MIT, README, guide de contribution, code de conduite, politique
  de sécurité, modèles de tickets et de pull request, CI GitHub Actions et déploiement GitHub
  Pages.
- **Icônes PWA** générées par un script sans dépendance (`scripts/generate-icons.mjs`).

[1.0.0]: https://github.com/Dayent/training/releases/tag/v1.0.0
