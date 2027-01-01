# Onyx Rix : copie exacte du site en production

`site/` est la copie vérifiée du site publié, avec les corrections du 1er janvier 2027. Les deux films (62 Mo chacun) ne sont pas
dans le dépôt : le script de construction les reprend sur le site en ligne et contrôle leur empreinte SHA-256.

L'ancienne construction dépendait d'un fichier externe qui n'existe plus (erreur 404). Cette branche la remplace.
Retour arrière : promouvoir le déploiement Vercel `dpl_EfjFN9jJfvbugopmrnjsK4UfSVtw`.

`media/` contient deux visuels de publication convertis en JPEG, car TikTok refuse le PNG.
