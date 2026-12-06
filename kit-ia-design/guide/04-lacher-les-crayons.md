# 4. La transition : lâcher les crayons

C'est la leçon la plus difficile, et celle qui change tout : **s'interdire de corriger soi-même le résultat, et laisser faire l'IA.**

Le réflexe naturel, quand l'IA rend un bouton presque juste, c'est d'ouvrir le fichier et de corriger le détail soi-même. C'est plus rapide… cette fois-ci. Mais la prochaine fois, l'IA refera la même erreur, parce que **rien n'a changé dans ce qu'elle lit.**

## Pourquoi ne pas toucher

- **Tu ne conçois plus un écran, tu conçois le système qui produit les écrans.** Comme quand tu es passé des maquettes isolées au design system : on ne retouche pas une instance, on corrige le composant principal.
- **C'est le seul moyen d'éprouver tes règles.** Si tu obtiens le résultat voulu *sans toucher*, c'est la preuve que `AGENTS.md`, `DECISION.md`, `MEMORY.md` et les skills guident bien l'IA. Si tu dois retoucher, c'est qu'une règle manque ou qu'elle est floue.
- **Une correction à la main est perdue, une règle sert pour toujours.** Elle sert aussi à n'importe qui d'autre qui utilisera ton design system avec une IA.

> Le test ultime : annule le résultat (**Discard** dans Git, voir [Git](07-git.md)), ouvre une **nouvelle conversation**, refais la même demande. Si tu obtiens à nouveau ce que tu voulais, ton système est solide.

## Ça ne vient pas tout seul

Au début, ce sera **plus lent** que de le faire toi-même. C'est normal : tu investis. Chaque règle ajoutée rend la demande suivante plus juste. Après quelques semaines, la plupart de tes demandes aboutiront du premier coup, et tu ne pourras plus t'en passer.

Accepte aussi de **ne pas viser la perfection au pixel près** par l'IA dès le début. Vise d'abord la bonne structure et la bonne décision ; les finitions viendront avec les règles.

## La boucle : ne pas corriger le résultat, corriger la règle

```
  Demander ──► Observer l'écart ──► Diagnostiquer : quelle info manquait ? ──► Écrire / préciser la règle
      ▲                                                                                    │
      └──────────── Recommencer (nouvelle conversation) et comparer ◄──────────────────────┘
```

### Où mettre la correction ?

| Le problème | Où corriger | Exemple |
|---|---|---|
| Ma demande était floue | **Le prompt** (rien à enregistrer) | J'avais oublié de dire « sur mobile » |
| Une préférence de goût ou de marque | **`MEMORY.md`** (`/memoriser`) | « Pas d'ombre sur les cartes » |
| Une règle qui vaut pour tout le projet | **`AGENTS.md`** ou **`DECISION.md`** | « Jamais plus de deux tailles de titre dans une carte » |
| Une règle qui ne vaut que pour certains fichiers | **Une instruction ciblée** : `.github/instructions/*.instructions.md` | « Dans les pages, toujours un fil d'Ariane sous le header » |
| Une méthode pour un type de tâche | **Un skill** : `.github/skills/*/SKILL.md` | « Pour un formulaire : ordre des champs, messages d'erreur, bouton en bas à droite » |
| Une règle vérifiable automatiquement | **Un outil** : demande à l'IA d'ajouter une vérification au lint | « Chaque page contient exactement un `h1` » |

Plus une règle est **vérifiée par un outil**, plus elle est fiable : l'IA peut oublier une phrase, pas un test qui échoue. Tu n'as pas besoin de coder ce test toi-même, c'est l'IA qui l'écrit. Toi, tu décides de la règle.

## Créer tes propres règles

Ce kit est un point de départ. **Les règles qui comptent, ce sont les tiennes** : ta façon de nommer, tes exigences de hiérarchie, ton ton rédactionnel, tes standards de qualité.

La commande `/nouvelle-regle` t'aide : tu décris ce qui n'allait pas, l'IA propose où et comment l'écrire, puis elle teste la règle.

### Une bonne règle est…

| ✅ | ❌ |
|---|---|
| **Précise** : « Espace entre deux cartes : `--space-stack-md` » | Vague : « Les cartes doivent bien respirer » |
| **Vérifiable** : on peut dire oui ou non | Subjective : « Fais quelque chose d'élégant » |
| **Justifiée** : « …*parce que* la grille doit rester lisible sur mobile » | Sans raison : l'IA ne sait pas l'appliquer aux cas voisins |
| **Illustrée** : un exemple juste, un exemple faux | Abstraite |
| **Courte** : une idée par règle | Un paragraphe qui mélange cinq sujets |
| **Cohérente** avec les autres règles | Contradictoire avec une règle existante : l'IA choisira au hasard |

### Modèle d'instruction ciblée

À créer dans `.github/instructions/<sujet>.instructions.md` :

```markdown
---
applyTo: "src/pages/**"
description: Règles de composition des pages
---
# Pages

- Toujours un seul `h1`, qui reprend le titre de la page.
  *Pourquoi :* repère immédiat pour l'utilisateur et pour l'accessibilité.
- L'action principale de la page (`btn--primary`) est dans l'intro, sous le titre.
  ✅ `<div class="page__intro"><h1>…</h1><p>…</p><button class="btn btn--primary">…</button></div>`
  ❌ un `btn--primary` dans le footer
```

### Tiens un journal

Note dans `guide/mon-journal.md` chaque correction que tu as **transformée en règle**, et chaque retouche que tu as quand même faite à la main. Au fil des semaines, la deuxième liste doit se réduire. C'est ta mesure de progrès.
