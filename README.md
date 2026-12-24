# CelestBIP Starter

> **L'humain d'abord. L'IA pour apprendre et créer.**
> Un générateur minimaliste : une page web et un guide PDF gratuit, en une commande.

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
![Python 3.9+](https://img.shields.io/badge/python-3.9%2B-blue.svg)
![Dépendances](https://img.shields.io/badge/d%C3%A9pendances-aucune%20obligatoire-brightgreen.svg)

## À quoi ça sert ?

Vous voulez présenter une idée ou un projet avec **une seule page propre** et **un PDF à offrir**, sans compte, sans hébergement payant, sans outil compliqué ? CelestBIP Starter génère les deux fichiers pour vous, sur votre ordinateur, en quelques secondes.

Le guide PDF inclus explique, en français simple, comment configurer un **assistant d'IA pédagogique** dans le service que vous utilisez déjà, comment vérifier ses réponses et comment protéger vos données.

## Démarrage rapide

```bash
git clone https://github.com/ceeentreprises-dev/CelesteBip-starter.git
cd CelesteBip-starter
python CELESTBIP_MASTER.py build      # crée le dossier dist/
python CELESTBIP_MASTER.py serve      # aperçu privé sur http://127.0.0.1:8787
```

| Commande | Effet |
|---|---|
| `build` | Génère `dist/` : `index.html`, `style.css`, `hero.svg`, le guide PDF, `robots.txt` |
| `test` | Lance 17 contrôles automatiques sur le résultat |
| `serve` | Aperçu local uniquement (127.0.0.1), jamais exposé sur Internet |
| `package` | Crée une archive ZIP de prévisualisation (après réussite des tests) |
| `status` | Affiche l'empreinte SHA-256 de chaque fichier généré |

Tests unitaires : `python -m unittest discover -s tests -v`

## Publier votre page (facultatif)

Le générateur fonctionne entièrement hors ligne : vous n'avez besoin d'aucun hébergement pour créer ou tester les fichiers. Si vous souhaitez rendre votre page publique, comparez d'abord les solutions statiques gratuites et les conditions de votre hébergeur actuel. Ne prenez une offre payante que si elle répond à un besoin réel (nom de domaine, espace, assistance ou messagerie).

- [Guide Céleste : préparer un lancement numérique](https://celeste-market-global.djppittet.chatgpt.site/journal/launch/).
- [Infomaniak — hébergement web](https://www.infomaniak.com/goto/fr/hosting.web?utm_term=6b28a709f3cd1) : option facultative à comparer, non nécessaire pour ce dépôt. **Lien affilié** : Céleste peut percevoir une commission sur un achat admissible. Le projet et sa licence MIT restent gratuits et inchangés.

## Ce qui est garanti

- **Aucun appel réseau.** Le script ne contacte aucun serveur.
- **Aucune collecte de données**, aucun cookie, aucune newsletter, aucun compte.
- **Aucun paiement** n'est affiché par défaut. Les coordonnées de soutien n'apparaissent que si un fichier local `support-approved.json` (jamais publié, voir `.gitignore`) contient trois validations explicites et un IBAN suisse à la somme de contrôle valide.
- **Page en `noindex`** : rien n'est indexé par les moteurs de recherche tant que vous ne l'avez pas décidé.
- **Aucune dépendance obligatoire.** Si `reportlab` est installé, le PDF est plus soigné ; sinon un PDF de secours est produit avec la bibliothèque standard Python.

## Ce que ce projet n'est pas

Pas une application, pas une « superintelligence », pas un service. C'est un outil simple et honnête, que vous pouvez lire en entier en dix minutes.

## Pour qui ?

- Les personnes qui découvrent l'IA et veulent un premier guide clair.
- Les indépendants et petits projets qui veulent une page de présentation sobre, sans dépenses.
- Les enseignants et formateurs qui cherchent un modèle de départ à adapter.

## Structure

```
CELESTBIP_MASTER.py      le générateur (un seul fichier)
tests/                   tests unitaires
docs/                    architecture et feuille de route
LICENSE                  MIT
```

## Autres projets du dépôt

- [**Carpe Rush**](carpe-rush/) : jeu d'arcade HTML5 pour mobile (carpe, or, bombes, combos, boutique, succès). Code sous licence MIT.

- [**DJ PP Mouth FX**](showcase/djpp-mouth-fx/README.md) : vitrine du studio audio privé et des packs de sons. Projet distinct, propriétaire ; aucun code ni son privé publié ici.\n\n## Contribuer

Les suggestions, corrections de texte et améliorations d'accessibilité sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md) et la [feuille de route](docs/ROADMAP.md).

## Soutenir le projet

Le projet est libre et gratuit, et le restera. Si vous le trouvez utile, un soutien volontaire via **GitHub Sponsors** est possible dès que le profil est validé par GitHub. Il n'y a aucun avantage privé, aucun rendement et aucune promesse de résultat. Les contributions servent au temps de travail, à la maintenance et aux améliorations de la feuille de route.

## Licence

[MIT](LICENSE) : vous pouvez utiliser, copier, modifier et redistribuer ce code, y compris commercialement, en conservant la mention de licence. Fourni « tel quel », sans garantie.
