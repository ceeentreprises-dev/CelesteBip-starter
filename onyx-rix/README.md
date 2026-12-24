# Onyx Rix

Le chat qui toque à ton écran. Rappels, réveil, météo, budget, crypto, télé : un compagnon animé, gratuit, sans compte,
sans serveur et sans publicité.

- `site/` : le site et l'application, prêts à être servis tels quels (aucune dépendance).
- `site/app/` : l'application. `onyx.js` anime un dessin peint (WebGL), `parse.js` comprend les phrases en quatre
  langues, `flake.js` gère le flocon (clé ECDSA locale), `sound.js` fabrique tous les sons.
- `tools/build-site.mjs` : fabrique les pages en français, anglais, allemand et italien.
- `tests/` : `npm test`.

```bash
npm test                          # compréhension des phrases, calendrier, textes
node tools/build-site.mjs         # pages du site
python3 -m http.server -d site    # essai local, puis http://localhost:8000
```

Tout est enregistré sur l'appareil de la personne. Seuls la météo (Open-Meteo), les cryptos (CoinGecko) et les devises
(Frankfurter) sont demandés sur internet, sans identifiant.

Code sous licence MIT. Personnages, dessins, sons et film : tous droits réservés, voir `LICENSE`.
