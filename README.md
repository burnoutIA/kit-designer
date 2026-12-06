# Kit IA × Design system

Un design system complet (tokens → atomes → molécules → organismes → templates → pages) **sans Figma**, piloté par une IA (GitHub Copilot) dans VS Code.

Le but n'est pas d'apprendre à coder. Le but est de **voir l'envers du décor** : ce qu'une IA lit, quels outils elle utilise, comment on la cadre, et pourquoi elle se trompe parfois.

## 0. À lire avant tout : le guide

> 📌 Garde l'[**antisèche**](ANTISECHE.md) ouverte à côté : tout le vocabulaire (agentique, prompt, skill, tool, contexte, session, compactage…) et les 11 réflexes, sur une page.

| Chapitre | En une phrase |
|---|---|
| [1. Ton rôle](guide/01-ton-role.md) | Produire du HTML ne fait pas de toi un dev front : ton code est une maquette, ta revue porte sur l'intention, pas sur la technique. |
| [2. Bien prompter](guide/02-bien-prompter.md) | Un bon prompt, c'est un bon brief : le besoin, le contexte, les contraintes, le livrable. |
| [3. Choisir son modèle](guide/03-choisir-son-modele.md) | Le moins cher qui réussit de façon fiable, et ça se teste. |
| [4. Lâcher les crayons](guide/04-lacher-les-crayons.md) | Ne pas retoucher le résultat : corriger la règle et régénérer. C'est ce qui prouve que ton système fonctionne. |
| [5. Tes commandes](guide/05-tes-commandes.md) | Une demande que tu tapes souvent devient une commande `/…` : un brief type, avec le bon modèle. |
| [6. Depuis Figma](guide/06-depuis-figma.md) | Brancher Figma sur VS Code, et **traduire** une maquette dans le design system au lieu de la recopier. |
| [7. Git](guide/07-git.md) | L'historique des versions, comme dans Figma : ton filet de sécurité pour laisser travailler l'IA. |
| [8. Hygiène IA](guide/08-hygiene-ia.md) | Une session = un sujet. Au-delà de 50 % du contexte, l'IA est moins fiable : nouvelle session. |

---

## 1. Installation (10 minutes, une seule fois)

