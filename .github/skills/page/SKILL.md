---
name: page
description: Créer ou modifier un template (src/templates/) ou une page complète (src/pages/) à partir des composants du design system — ex. page d'accueil, tableau de bord, page de connexion, page tarifs, page profil, page de détail. À utiliser pour tout écran entier.
---
# Skill : templates et pages

- **Template** = la **structure** d'un type d'écran (zones, grille, colonnes), sans contenu réel. Ex. `page-standard` : header / contenu centré / footer.
- **Page** = un template **rempli avec du vrai contenu**. C'est ce qu'un utilisateur verrait.

## Procédure pour une page

1. **Choisir le template** dans `src/templates/`. Si aucun ne convient (ex. besoin d'une barre latérale), créer d'abord un nouveau template (voir plus bas).
2. **Lister les organismes, molécules et atomes nécessaires** en partant de [INVENTAIRE.md](../../../INVENTAIRE.md). Pour chaque bloc de la page, appliquer [DECISION.md](../../../DECISION.md) (réutiliser / variante / nouveau) et présenter ce plan. Pour chaque manque, appliquer le skill [compose](../compose/SKILL.md) ou [atom](../atom/SKILL.md) **avant** d'écrire la page. Une page ne définit pas de nouveau composant et n'invente aucune classe.
3. **Créer `src/pages/<nom>.html`** en copiant la structure de `src/pages/accueil.html` :
   - `<html lang="fr">`, `<title>Atelier — <Titre></title>` (le titre apparaît dans le catalogue) ;
   - les `<link>` CSS **dans l'ordre** : `tokens.css`, `base.css`, puis atomes, molécules, organismes, template — uniquement ceux utilisés (le lint signale un oubli) ;
   - le HTML des composants **identique** à leurs exemples (`<nom>.html`).
4. **Pas de `<style>` ni d'attribut `style=""`** dans une page. Si une mise en page manque, elle va dans le template.
5. **Contenu réaliste** en français : vrais titres, vrais libellés, états variés (un badge « En retard », un champ en erreur…).
6. **Accessibilité** : un seul `h1`, titres hiérarchisés, landmarks (`header`, `nav`, `main`, `footer`), liens et boutons explicites.
7. **Lancer `npm run check`**.
8. **Mémoire** : noter la page et les décisions dans [MEMORY.md](../../../MEMORY.md) (skill [memoire](../memoire/SKILL.md)).
9. Indiquer : « ouvrir le catalogue → section Pages ».

## Procédure pour un template

1. Créer `src/templates/<nom>/<nom>.css` et `<nom>.html`.
2. Le CSS ne gère que la **mise en page** : `grid-template-*`, largeur max (`--size-content-max`), marges (`--space-stack-*`, `--space-inset-*`). Les `@media` sont autorisés pour le responsive (valeurs en `px` permises uniquement dans la ligne `@media`).
3. Le HTML d'exemple montre les zones avec des contenus génériques (« Zone principale »).
