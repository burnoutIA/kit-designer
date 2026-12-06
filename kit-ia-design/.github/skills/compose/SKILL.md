---
name: compose
description: Créer ou modifier une molécule (src/molecules/) ou un organisme (src/organisms/) en assemblant des composants existants — ex. champ de formulaire, barre de recherche, alerte, carte, en-tête, menu, modale, tableau, formulaire complet. À utiliser dès qu'un composant en contient d'autres.
---
# Skill : composer des molécules et des organismes

- **Molécule** = quelques atomes assemblés pour **une seule fonction** (champ + label + aide ; champ + bouton de recherche).
- **Organisme** = bloc d'interface **autonome et reconnaissable**, fait de molécules et d'atomes (carte projet, en-tête du site, formulaire de contact).

En cas d'hésitation : si le bloc a du sens seul sur une page, c'est un organisme.

## Procédure

1. **Décider** avec [DECISION.md](../../../DECISION.md) : le besoin est peut-être couvert par un composant de [INVENTAIRE.md](../../../INVENTAIRE.md) (réutiliser) ou par une variante d'un composant existant. Annoncer la décision. Si c'est bien un nouveau composant, lister les atomes et molécules qu'il va **réutiliser tels quels** (mêmes classes, même HTML).
2. **Identifier les manques** :
   - un atome manque → le créer d'abord avec le skill [atom](../atom/SKILL.md) ;
   - un token manque → skill [tokens](../tokens/SKILL.md).
3. **Créer le dossier** `src/molecules/<nom>/` ou `src/organisms/<nom>/` avec `<nom>.css` et `<nom>.html`.
4. **CSS = uniquement la disposition et ce qui est propre au composant** :
   - mise en page (`display: grid/flex`, `gap: var(--space-stack-*)` / `var(--space-inline-*)`), fond, bordure, padding du bloc ;
   - classes BEM : `.<nom>`, `.<nom>__element`, `.<nom>--variante` ;
   - **ne pas redéfinir le style des atomes**. Si un ajustement est nécessaire, le faire par le contexte (`.search-bar .input { flex: 1; }`) et seulement pour la disposition.
5. **En-tête du CSS** : niveau, rôle, et ligne `Compose : atoms/x + atoms/y + molecules/z`.
6. **HTML d'exemple** : `<!-- description: ... -->` mentionnant les composants utilisés, puis un ou plusieurs exemples réalistes (vrais textes en français, pas de « Lorem ipsum »).
7. **Accessibilité** : structure sémantique (`article`, `header`, `nav`, `form`, `role="search"`…), titres dans l'ordre, liaisons `for`/`id` et `aria-describedby`.
8. **Lancer `npm run check`**. Le lint refuse qu'un composant modifie les classes d'un autre : faire une variante dans le composant d'origine.
9. **Mémoire** : journal + décision dans [MEMORY.md](../../../MEMORY.md) (skill [memoire](../memoire/SKILL.md)).
10. **Résumer** : décision, fichiers créés, composants réutilisés, éventuels atomes/tokens ajoutés.

## Signaux d'alerte

- Le CSS du composant contient des couleurs de texte ou des tailles de police d'un atome → il redéfinit l'atome, à corriger.
- Le même bout de HTML apparaît dans deux organismes → c'est probablement une molécule à extraire.