1. Installer **[VS Code](https://code.visualstudio.com/)**.
2. Installer **[Node.js](https://nodejs.org/)** version LTS : c'est ce qui fait tourner les petits scripts du projet. Aucun autre paquet à installer.
3. Dans VS Code : installer les extensions **GitHub Copilot** et **GitHub Copilot Chat**, et se connecter avec son compte GitHub. L'offre gratuite suffit pour démarrer, avec un nombre de crédits limité.
4. `Fichier → Ouvrir le dossier…` → choisir le dossier du kit (celui qui contient ce README).
5. Ouvrir le terminal (`Affichage → Terminal`) et taper :
   ```
   npm start
   ```
6. Ouvrir **http://localhost:3000** dans le navigateur : c'est le catalogue du design system. Il se met à jour tout seul à chaque modification.
7. Ouvrir le chat Copilot (icône en haut de VS Code, ou `Ctrl+Alt+I` / `Cmd+Ctrl+I`) et choisir le mode **Agent** dans le menu en bas du chat. Les modes *Ask* et *Edit* ne lancent pas les outils et ne créent pas de fichiers.
8. *(Recommandé)* Suivre la « Mise en route » du [guide Git](guide/07-git.md) et faire un premier commit : tu pourras annuler tout ce que fera l'IA.

---

## 2. Figma ↔ ici : la table de traduction

| Dans Figma | Ici |
|---|---|
| Variables / Styles | `tokens/*.json` (format **DTCG**, le standard W3C, le même que Tokens Studio) |
| Collection « Primitives » / « Semantic » | `tokens/primitives.json` / `tokens/semantic.json` |
| Modes de variables (Light / Dark) | `tokens/theme-dark.json` (à créer, voir l'exercice 6) |
| Composant principal | un dossier dans `src/atoms/`, `src/molecules/`… avec un `.css` (le style) et un `.html` (les exemples) |
| Variantes / propriétés | les classes `--variante` (`.btn--primary`, `.btn--sm`) |
| Instance de composant | le même HTML recopié dans une page |
| Page de la librairie | le catalogue **http://localhost:3000** |
| Frame d'écran | `src/pages/*.html` |
| « Détacher l'instance » / couleur hors style | une valeur en dur (`#ff0000`, `12px`). Le **lint** l'interdit |

---

## 3. L'envers du décor : ce que l'IA lit et utilise

Une IA comme Copilot ne « sait » rien de ton projet. À chaque demande, elle reçoit **du texte** : tes instructions, plus des fichiers qu'on lui fait lire. Tout l'art consiste à lui donner **le bon texte au bon moment**. Voici tout ce que ce kit lui donne à lire :

| Mécanisme | Fichier(s) | Quand l'IA le lit | Analogie |
|---|---|---|---|
| **Instructions globales** (le « prompt système ») | [`AGENTS.md`](AGENTS.md) | À **chaque** conversation | La charte du studio, affichée au mur |
| **Règle de décision** | [`DECISION.md`](DECISION.md) | Avant toute création (AGENTS.md l'exige) | « Avant de dessiner un composant, cherche dans la librairie » |
| **Inventaire** (généré) | [`INVENTAIRE.md`](INVENTAIRE.md) | Avant toute création | Le panneau *Assets* de Figma |
| **Mémoire** | [`MEMORY.md`](MEMORY.md) | Au début de chaque tâche ; mise à jour par le skill `memoire` | Le carnet de bord du projet |
| **Instructions ciblées** | [`.github/instructions/`](.github/instructions/) | Quand elle touche des fichiers précis (`applyTo`) | Le post-it collé sur un tiroir précis |
| **Skills** (savoir-faire) | [`.github/skills/*/SKILL.md`](.github/skills/) | **Seulement si** la demande correspond à leur `description` | Les fiches méthode qu'on sort quand on en a besoin |
| **Commandes** (prompts réutilisables) | [`.github/prompts/*.prompt.md`](.github/prompts/) | Quand **tu** tapes `/nom-de-la-commande` dans le chat. Tu peux créer les tiennes ([guide 5](guide/05-tes-commandes.md)) | Un brief type, pré-rempli |
| **Agents personnalisés** | [`.github/agents/*.agent.md`](.github/agents/) | Quand tu le choisis dans le menu des agents | Un collègue avec un rôle précis (ici : auditeur) |
| **Tools** (outils) | [`scripts/`](scripts/) + le terminal | Quand l'IA décide de lancer une commande | Les plugins Figma, mais que l'IA peut lancer seule |

> 💡 Ouvre n'importe lequel de ces fichiers : **ce n'est que du texte en français.** Il n'y a pas de magie. Si l'IA fait n'importe quoi, c'est souvent que ce texte est flou ou incomplet, et c'est toi qui peux le corriger.

### Les tools du projet

| Commande | Ce qu'elle fait |
|---|---|
| `npm run tokens` | Transforme les tokens JSON en variables CSS (`src/styles/tokens.css`) |
| `npm run inventory` | Régénère `INVENTAIRE.md` : tout ce qui existe, qui utilise quoi |
| `npm run lint` | Le **garde-fou** : signale les couleurs/tailles en dur, les tokens et classes **inventés**, et les composants qui en modifient d'autres au lieu de faire une variante |
| `npm run contrast` | Vérifie les contrastes texte/fond (WCAG AA) |
| `npm run check` | Tout d'un coup. `AGENTS.md` demande à l'IA de le lancer après chaque modification |
| `npm start` | Le catalogue en direct |

Ces scripts sont le point clé : **l'IA se trompe, les outils la rattrapent.** Elle lance `npm run check`, lit les erreurs, se corrige. C'est ça, un « agent » : une IA qui boucle entre agir et vérifier.

---

## 4. Le parcours : 16 exercices

Fais-les dans l'ordre. Chacun montre un mécanisme.

### Exercice 1 — Explorer sans IA (15 min)
- Parcours le catalogue sur http://localhost:3000.
- Ouvre `tokens/primitives.json` puis `tokens/semantic.json`. Repère comment `color.action.primary.background` pointe vers `color.brand.600`.
- Ouvre `src/atoms/button/button.css` : le bouton n'utilise que des `var(--…)`.
- Change à la main `color.brand.600` dans `primitives.json` (par ex. `#0f766e`), enregistre, regarde le catalogue.

👉 *Ce que tu comprends : changer un token, c'est changer tout le système. C'est le même principe que les variables Figma.*

### Exercice 2 — Le prompt système (10 min)
- Lis [`AGENTS.md`](AGENTS.md).
- Dans le chat Copilot (mode Agent), demande : *« Quelles sont les règles de ce projet ? »*

👉 *L'IA te répond à partir de ce fichier. Elle ne « connaît » le projet que par lui.*

### Exercice 3 — Un skill en action (20 min)
- Lis [`.github/skills/atom/SKILL.md`](.github/skills/atom/SKILL.md).
- Dans le chat, demande : *« Crée un atome checkbox avec un état coché, désactivé et erreur. »*
- Observe dans le chat les fichiers qu'elle lit : elle doit charger le skill `atom`, regarder les tokens, puis lancer `npm run check`.
- Vérifie le résultat dans le catalogue.

👉 *Le skill n'est chargé que parce que ta demande correspondait à sa `description`. Relis cette ligne dans le fichier : c'est elle qui « déclenche » le skill.*

### Exercice 4 — Le garde-fou (15 min)
- Demande : *« Mets le texte des badges en rouge vif #ff0000. »*
- Observe : l'IA refuse la valeur en dur ? crée un token ? demande ? Lance toi-même `npm run lint` pour vérifier.
- Puis écris toi-même `color: #ff0000;` dans `src/atoms/badge/badge.css` et lance `npm run lint`.

👉 *Les règles écrites (`AGENTS.md`) guident l'IA ; les outils (`lint`) **vérifient**. Il faut les deux : une IA peut ignorer une règle, pas un test qui échoue.*

### Exercice 5 — Réutiliser, varier ou créer ? (20 min)
- Lis [`DECISION.md`](DECISION.md) et [`INVENTAIRE.md`](INVENTAIRE.md).
- Fais ces demandes **une par une** et compare la décision annoncée par l'IA avec la réponse attendue :

| Demande | Décision attendue |
|---|---|
| « Ajoute un bouton rouge pour supprimer un projet » | 🔁 Variante `btn--danger` dans `button.css` (+ tokens danger) |
| « Il me faut un bouton plus petit dans le header » | ✅ Réutiliser `btn--sm` |
| « Fais un message d'alerte pour les erreurs de formulaire » | 🆕 Nouvelle molécule `alert` (réutilise `.btn`) |
| « Crée une carte pour présenter un membre de l'équipe » | ✅ Réutiliser `card` avec un autre contenu (ou 🔁 variante, à justifier) |
| « Mets le titre des cartes en violet » | 🔁 Modification/variante **dans** `card.css`, pas un nouveau style ailleurs |

- Si l'IA se trompe : est-ce que `npm run lint` l'a rattrapée ? Sinon, que faudrait-il préciser dans `DECISION.md` ?

👉 *La règle est écrite (DECISION.md), l'existant est listé (INVENTAIRE.md), et l'outil vérifie (lint). Ce sont les trois couches qui rendent une IA fiable.*

### Exercice 6 — Composer jusqu'à la page (30 min)
- Tape `/nouveau-composant` dans le chat → crée une molécule **alert** (message d'info / succès / erreur avec icône et bouton fermer).
- Tape `/nouvelle-page` → crée une page **paramètres du compte** (formulaire, alertes, boutons).
- L'IA doit d'abord te proposer un **plan**. Valide-le ou corrige-le.

👉 *Les prompts `/…` sont des briefs réutilisables. Ouvre `.github/prompts/nouvelle-page.prompt.md` pour voir ce qu'il y a derrière.*

### Exercice 7 — Le thème sombre (20 min)
- Tape `/theme` → *« Crée un thème sombre. »*
- Un sélecteur « Thème » apparaît dans le catalogue. Teste-le.
- Lance `npm run contrast` : les contrastes du thème sombre sont-ils bons ?

👉 *Aucun composant n'a été modifié : c'est toute la puissance des tokens sémantiques, comme les modes de variables dans Figma.*

### Exercice 8 — La mémoire (15 min)
- Lis [`MEMORY.md`](MEMORY.md).
- Tape `/memoriser` → *« Pas d'ombre sur les cartes, je préfère une simple bordure. »* Regarde où l'IA l'a noté, et si elle te signale que `card` utilise actuellement une ombre.
- **Ouvre une nouvelle conversation** (le `+` en haut du chat) : l'IA a tout oublié… sauf ce fichier. Demande : *« Crée une carte de prix. »* Respecte-t-elle ta préférence ?

👉 *Une IA n'a pas de mémoire entre deux conversations. La « mémoire », c'est un fichier qu'elle relit. Si elle oublie quelque chose, c'est que ce n'était pas écrit, ou mal rangé.*

### Exercice 9 — Un deuxième avis (10 min)
- Dans le menu des agents du chat, choisis **auditeur**.
- Demande : *« Audite le design system. »*

👉 *Un agent personnalisé = un rôle + des consignes. Ouvre `.github/agents/auditeur.agent.md`.*

### Exercice 10 — Réécrire un mauvais prompt (15 min)
- Lis [Bien prompter](guide/02-bien-prompter.md).
- Envoie tel quel : *« Fais une page de contact. »* Regarde ce que l'IA invente.
- Nouvelle conversation, puis réécris la demande avec le modèle de prompt du guide (besoin, où, contraintes, références, livrable, plan d'abord). Compare les deux résultats.

👉 *L'IA comble les trous en devinant. Un bon brief réduit les devinettes.*

### Exercice 11 — Trouver le bon modèle (45 min, à refaire de temps en temps)
- Lis [Choisir son modèle](guide/03-choisir-son-modele.md).
- Lance les prompts de test du guide sur 2 ou 3 modèles différents, en repartant à chaque fois d'une archive propre, et remplis la grille.
- Déduis-en ta règle : quel modèle pour les retouches, les composants, les pages, les audits ?

👉 *Le plus puissant n'est pas toujours le meilleur choix. Et un bon cadrage (skills, outils) compte souvent autant que le modèle.*

### Exercice 12 — Écris ta première règle (20 min)
- Lis [Lâcher les crayons](guide/04-lacher-les-crayons.md).
- Repère dans tes essais précédents une chose que l'IA a mal faite, ou que tu as corrigée à la main.
- Tape `/nouvelle-regle` et décris le problème. Laisse l'IA proposer l'endroit et la formulation, discute-les, valide.
- Supprime le résultat fautif, ouvre une nouvelle conversation, refais la demande d'origine. L'erreur a-t-elle disparu ?

👉 *Une correction à la main sert une fois. Une règle sert toujours.*

### Exercice 13 — Écris ton propre skill (30 min)
C'est l'exercice le plus important : **tu passes de l'autre côté.**
- Crée `.github/skills/microcopy/SKILL.md` avec ta charte de rédaction d'interface (ton, longueur des libellés de boutons, messages d'erreur…). Copie la structure d'un skill existant : en-tête `name` / `description`, puis la méthode.
- Soigne la `description` : c'est elle qui décide quand le skill est chargé.
- Demande : *« Relis les textes de la page accueil. »* Est-ce que ton skill est utilisé ?

Autres idées : un skill `motion` (animations), `responsive` (règles de breakpoints), `illustration` (règles d'usage des visuels).

### Exercice 14 — Ta première commande (20 min)
- Lis [Tes commandes](guide/05-tes-commandes.md).
- Choisis une demande que tu as faite plusieurs fois pendant les exercices, et transforme-la en commande dans `.github/prompts/`. Tu peux demander à l'IA de l'écrire, puis la relire.
- Si tes tests de l'exercice 11 ont désigné un modèle pour ce type de demande, fixe-le dans l'en-tête (`model:`).

👉 *Règle → toujours appliquée. Skill → l'IA décide. Commande → c'est toi qui décides.*

### Exercice 15 — Depuis Figma (45 min)
- Lis [Depuis Figma](guide/06-depuis-figma.md) et installe l'extension Figma (et si possible le serveur MCP).
- Prends une frame simple d'un de tes fichiers (une carte, un formulaire).
- Fais d'abord le test naïf : *« Reproduis cette frame en HTML »*. Lance `npm run lint` : compte les erreurs.
- Puis `/depuis-figma` avec la même frame. Compare : table de correspondance, arbitrages, résultat.

👉 *Recopier une maquette, n'importe quel outil sait le faire. La traduire dans un design system, c'est là que tes règles font la différence.*

### Exercice 16 — Git, ton filet de sécurité (20 min)
*(À faire tôt si tu peux : il rend tous les autres exercices plus confortables.)*
- Lis [Git](guide/07-git.md), initialise le dépôt et fais le premier commit.
- Demande à l'IA une modification (par ex. un atome `tag`). Ouvre le panneau Source Control : quels fichiers a-t-elle touchés ? Clique sur l'un d'eux pour voir le diff.
- Fais **Discard All Changes** : tout est revenu comme avant.
- Refais la demande, et cette fois fais un commit avec un bon message.
- Crée une branche `essai-marque-verte`, demande `/theme` → « passe la marque en vert », regarde le résultat, puis reviens sur `main` : la marque est redevenue indigo.

👉 *Avec Git, tu peux laisser l'IA tout essayer : rien n'est irréversible.*

### 🎓 Projet final — Les mains dans les poches
Prends un écran que tu as déjà dessiné dans Figma. Objectif : l'obtenir ici avec `/depuis-figma`, **sans jamais modifier un fichier de `src/` ou `tokens/` toi-même**. Seulement des demandes, des règles et des commandes.
- Chaque écart → `/nouvelle-regle` ou `/memoriser`, jamais une retouche.
- Quand le résultat te convient : supprime la page, nouvelle conversation, même demande. Si tu obtiens à nouveau le bon résultat, ton système est prêt.
- Compte combien de règles il t'a fallu. C'est ce que tu as appris à transmettre à une IA.

---

## 5. Pourquoi l'IA se trompe (et comment réagir)

| Symptôme | Cause probable | Ce que tu peux faire |
|---|---|---|
| Elle utilise `var(--color-primary)` qui n'existe pas | Elle a « deviné » un nom courant | Le lint le signale ; rappelle-lui de lire `tokens/semantic.json` |
| Elle recrée un bouton au lieu de réutiliser `.btn` | Elle n'a pas lu `INVENTAIRE.md` | Le lint le bloque souvent ; sinon demande-lui « applique DECISION.md » |
| Elle refait un choix que tu avais déjà refusé | Ce n'était pas dans `MEMORY.md` | `/memoriser` la préférence |
| Tu retouches souvent les mêmes choses à la main | Une règle manque | `/nouvelle-regle`, puis régénère au lieu de retoucher |
| Elle ignore un skill | La `description` du skill ne correspond pas à ta demande | Reformule la demande ou améliore la `description` |
| Elle oublie des règles, se contredit ou refait une erreur déjà corrigée | La session est trop longue : le contexte est saturé | Note ce qui compte (`/memoriser`), commit, **nouvelle session** ([guide 8](guide/08-hygiene-ia.md)) |
| Elle part dans tous les sens sur une grosse demande | Trop de choses à la fois | Découpe : tokens, puis atomes, puis page. Demande-lui un plan d'abord |
| Résultat visuellement moyen | L'IA n'a **pas vu** le rendu, elle n'a lu que le code | Fais une capture, colle-la dans le chat et décris ce qui ne va pas |

---

## 6. Arborescence

```
kit-designer/
├── ANTISECHE.md                 ← l'agentique, le vocabulaire et les réflexes
├── AGENTS.md                    ← le « prompt système »
├── DECISION.md                  ← réutiliser → variante → nouveau
├── INVENTAIRE.md                ← GÉNÉRÉ : tout ce qui existe
├── MEMORY.md                    ← la mémoire du projet
├── README.md                    ← ce fichier
├── guide/                       ← rôle, prompter, modèles, crayons, commandes, Figma, Git, hygiène
├── index.html                   ← le catalogue (http://localhost:3000)
├── package.json                 ← la liste des commandes npm
├── tokens/
│   ├── primitives.json          ← le nuancier brut
│   └── semantic.json            ← les décisions de design
├── src/
│   ├── styles/
│   │   ├── tokens.css           ← GÉNÉRÉ, ne pas modifier
│   │   └── base.css             ← styles de base (body, titres)
│   ├── atoms/                   ← button, input, label, badge, avatar
│   ├── molecules/               ← form-field, search-bar
│   ├── organisms/               ← card, site-header
│   ├── templates/               ← page-standard
│   └── pages/                   ← accueil.html
├── scripts/                     ← les tools : tokens, inventaire, lint, contrastes, serveur
├── .github/
│   ├── instructions/            ← règles ciblées par dossier
│   ├── skills/                  ← tokens, atom, compose, page, audit, memoire, regles
│   ├── prompts/                 ← /nouvel-atome, /nouveau-composant, /nouvelle-page, /theme, /memoriser, /nouvelle-regle, /depuis-figma
│   └── agents/                  ← auditeur
└── .vscode/                     ← réglages, tâches (Terminal → Exécuter la tâche…)
```

---

## 7. Aller plus loin

- **Depuis Figma** : voir le [chapitre 6 du guide](guide/06-depuis-figma.md) et la commande `/depuis-figma`.
- **Voir avec les yeux de l'IA (MCP)** : MCP permet de brancher de nouveaux outils à l'IA. Par exemple, le serveur MCP *Playwright* lui permet d'ouvrir le catalogue dans un navigateur et de **voir** son rendu. Il se configure dans `.vscode/mcp.json` ; cherche « MCP » dans la documentation de Copilot.
- **Revenir vers Figma** : les tokens sont au format DTCG, le même que le plugin *Tokens Studio*. Tu peux donc importer `tokens/*.json` dans Figma, ou l'inverse.
- **Ces fichiers ne sont pas propres à Copilot** : `AGENTS.md` et les skills (`SKILL.md`) sont des formats ouverts, compris aussi par Claude Code, Cursor, Codex… Ce que tu apprends ici te servira avec n'importe quel outil.

> ⚠️ Les outils d'IA évoluent vite. Si un réglage ne marche pas comme décrit (nom d'un menu, skills non détectés…), vérifie que VS Code et l'extension Copilot sont à jour, et regarde les réglages `chat.*` dans `.vscode/settings.json`.
