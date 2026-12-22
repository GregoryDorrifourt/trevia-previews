# Prévisualisations clients Trevia Lab

Chaque prévisualisation dispose de son propre dossier à la racine du dépôt. Le nom du dossier est l’identifiant opaque utilisé dans son URL. Conserver cet identifiant lors d’une mise à jour permet de garder le lien déjà transmis au client.

## Ajouter une prévisualisation

1. Générer un identifiant unique avec `openssl rand -hex 16`.
2. Créer le dossier correspondant et y placer l’export dans `index.html`. Placer les ressources complémentaires dans le même dossier et utiliser des chemins relatifs.
3. Si la prévisualisation contient des éléments confidentiels, utiliser un export protégé ou un contrôle d’accès validé avant publication. Le nom du dossier seul ne contrôle pas l’accès.
4. Après publication, ouvrir le lien direct et vérifier le rendu, le chargement des ressources et, le cas échéant, la protection de l’aperçu.
