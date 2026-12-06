# Le kit en un coup d'œil

Un design system complet (tokens → atomes → molécules → organismes → templates → pages) piloté par une IA (GitHub Copilot) dans VS Code. Le but n'est pas d'apprendre à coder, mais de **voir l'envers du décor** : ce qu'une IA lit, quels outils elle utilise, comment on la cadre, et pourquoi elle se trompe parfois.

## Figma ↔ ici

| Dans Figma | Ici |
|---|---|
| Variables (collections Primitives / Semantic) | `tokens/primitives.json` / `tokens/semantic.json` (format **DTCG**, comme Tokens Studio) |
| Modes de variables (Light / Dark) | `tokens/theme-<nom>.json` |
| Composant principal | un dossier dans `src/atoms/`, `src/molecules/`… : un `.css` (le style) et un `.html` (les exemples) |
| Variantes | les classes `--variante` (`.btn--primary`, `.btn--sm`) |
| Instance | le même HTML recopié dans une page |
| Bibliothèque d'icônes | `src/atoms/icon/svg/` : dépose les SVG exportés, ils sont nettoyés automatiquement |
| Panneau *Assets* | [INVENTAIRE.md](../INVENTAIRE.md) (généré) et le catalogue http://localhost:3000 |
| Frame d'écran | `src/pages/*.html` |
| Instance détachée, couleur hors variable | une valeur en dur (`#ff0000`, `12px`) : le lint la refuse |

## Les outils (les « tools »)

**L'IA se trompe, les outils la rattrapent** : elle lance `npm run check`, lit les erreurs, se corrige. C'est ce qui en fait un agent ([antisèche](../ANTISECHE.md)).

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

## Quand l'IA se trompe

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

## Arborescence

```
kit-designer/
├── AGENTS.md  DECISION.md  MEMORY.md   ← ce que l'IA relit à chaque tâche (+ INVENTAIRE.md, généré)
├── README.md  ANTISECHE.md             ← pour toi
├── cours/      cours.md                ← le cours (→ cours/index.html, généré)
├── guide/      00 … 08                 ← la documentation (→ docs/index.html, généré)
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

## Encore plus loin

- **Faire voir le rendu à l'IA** : le serveur MCP *Playwright* lui permet d'ouvrir le catalogue dans un navigateur et de le regarder. Il se configure dans `.vscode/mcp.json` (voir la documentation MCP de Copilot).
- **Partager les tokens avec Figma** : le format DTCG est celui du plugin *Tokens Studio*.
- **Ces fichiers ne sont pas propres à Copilot** : `AGENTS.md` et les skills sont des formats ouverts, compris aussi par Claude Code, Cursor, Codex…

> ⚠️ Les outils d'IA évoluent vite. Si un réglage ne marche pas comme décrit, vérifie que VS Code et Copilot sont à jour, et regarde les réglages `chat.*` dans `.vscode/settings.json`.
