# Politique de sécurité

## Versions prises en charge

La dernière version publiée sur la branche `main` reçoit les correctifs de sécurité.

| Version | Prise en charge |
| ------- | --------------- |
| 1.x     | ✅              |

## Signaler une vulnérabilité

Merci de ne **pas** ouvrir de ticket public pour un problème de sécurité.

Signalez-le de façon privée via l’onglet **Security** du dépôt GitHub
(« Report a vulnerability ») :
<https://github.com/Dayent/training/security/advisories/new>

Si vous ne pouvez pas utiliser ce formulaire, contactez le mainteneur, **David Thiombiano**
([@Dayent](https://github.com/Dayent)), par message privé sur GitHub.

Merci d’inclure :

- une description du problème et de son impact ;
- les étapes pour le reproduire ou une preuve de concept ;
- la version ou le commit concerné ;
- toute correction suggérée, si vous en avez une.

## Ce que vous pouvez attendre

- Un accusé de réception sous 7 jours.
- Une évaluation de la gravité et un plan de correction.
- Un crédit dans le journal des modifications si vous le souhaitez, une fois le correctif publié.

## Surface de sécurité du projet

Speak American est une application 100 % côté client :

- aucun serveur, aucune base de données, aucun compte utilisateur ;
- aucune donnée personnelle n’est collectée ni transmise ;
- aucune clé, aucun secret et aucun fichier `.env` ne doit être commité ;
- le service worker met en cache les fichiers statiques de l’application.

Les risques les plus pertinents concernent donc les dépendances npm, le service worker et
d’éventuelles injections de code via le contenu. Les contributions qui ajoutent un script externe,
une requête réseau ou une dépendance doivent être justifiées dans la _pull request_.

## Dépendances

Les mises à jour de sécurité des dépendances sont suivies via GitHub (Dependabot et alertes de
sécurité). Vous pouvez lancer `npm audit` localement après `npm install`.
