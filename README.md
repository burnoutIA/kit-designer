# Kit IA × Design system

Un design system complet (tokens → atomes → molécules → organismes → templates → pages) **sans Figma**, piloté par une IA (GitHub Copilot) dans VS Code.

Le but n'est pas d'apprendre à coder. Le but est de **voir l'envers du décor** : ce qu'une IA lit, quels outils elle utilise, comment on la cadre, et pourquoi elle se trompe parfois.

## Installation (une seule fois, 15 min)

1. Installer **[VS Code](https://code.visualstudio.com/)** et **[Node.js](https://nodejs.org/)** (version LTS). Aucun autre paquet à installer.
2. Dans VS Code, installer les extensions **GitHub Copilot** et **GitHub Copilot Chat**, puis se connecter avec son compte GitHub. L'offre gratuite suffit pour démarrer, avec un nombre de crédits limité.
3. `Fichier → Ouvrir le dossier…` → le dossier du kit (celui qui contient ce README).
4. Ouvrir le chat Copilot (`Ctrl+Alt+I` / `Cmd+Ctrl+I`) et choisir le mode **Agent** en bas du chat.
5. Taper **`/catalogue`**. L'IA lance le catalogue et te donne les liens (accepte quand elle demande à lancer une commande).

Tu n'auras jamais besoin du terminal : tout passe par le chat.

## Par où commencer

| | Quoi | Où |
|---|---|---|
| 1 | **Le cours** : slides, exercices et QCM (environ 4 h, à étaler) | http://localhost:3000/cours/ |
| 2 | **La documentation** : tous les détails, à consulter au besoin | http://localhost:3000/docs/ |
| 3 | **L'antisèche** : le vocabulaire et les réflexes sur une page | [ANTISECHE.md](ANTISECHE.md) (aussi dans la documentation) |
| 4 | **Le catalogue** : tokens, composants, pages | http://localhost:3000 |

Une fois `/catalogue` lancé au moins une fois, le cours et la doc s'ouvrent aussi d'un double-clic sur `cours/index.html` et `docs/index.html`.

## Ce que contient le kit

### Pour toi

| Fichier | Rôle |
|---|---|
| `README.md` | Cette page |
| [`cours/cours.md`](cours/cours.md) | Le texte du cours, transformé en slides dans `cours/index.html` |
| [`guide/`](guide/) | La documentation, un fichier par chapitre, transformée en `docs/index.html` |
| [`ANTISECHE.md`](ANTISECHE.md) | Le vocabulaire de l'IA et les réflexes |
| `index.html` | Le catalogue du design system |

Les chapitres de la documentation :

| Chapitre | En une phrase |
|---|---|
| [0. Le kit](guide/00-le-kit.md) | Figma ↔ ici, les outils, quand l'IA se trompe, l'arborescence |
| [1. Ton rôle](guide/01-ton-role.md) | Ton HTML est une maquette ; ta revue porte sur l'intention, pas sur la technique |
| [2. Bien prompter](guide/02-bien-prompter.md) | Un bon prompt, c'est un bon brief |
| [3. Choisir son modèle](guide/03-choisir-son-modele.md) | Le moins cher qui réussit de façon fiable, et ça se teste |
| [4. Lâcher les crayons](guide/04-lacher-les-crayons.md) | Ne pas retoucher le résultat : corriger la règle, régénérer |
| [5. Tes commandes](guide/05-tes-commandes.md) | Une demande répétée devient une commande `/…` |
| [6. Depuis Figma](guide/06-depuis-figma.md) | Traduire une maquette dans le design system, pas la recopier |
| [7. Git](guide/07-git.md) | L'historique des versions, ton filet de sécurité |
| [8. Hygiène IA](guide/08-hygiene-ia.md) | Une session, un sujet ; au-delà de 50 % du contexte, nouvelle session |

### Pour l'IA

| Fichier | Rôle |
|---|---|
| [`AGENTS.md`](AGENTS.md) | Le prompt système du projet, lu à chaque conversation |
| [`DECISION.md`](DECISION.md) | Comment décider : réutiliser → variante → nouveau |
| [`MEMORY.md`](MEMORY.md) | Les décisions et préférences de l'équipe |
| `INVENTAIRE.md` | Tout ce qui existe (généré) |
| [`.github/instructions/`](.github/instructions/) | Règles ciblées : composants, tokens |
| [`.github/skills/`](.github/skills/) | Savoir-faire : `tokens`, `atom`, `compose`, `page`, `audit`, `memoire`, `regles` |
| [`.github/prompts/`](.github/prompts/) | Les commandes du chat (voir ci-dessous) |
| [`.github/agents/`](.github/agents/) | L'agent `auditeur` |
| [`.vscode/`](.vscode/) | Réglages de Copilot, extensions conseillées (dont Figma), tâches |

### Le design system

| Dossier | Rôle |
|---|---|
| [`tokens/`](tokens/) | Les tokens au format DTCG : primitives, sémantiques, thèmes |
| [`src/styles/`](src/styles/) | `base.css` (et `tokens.css`, généré) |
| [`src/atoms/`](src/atoms/) … [`src/templates/`](src/templates/) | Les composants : un dossier = un `.css` + un `.html` d'exemples |
| [`src/atoms/icon/svg/`](src/atoms/icon/svg/) | Dépose ici les icônes exportées de Figma |
| [`src/pages/`](src/pages/) | Les écrans complets |

### Les commandes du chat

| Commande | Ce qu'elle fait |
|---|---|
| `/catalogue` | Ouvre le catalogue, le cours et la documentation |
| `/verifier` | Vérifie tout le design system et explique les problèmes en langage de designer |
| `/nouvel-atome` · `/nouveau-composant` · `/nouvelle-page` | Crée un composant ou une page, en réutilisant l'existant |
| `/theme` | Change la marque ou crée un thème (sombre, autre client…) |
| `/depuis-figma` | Traduit une maquette Figma dans le design system |
| `/memoriser` | Note une préférence ou une décision dans la mémoire |
| `/nouvelle-regle` | Transforme une correction en règle durable |

### En coulisses

Les commandes du chat font lancer à l'IA des outils (les « tools ») : des scripts dans [`scripts/`](scripts/), déclarés dans `package.json` (`npm start`, `npm run check`…). Tu n'as pas à les taper.

Les fichiers générés (`tokens.css`, `INVENTAIRE.md`, `icon.html`, `docs/index.html`, `cours/index.html`…) ne sont pas dans Git : ils sont recréés automatiquement. **On modifie toujours le `.md`, jamais le HTML généré.**

## Liens utiles

- [GitHub Copilot dans VS Code](https://code.visualstudio.com/docs/copilot/overview)
- [Le format de tokens DTCG](https://www.designtokens.org/)
- [Atomic Design, de Brad Frost](https://atomicdesign.bradfrost.com/)
