---
applyTo: "src/**"
description: Conventions des composants et des pages du design system
---
# Composants et pages (`src/`)

- **Niveaux** : atoms → molecules → organisms → templates → pages. Un niveau n'utilise que les niveaux inférieurs (l'atome `icon` peut être utilisé partout).
- **Un composant = un dossier** `src/<niveau>/<nom>/` avec :
  - `<nom>.css` : commentaire d'en-tête (niveau, rôle, variantes, ce qu'il compose) ;
  - `<nom>.html` : exemples, commençant par `<!-- description: … -->` (affichée dans le catalogue et l'inventaire).
- **Exemples de templates** : contenu de remplissage neutre (« Titre de la page », « Zone de contenu »), jamais le contenu d'une vraie page, sinon l'aperçu se confond avec elle. Si une page réelle l'utilise, l'indiquer dans la description : `En action : … (chemin/index.html)` (le catalogue en fait un lien).
- **Classes** : `.bloc`, `.bloc__partie`, `.bloc--variante`. Dossiers et fichiers en minuscules avec tirets.
- **Pages** (`src/pages/*.html`) : `tokens.css`, `base.css`, puis le CSS de chaque composant utilisé (le lint vérifie). Pas de `<style>` ni de `style=""`.
- **Responsive** : `@media` dans le CSS du composant ou du template concerné ; c'est le seul endroit où un `px` est permis.
- **Icônes** : copier la ligne de l'icône depuis `src/atoms/icon/icon.html`.
