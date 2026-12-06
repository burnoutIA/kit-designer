# Réutiliser, varier ou créer : la règle de décision

À appliquer **avant d'écrire la moindre ligne** de CSS ou de HTML, pour toute demande qui touche à l'interface. L'objectif : un design system qui reste petit et cohérent, comme une librairie Figma bien tenue, où l'on ne détache pas une instance pour en faire une copie.

## Étape 0 — Chercher ce qui existe

1. Lire [INVENTAIRE.md](INVENTAIRE.md) : tous les composants, leurs variantes, et les tokens disponibles.
2. Lire [MEMORY.md](MEMORY.md) : les décisions déjà prises et les préférences de l'équipe.
3. Si un composant semble proche, ouvrir son `.css` et son `.html` d'exemple.

## Les trois niveaux, dans cet ordre

### 1. RÉUTILISER tel quel ✅ (toujours préféré)

Un composant existant répond au besoin, éventuellement avec une **variante qui existe déjà**.
→ On copie son HTML d'exemple. **Aucune ligne de CSS.**

### 2. VARIANTE 🔁 (si c'est proche)

**Même rôle et même structure HTML** ; seul l'**aspect** change : couleur, taille, densité, état, une icône en plus.
→ On ajoute un modificateur `.bloc--variante` **dans le fichier du composant d'origine**, plus un exemple dans son `.html`. Jamais dans un autre composant.

### 3. NOUVEAU COMPOSANT 🆕 (en dernier recours)

**Rôle différent**, ou **structure HTML différente**, ou la « variante » devrait réécrire plus de la moitié du style d'origine.
→ Skill `atom` ou `compose`. Le nouveau composant **réutilise** les atomes et molécules existants à l'intérieur.

## Les questions à se poser

| Question | Oui → | Non → |
|---|---|---|
| Un composant existant fait-il exactement ça (variantes comprises) ? | **Réutiliser** | question suivante |
| Un composant existant a-t-il **le même rôle** (même fonction pour l'utilisateur) ? | question suivante | **Nouveau** |
| A-t-il **la même structure HTML** (mêmes éléments, même ordre) ? | question suivante | **Nouveau** (qui peut composer l'existant) |
| La différence tient-elle en quelques propriétés visuelles (couleur, taille, espacement, état) ? | **Variante** | **Nouveau** |

En cas de doute entre deux options : **ne pas trancher seul**. Présenter les deux à l'utilisateur, avec une recommandation.

## Exemples

| Demande | Décision | Pourquoi |
|---|---|---|
| « Un bouton rouge pour supprimer » | 🔁 Variante `.btn--danger` de `button` | Même rôle (déclencher une action), même structure : seule la couleur change. Créer d'abord les tokens `color.action.danger.*` s'ils manquent |
| « Un lien qui ressemble à un bouton » | ✅ Réutiliser `.btn` sur un `<a>` | Déjà fait dans `card` (« Ouvrir ») |
| « Un bouton plus petit » | ✅ Réutiliser `.btn--sm` | La variante existe |
| « Un champ mot de passe » | ✅ Réutiliser `form-field` + `input type="password"` | Même rôle, même structure |
| « Un message d'alerte en haut du formulaire » | 🆕 Nouvelle molécule `alert` | Rôle différent du `badge` (un message qu'on lit, pas un statut court), structure différente (titre, texte, bouton fermer). Elle réutilise `.btn` |
| « Une étiquette de filtre qu'on peut retirer » | 🆕 Nouvel atome `tag` | Le `badge` est un statut non interactif ; le tag est interactif (bouton ×), donc rôle et structure différents |
| « Une carte membre de l'équipe » | ✅ Réutiliser `card` (contenu différent) **ou** 🔁 variante `.card--compact` | Même structure header / corps / footer : seul le contenu change. Variante uniquement si l'aspect doit changer |
| « Une carte de prix avec liste d'avantages » | 🆕 Nouvel organisme `pricing-card` | Structure différente (prix, liste, CTA). Il compose `btn` et `badge` |

## Même logique pour les tokens

1. ✅ Un **token sémantique existant** convient → l'utiliser.
2. 🔁 Pas de sémantique pour cet usage → créer un **sémantique** qui pointe vers une **primitive existante**.
3. 🆕 La valeur n'existe pas du tout dans le nuancier → nouvelle **primitive**, **après validation** de l'utilisateur (c'est une décision de marque).

## Annoncer la décision (obligatoire)

Avant d'écrire du code, écrire dans la réponse :

```
Décision : 🔁 Variante — .btn--danger sur l'atome button
Pourquoi : même rôle (déclencher une action) et même structure ; seule la couleur change.
Réutilisé : .btn, tokens --space-inset-md, --radius-control…
Créé : variante .btn--danger, tokens color.action.danger.{background, background-hover, text}
```

Ensuite, si la décision est notable (nouveau composant, nouvelle variante, nouveau token, arbitrage), la consigner dans [MEMORY.md](MEMORY.md) avec le skill `memoire`.

## Ce que les outils vérifient pour toi

`npm run lint` bloque les erreurs les plus courantes :
- un composant qui modifie les classes d'un **autre** composant (ex. `.btn--rouge` défini dans `card.css`) ;
- deux composants qui ont le même bloc (deux boutons concurrents) ;
- une classe utilisée dans un HTML mais définie nulle part (composant ou variante inventés) ;
- une classe hors du bloc de son composant (`.titre-promo` dans `promo.css`).
