# Kit IA × Design system

Un design system complet (tokens → atomes → molécules → organismes → templates → pages) **sans Figma**, piloté par une IA (GitHub Copilot) dans VS Code.

Le but n'est pas d'apprendre à coder. Le but est de **voir l'envers du décor** : ce qu'une IA lit, quels outils elle utilise, comment on la cadre, et pourquoi elle se trompe parfois.

> **À lire avant de commencer (5 min) :** [Ton rôle](guide/01-ton-role.md). Produire du HTML ne fait pas de toi un développeur.
> **À garder ouverte à côté :** l'[antisèche](ANTISECHE.md), avec tout le vocabulaire et les réflexes sur une page.

---

## 1. Installation (une seule fois, 15 min)

1. Installer **[VS Code](https://code.visualstudio.com/)** et **[Node.js](https://nodejs.org/)** (version LTS). Aucun autre paquet à installer.
2. Dans VS Code, installer les extensions **GitHub Copilot** et **GitHub Copilot Chat**, puis se connecter avec son compte GitHub. L'offre gratuite suffit pour démarrer, avec un nombre de crédits limité.
3. `Fichier → Ouvrir le dossier…` → le dossier du kit (celui qui contient ce README).
4. Ouvrir le terminal (`Affichage → Terminal`) et taper `npm start`.
5. Ouvrir **http://localhost:3000** : c'est le catalogue du design system. Il se met à jour tout seul.
6. Ouvrir le chat Copilot (`Ctrl+Alt+I` / `Cmd+Ctrl+I`) et choisir le mode **Agent** en bas du chat. Les modes *Ask* et *Edit* ne lancent pas les outils et ne créent pas de fichiers.

---

## 2. Jour 1 : le parcours essentiel (environ 1 h 30)

Cinq exercices, dans l'ordre. Chacun se termine par un **« tu as compris si… »** : si tu ne sais pas répondre, refais-le.

### 1 — Le filet de sécurité (15 min)
Suis la « Mise en route » du [guide Git](guide/07-git.md) : initialise le dépôt et fais un premier commit. À partir de maintenant, tout ce que fera l'IA pourra être annulé en un clic.
✅ *Tu as compris si tu sais revenir à l'état d'avant une demande.*

### 2 — Explorer avec l'IA (20 min)
- Parcours le catalogue. Ouvre `tokens/primitives.json` et `tokens/semantic.json` (en lecture seulement).
- Demande à l'IA : *« Explique-moi comment le bouton principal obtient sa couleur, depuis les tokens jusqu'au composant. »*
- Tape `/theme`, puis *« passe la marque en vert sapin »*. Regarde le catalogue : tout a changé.
- Dans Source Control : **Discard All Changes**. La marque redevient indigo.

✅ *Tu as compris si tu sais expliquer la différence entre un token primitif et un token sémantique, et pourquoi aucun composant n'a été modifié.*

### 3 — Ce que l'IA lit (20 min)
- Lis [AGENTS.md](AGENTS.md) : c'est le « prompt système », relu à chaque conversation.
- Demande : *« Crée un atome checkbox avec les états coché, désactivé et erreur. »*
- Observe dans le chat les fichiers qu'elle lit : le skill `atom`, l'inventaire, puis `npm run check`. Ouvre [.github/skills/atom/SKILL.md](.github/skills/atom/SKILL.md).

✅ *Tu as compris si tu sais dire pourquoi le skill `atom` a été chargé (indice : regarde sa `description`).*

### 4 — Réutiliser, varier ou créer (20 min)
Lis [DECISION.md](DECISION.md). Puis, **une demande par nouvelle session** (`+` en haut du chat), compare la décision annoncée avec celle attendue :

| Demande | Décision attendue |
|---|---|
| « Ajoute un bouton rouge pour supprimer un projet » | 🔁 Variante `btn--danger` dans `button.css` |
| « Il me faut un bouton plus petit dans le header » | ✅ Réutiliser `btn--sm` |
| « Fais un message d'alerte pour les erreurs de formulaire » | 🆕 Molécule `alert` (réutilise `.btn` et `icon`) |
| « Crée une carte pour présenter un membre de l'équipe » | ✅ Réutiliser `card` avec un autre contenu |

✅ *Tu as compris si tu sais expliquer pourquoi le bouton rouge est une variante et l'alerte un nouveau composant.*

### 5 — La mémoire (15 min)
- Lis [MEMORY.md](MEMORY.md). Les entrées sont des exemples : elle doit devenir **la tienne**.
- Tape `/memoriser` → *« Pas d'ombre sur les cartes, je préfère une simple bordure. »*
- **Nouvelle session**, puis : *« Crée une carte de prix. »* Ta préférence est-elle respectée ?

✅ *Tu as compris si tu sais où l'IA « se souvient », et pourquoi elle oublie tout le reste d'une session à l'autre.*

---

## 3. Pour aller plus loin

À faire dans l'ordre que tu veux, chacun avec son chapitre du guide.

| Exercice | Ce que tu fais | ✅ Tu as compris si… |
|---|---|---|
| **Le garde-fou** | Demande *« mets le texte des badges en rouge vif #ff0000 »*, puis lance `npm run lint`. | …tu sais pourquoi une règle écrite ne suffit pas sans un outil qui vérifie. |
| **Jusqu'à la page** | `/nouvelle-page` → une page « Paramètres du compte ». Valide ou corrige le plan avant qu'elle écrive. | …tu sais dire quels composants ont été réutilisés, et pourquoi. |
| **Thème sombre** | `/theme` → *« crée un thème sombre »*. Teste le sélecteur dans le catalogue, lance `npm run contrast`. | …tu sais pourquoi aucun composant n'a changé. |
| **Bien prompter** ([guide 2](guide/02-bien-prompter.md)) | Envoie *« Fais une page de contact »*, puis la même demande réécrite avec le modèle de prompt du guide. Compare. | …tu sais ce que l'IA a inventé la première fois, et pourquoi. |
| **Choisir son modèle** ([guide 3](guide/03-choisir-son-modele.md)) | Lance les prompts de test sur 2 ou 3 modèles et remplis la grille. | …tu as ta règle : quel modèle pour quel type de demande. |
| **Lâcher les crayons** ([guide 4](guide/04-lacher-les-crayons.md)) | Prends une erreur de l'IA, `/nouvelle-regle`, annule le résultat, refais la demande en nouvelle session. | …l'erreur a disparu sans que tu touches un fichier. |
| **Ta commande** ([guide 5](guide/05-tes-commandes.md)) | Transforme une demande que tu as répétée en commande `/…`. | …tu sais quand faire une commande, un skill ou une règle. |
| **Depuis Figma** ([guide 6](guide/06-depuis-figma.md)) | Une même frame : d'abord *« reproduis-la en HTML »* (compte les erreurs du lint), puis `/depuis-figma`. Dépose aussi une icône exportée de Figma dans `src/atoms/icon/svg/`. | …tu sais la différence entre recopier une maquette et la traduire dans un design system. |
| **Hygiène** ([guide 8](guide/08-hygiene-ia.md)) | Repère l'indicateur de contexte du chat. Au prochain changement de sujet : `/memoriser`, commit, nouvelle session, message de reprise. | …tu sais pourquoi une longue session rend l'IA moins fiable. |
| **Un deuxième avis** | Choisis l'agent **auditeur** et demande *« Audite le design system »*. | …tu sais ce qu'apporte un agent spécialisé par rapport au mode Agent standard. |
| **Ton skill** | Crée `.github/skills/microcopy/SKILL.md` avec ta charte rédactionnelle, puis *« Relis les textes de la page accueil »*. | …ton skill se déclenche tout seul. |

### 🎓 Projet final : les mains dans les poches
Prends un écran que tu as dessiné dans Figma et obtiens-le ici avec `/depuis-figma`, **sans jamais modifier un fichier de `src/` ou `tokens/` toi-même**. Chaque écart se règle par une règle (`/nouvelle-regle`) ou une préférence (`/memoriser`), jamais par une retouche. Quand c'est bon : annule tout, nouvelle session, même demande. Si le résultat revient identique, ton système est prêt.

---

## 4. Le guide

| Chapitre | En une phrase |
|---|---|
| [1. Ton rôle](guide/01-ton-role.md) | Ton HTML est une maquette ; ta revue porte sur l'intention, pas sur la technique. |
| [2. Bien prompter](guide/02-bien-prompter.md) | Un bon prompt, c'est un bon brief. |
| [3. Choisir son modèle](guide/03-choisir-son-modele.md) | Le moins cher qui réussit de façon fiable, et ça se teste. |
| [4. Lâcher les crayons](guide/04-lacher-les-crayons.md) | Ne pas retoucher le résultat : corriger la règle, régénérer. |
| [5. Tes commandes](guide/05-tes-commandes.md) | Une demande répétée devient une commande `/…`. |
| [6. Depuis Figma](guide/06-depuis-figma.md) | Traduire une maquette dans le design system, pas la recopier. |
| [7. Git](guide/07-git.md) | L'historique des versions, ton filet de sécurité. |
| [8. Hygiène IA](guide/08-hygiene-ia.md) | Une session, un sujet ; au-delà de 50 % du contexte, nouvelle session. |

---

## 5. Figma ↔ ici

| Dans Figma | Ici |
|---|---|
| Variables (collections Primitives / Semantic) | `tokens/primitives.json` / `tokens/semantic.json` (format **DTCG**, comme Tokens Studio) |
| Modes de variables (Light / Dark) | `tokens/theme-<nom>.json` |
| Composant principal | un dossier dans `src/atoms/`, `src/molecules/`… : un `.css` (le style) et un `.html` (les exemples) |
| Variantes | les classes `--variante` (`.btn--primary`, `.btn--sm`) |
| Instance | le même HTML recopié dans une page |
| Bibliothèque d'icônes | `src/atoms/icon/svg/` : dépose les SVG exportés, ils sont nettoyés automatiquement |
| Panneau *Assets* | [INVENTAIRE.md](INVENTAIRE.md) (généré) et le catalogue http://localhost:3000 |
| Frame d'écran | `src/pages/*.html` |
| Instance détachée, couleur hors variable | une valeur en dur (`#ff0000`, `12px`) : le lint la refuse |

---

## 6. Les outils (les « tools »)

**L'IA se trompe, les outils la rattrapent** : elle lance `npm run check`, lit les erreurs, se corrige. C'est ce qui en fait un agent ([antisèche](ANTISECHE.md)).

| Commande | Ce qu'elle fait |
|---|---|
| `npm start` | Le catalogue en direct (prépare aussi tokens, icônes et inventaire) |
| `npm run check` | Tout ce qui suit, d'un coup. L'IA le lance après chaque modification |
| `npm run tokens` | Transforme les tokens JSON en variables CSS |
| `npm run icons` | Nettoie les SVG de `src/atoms/icon/svg/` et génère le jeu d'icônes |
| `npm run inventory` | Régénère `INVENTAIRE.md` |
| `npm run lint` | Le garde-fou : valeurs en dur, tokens et classes inventés, composant qui en modifie un autre, page qui oublie un style, SVG avec couleur en dur |
| `npm run contrast` | Contrastes texte/fond (WCAG AA), pour chaque thème |
| `npm run budget` | Vérifie que les fichiers relus à chaque tâche restent courts |

Les fichiers générés (`tokens.css`, `INVENTAIRE.md`, `icon.html`…) ne sont pas dans Git : `npm start` ou `npm run check` les recrée.

---

## 7. Quand l'IA se trompe

| Symptôme | Cause probable | Que faire |
|---|---|---|
| Elle utilise un token ou une classe qui n'existe pas | Elle a deviné un nom courant | Le lint le signale ; rappelle-lui de lire `INVENTAIRE.md` |
| Elle recrée un composant qui existe | Elle n'a pas appliqué `DECISION.md` | Le lint le bloque souvent ; sinon *« applique DECISION.md »* |
| Elle ignore un skill | Sa `description` ne correspond pas à ta demande | Reformule, ou améliore la `description` |
| Elle refait un choix que tu avais refusé | Ce n'était pas dans `MEMORY.md` | `/memoriser` |
| Tu retouches souvent les mêmes choses | Une règle manque | `/nouvelle-regle`, puis régénère au lieu de retoucher |
| Elle oublie des règles, se contredit | La session est trop longue | `/memoriser`, commit, nouvelle session |
| Elle part dans tous les sens | Demande trop grosse | Découpe, et demande un plan d'abord |
| Le rendu est visuellement moyen | Elle ne **voit** pas le rendu, elle ne lit que le code | Colle une capture dans le chat et décris l'écart |

---

## 8. Arborescence

```
kit-designer/
├── AGENTS.md  DECISION.md  MEMORY.md   ← ce que l'IA relit à chaque tâche (+ INVENTAIRE.md, généré)
├── ANTISECHE.md  README.md  guide/     ← pour toi
├── index.html                          ← le catalogue
├── tokens/                             ← primitives, sémantiques, thèmes
├── src/
│   ├── styles/                         ← base.css (+ tokens.css, généré)
│   ├── atoms/  molecules/  organisms/  templates/  pages/
│   └── atoms/icon/svg/                 ← dépose tes icônes ici
├── scripts/                            ← les outils
└── .github/
    ├── instructions/                   ← règles ciblées par dossier
    ├── skills/                         ← tokens, atom, compose, page, audit, memoire, regles
    ├── prompts/                        ← les commandes /…
    └── agents/                         ← auditeur
```

---

## 9. Encore plus loin

- **Faire voir le rendu à l'IA** : le serveur MCP *Playwright* lui permet d'ouvrir le catalogue dans un navigateur et de le regarder. Il se configure dans `.vscode/mcp.json` (voir la documentation MCP de Copilot).
- **Partager les tokens avec Figma** : le format DTCG est celui du plugin *Tokens Studio*.
- **Ces fichiers ne sont pas propres à Copilot** : `AGENTS.md` et les skills sont des formats ouverts, compris aussi par Claude Code, Cursor, Codex…

> ⚠️ Les outils d'IA évoluent vite. Si un réglage ne marche pas comme décrit, vérifie que VS Code et Copilot sont à jour, et regarde les réglages `chat.*` dans `.vscode/settings.json`.
