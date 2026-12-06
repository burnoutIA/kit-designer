---
name: audit
description: Auditer la qualité et la cohérence du design system — valeurs en dur, tokens inutilisés ou manquants, doublons de composants, accessibilité, contrastes, respect de l'Atomic Design. À utiliser quand on demande un audit, une revue, un état des lieux ou « qu'est-ce qui ne va pas ».
---
# Skill : auditer le design system

Objectif : produire un **rapport**, pas corriger. Ne modifier aucun fichier sauf demande explicite.

Le lecteur est un **designer** : les sections 🔴 🟠 🟢 ne contiennent que ce qu'il peut juger et décider (cohérence, tokens, réutilisation, accessibilité visible : contrastes, focus, états, tailles, couleur seule). Les points purement techniques vont dans la section « 🔧 Pour le dev ».

## Étapes

1. **Outils automatiques** : lancer `npm run check` et noter chaque erreur et avertissement.
2. **Tokens inutilisés** : pour chaque token sémantique de `tokens/semantic.json`, chercher `var(--<nom>)` dans `src/`. Lister ceux qui ne sont jamais utilisés.
3. **Tokens manquants ou mal nommés** : repérer les sémantiques nommés d'après leur valeur (`blue`, `16`) plutôt que leur usage.
4. **Cohérence Atomic Design** :
   - un atome qui contient un autre composant ;
   - une molécule/un organisme qui redéfinit le style d'un atome (couleur, taille de police d'un `.btn`, `.input`…) ;
   - du HTML dupliqué entre composants (molécule à extraire) ;
   - une page qui contient du `<style>` ou des styles inline.
5. **Accessibilité** (lire les `.html`) : `button` vs `a`, labels liés aux champs, `alt`/`aria-label`, ordre des titres, focus visible dans le CSS, info portée par la couleur seule.
6. **Complétude** : chaque composant a `.css` + `.html` + description ; chaque CSS a un en-tête.
7. **Réutilisation** (avec [INVENTAIRE.md](../../../INVENTAIRE.md)) : composants « pas encore utilisés », composants qui se ressemblent (même rôle, structure proche → fusion en variantes ?), variantes jamais utilisées.
8. **Mémoire** : les décisions et préférences de [MEMORY.md](../../../MEMORY.md) sont-elles respectées dans le code ? Y a-t-il des entrées périmées ou contradictoires ?

## Format du rapport

```markdown
## Audit du design system — <date>

**Bilan** : X problèmes bloquants, Y améliorations, Z suggestions.

### 🔴 Bloquant
- `src/…:ligne` — problème → correction proposée

### 🟠 À améliorer
- …

### 🟢 Suggestions
- …

### 🔧 Pour le dev (technique, non bloquant pour le designer)
- Points de code (ARIA, balisage, conformité RGAA du code) à faire valider par un développeur ou un auditeur accessibilité.

### Tokens jamais utilisés
- `--…`
```
Terminer en proposant de corriger les points bloquants, sans le faire d'office.
