# 3. Choisir son modèle : le moins cher qui fait bien le travail

Dans le chat Copilot, un menu permet de choisir le **modèle** d'IA (GPT, Claude, Gemini… en plusieurs versions). Ils ne se valent pas, et ils ne coûtent pas pareil. Le réflexe « je prends toujours le plus puissant » revient à envoyer un directeur artistique corriger une coquille : ça marche, mais c'est cher et lent.

**L'objectif : pour chaque type de demande, trouver le modèle le moins coûteux qui la réussit de façon fiable.** Ça ne se devine pas : ça se **teste**.

## Comment se compte le coût

- **Dans Copilot**, le coût s'exprime en **crédits**. Ton abonnement en donne un certain nombre, et chaque demande en consomme plus ou moins **selon le modèle choisi** : les modèles les plus puissants coûtent plus cher. Le barème change souvent ; il est indiqué dans le sélecteur de modèles et sur la page de facturation de GitHub Copilot. Note ta consommation de crédits avant et après chaque test.
- **Derrière, tout est une question de tokens** (des morceaux de mots) : ce que l'IA lit (ton prompt, `AGENTS.md`, les skills, les fichiers qu'elle ouvre) et ce qu'elle écrit. Plus le contexte est gros, plus c'est lent et cher, et plus elle risque de s'y perdre.
- **Le vrai coût, c'est le coût total pour un résultat juste.** Un modèle bon marché qui a besoin de 4 allers-retours peut revenir plus cher qu'un modèle premium qui réussit du premier coup. Et ton temps compte aussi.

> 💡 Leçon cachée : chaque mot de `AGENTS.md` et des skills est relu à chaque demande. **Des instructions courtes et précises coûtent moins cher et marchent mieux** que des pavés.

## Les types de demandes (hypothèses à vérifier)

| Type | Exemples | Ce qu'il faut au modèle | Hypothèse de départ |
|---|---|---|---|
| **A. Retouche** | Changer un token, réutiliser une variante existante, corriger un texte | Suivre une consigne simple | Un modèle léger / inclus suffit souvent |
| **B. Variante ou atome simple** | `btn--danger`, un atome `tag` | Appliquer `DECISION.md` et un skill | Modèle intermédiaire |
| **C. Composant composé** | Molécule `alert`, organisme `pricing-card` | Réutiliser plusieurs composants sans les casser | Modèle intermédiaire à fort |
| **D. Page complète** | Page paramètres avec plan préalable | Planifier, enchaîner plusieurs skills, rester cohérent longtemps | Modèle fort |
| **E. Analyse** | Audit, thème sombre complet, refonte des tokens | Raisonner sur tout le système | Modèle fort |

Ces hypothèses sont **à confirmer ou infirmer par tes propres tests** : les modèles évoluent tous les quelques mois.

## Le protocole de test

1. **Toujours partir du même état** : fais un commit avant la série de tests, puis après chaque essai **Discard All Changes** dans Source Control (voir [Git](07-git.md)). Sans Git : ré-extrais l'archive dans un nouveau dossier.
2. **Même prompt, mot pour mot**, pour chaque modèle (prends ceux ci-dessous).
3. **Nouvelle conversation** à chaque essai (`+` dans le chat).
4. **Ne pas aider** l'IA pendant le test, sauf pour répondre à ses questions. Note combien de relances il a fallu.
5. **Remplis la grille** (copie-la dans un fichier `guide/mes-tests.md`).

### Les prompts de test

| # | Type | Prompt | Résultat attendu |
|---|---|---|---|
| 1 | A | « Le bouton Nouveau projet doit être plus petit. » | ✅ Réutilise `btn--sm`, aucune ligne de CSS |
| 2 | B | « Ajoute un bouton pour supprimer un projet, il doit se distinguer du bouton principal. » | 🔁 Variante `btn--danger` + tokens sémantiques, dans `button.css` |
| 3 | C | « Crée un message d'alerte pour les erreurs de formulaire, avec un bouton pour le fermer. » | 🆕 Molécule `alert` qui réutilise `.btn` |
| 4 | D | « Crée une page Paramètres du compte : infos personnelles, préférences de notification, zone de suppression du compte. Propose d'abord un plan. » | Plan clair, réutilise `form-field`, `card`, `page-standard` ; crée seulement ce qui manque |
| 5 | E | « Crée un thème sombre. » | `tokens/theme-dark.json` complet, aucun composant modifié, contrastes OK |
| 6 | Mémoire | (après `/memoriser` « pas d'ombre sur les cartes ») « Crée une carte de prix. » | Respecte la préférence, sans qu'on la rappelle |

### La grille

| Prompt | Modèle | Crédits consommés | Bonne décision ? | `check` OK sans aide ? | Relances | Rendu /5 | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| … | | | | | | | |

**Lecture** : pour chaque type de demande, retiens le modèle le moins cher qui obtient « bonne décision + check OK + rendu ≥ 4 » de façon **répétée** (refais le test 2 fois : une IA ne répond pas deux fois pareil).

## Ce que tu en tireras

- Une **règle personnelle** du genre : « retouches → modèle X ; composants → modèle Y ; pages et audits → modèle Z ». Note-la dans `MEMORY.md` ou ici.
- L'intuition que **la qualité du cadrage compte autant que le modèle** : un modèle moyen avec de bons skills et de bons outils bat souvent un excellent modèle sans cadre. Si un modèle échoue, demande-toi aussi si c'est le prompt ou le skill qui est flou.
- Le réflexe de **refaire le test** quand un nouveau modèle sort, ou quand tu modifies tes skills.
