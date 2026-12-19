# Prévisualisations Trevia Lab

## Publication et confidentialité

- Les pages déployées se trouvent dans `public/<identifiant de 32 caractères hexadécimaux>/index.html`. Docker copie uniquement `public/`. Les anciens répertoires à la racine ne sont pas servis.
- Pour une mise à jour, conserver le lien client et le mot de passe. Pour une création, générer l’identifiant avec `openssl rand -hex 16`. Vérifier l’entrée du dashboard local dans la rubrique Prévisualisations.
- Conserver le format protégé Trevia, le chiffrement authentifié et l’iframe isolée. Ne jamais versionner les mots de passe, les fichiers clients en clair ou les clés. Travailler en mémoire ou dans un répertoire temporaire privé.
- Le push sur master déclenche le déploiement. Limiter le commit aux fichiers de la tâche. Vérifier le lien HTTPS après publication et distinguer les tests locaux du contrôle en ligne.

## Charte graphique

- Prendre le BAT client de référence et les ressources de `design/`. Logo officiel sur fond #111827, titres Geist, texte Inter, accent #6d5ef5, actions #5646d6, fond clair #f5f4ff. La scène 3D reste sombre pour la lisibilité du verre.
- Utiliser `design/trevia.css` pour la page d’accès et la visionneuse. Conserver les marqueurs `<!--trevia-style-->` dans l’en-tête du HTML déchiffré et `<!--trevia-logo-->` dans son header. Utiliser .viewer, .info, .stage, footer et nav. Garder les mentions propres au client dans la partie chiffrée.
- Après modification de la charte, exécuter `node design/brand.mjs public/*/index.html` depuis la racine. Le script intègre CSS, logo et polices aux exports autonomes existants. Pour une nouvelle page, partir du même gabarit de déverrouillage et vérifier les marqueurs avant chiffrement.

## Géométrie et lumière

- Travailler en millimètres. Lire les cotes, les axes et les surfaces du STL avant de placer le verre, la gravure et les sources lumineuses. Distinguer le matériau du socle, le diffuseur et la plaque décorative.
- DEV40 uniquement — le diffuseur de 80,5 × 25,5 × 0,6 mm occupe 12 triangles entre Z 16 et 16,6 mm du STL. Le verre de 80 × 80 × 25 mm repose à 16,6 mm, son centre est à 56,6 mm. La plaque cuivre A. L. reste à gauche en vue de face.
- Rendre émissif le diffuseur réel. Le bouton doit couper et rétablir simultanément son émission et la diffusion simulée sur le verre. Ne pas ajouter de plan lumineux vertical dans le bloc.
- DEV40 — conserver le SVG du BAT V1, son échelle et ses évidements. Extrusion totale de 1 mm centrée sur la profondeur du verre, de −0,5 à +0,5 mm. Vérifier notamment les deux formules et les pointillés. Pour les autres projets, vérifier leurs propres spécifications.

## Contrôles

- Tester le déverrouillage des pages modifiées, la présence du logo et des polices, les dimensions et le nombre de triangles des pièces isolées.
- Contrôler dans un navigateur sur écran large et mobile la vue de face, de trois quarts et de profil, la rotation, le zoom, les états allumé et éteint. Signaler les contrôles impossibles. Un test de géométrie seul ne valide pas le rendu WebGL.
