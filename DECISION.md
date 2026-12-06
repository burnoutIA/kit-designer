# Réutiliser, varier ou créer

À appliquer **avant d'écrire la moindre ligne**, pour toute demande qui touche l'interface. But : un design system petit et cohérent, comme une librairie Figma où l'on ne détache pas les instances.

## L'ordre

1. **✅ Réutiliser** : un composant de [INVENTAIRE.md](INVENTAIRE.md) (variantes comprises) répond au besoin → copier son HTML d'exemple. Aucune ligne de CSS.
2. **🔁 Variante** : **même rôle et même structure HTML**, seul l'aspect change (couleur, taille, densité, état, icône) → ajouter `.bloc--variante` **dans le fichier du composant d'origine**, avec un exemple dans son `.html`.
3. **🆕 Nouveau** : rôle différent, structure différente, ou la variante réécrirait plus de la moitié du style → skill `atom` ou `compose`. Il réutilise les composants existants à l'intérieur.

Questions à se poser, dans l'ordre :
- Un composant fait-il exactement ça ? → ✅
- A-t-il le **même rôle** pour l'utilisateur ? Sinon → 🆕
- A-t-il la **même structure** ? Sinon → 🆕
- La différence tient-elle en quelques propriétés visuelles ? → 🔁, sinon 🆕

Entre deux options : ne pas trancher seul, présenter les deux avec une recommandation.

## Exemples

| Demande | Décision |
|---|---|
| Bouton rouge pour supprimer | 🔁 `btn--danger` dans `button.css` (créer les tokens `color.action.danger.*` s'ils manquent) |
| Bouton plus petit | ✅ `btn--sm` |
| Lien qui ressemble à un bouton | ✅ `.btn` sur un `<a>` (comme « Ouvrir » dans `card`) |
| Champ mot de passe | ✅ `form-field` + `input type="password"` |
| Message d'alerte de formulaire | 🆕 molécule `alert` : rôle différent du badge (message, pas statut), elle réutilise `.btn` et `icon` |
| Étiquette de filtre qu'on retire | 🆕 atome `tag` : le badge n'est pas interactif |
| Carte membre de l'équipe | ✅ `card` avec un autre contenu (🔁 `card--compact` seulement si l'aspect change) |
| Icône absente du jeu | ✅ ajouter son SVG dans `src/atoms/icon/svg/` (jamais de SVG en ligne inventé) |

## Pour les tokens

✅ token sémantique existant → 🔁 nouveau sémantique vers une primitive existante → 🆕 nouvelle primitive, **après validation** de l'utilisateur (c'est une décision de marque).

## Annoncer la décision

Avant le code :

```
Décision : 🔁 Variante — .btn--danger sur l'atome button
Pourquoi : même rôle (déclencher une action), même structure ; seule la couleur change.
Réutilisé : .btn, icon trash · Créé : .btn--danger, tokens color.action.danger.*
```

Si elle est notable (nouveau composant, variante, token, arbitrage) : la noter dans [MEMORY.md](MEMORY.md) (skill `memoire`).

`npm run lint` bloque déjà : un composant qui modifie un autre, deux composants pour le même rôle, une classe ou un token inventés.
