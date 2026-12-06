# 6. Partir d'une maquette Figma

Tu n'as pas à abandonner Figma : tu peux **brancher Figma sur VS Code** pour que l'IA lise tes maquettes et les reproduise en HTML. C'est le pont entre tes deux mondes.

## Les deux outils

| Outil | Ce qu'il fait | Pour qui |
|---|---|---|
| **Extension « Figma for VS Code »** | Ouvre tes fichiers Figma dans VS Code, en mode Dev : inspection des calques, mesures, variables, commentaires | **Toi** : voir la maquette à côté du code |
| **Serveur MCP Figma** | Donne à l'IA un accès direct à une frame : mise en page, variables, composants utilisés, textes | **L'IA** : elle « lit » la maquette au lieu de la deviner à partir d'une capture |

Le serveur MCP est le plus puissant : c'est un **tool** de plus pour l'IA, comme `npm run check`, mais branché sur Figma.

## Installation (à vérifier dans la doc Figma, ça évolue vite)

1. **Extension** : dans VS Code, onglet Extensions → chercher « Figma » → installer l'extension officielle (éditeur : Figma). Elle est recommandée par ce projet, VS Code te la proposera.
2. **Serveur MCP** : Figma en propose un, qui fonctionne soit via l'application Figma desktop (à activer dans les préférences, section Dev Mode), soit en ligne avec une connexion à ton compte. Dans VS Code : palette de commandes (`Ctrl+Shift+P` / `Cmd+Shift+P`) → **« MCP: Add Server »** → suivre les indications de la documentation Figma. La configuration est enregistrée dans `.vscode/mcp.json`.
3. Selon ton abonnement Figma, l'accès au mode Dev et au serveur MCP peut demander un siège payant.

## Le piège : « reproduire » n'est pas « intégrer au design system »

Si tu demandes simplement « reproduis cette frame en HTML », l'IA va recopier la maquette **telle quelle** : `#4F46E5`, `padding: 18px`, des `div` partout, un nouveau bouton au lieu de `.btn`. Le résultat ressemble à la maquette… mais il **ignore tout ton design system**, et le lint va le refuser en bloc.

Ce qu'on veut, c'est une **traduction** :

| Dans la maquette Figma | Doit devenir |
|---|---|
| Une variable Figma (`brand/600`, `spacing/16`) | Le token correspondant (`--color-action-primary-background`, `--space-inset-md`) |
| Une valeur sans variable (`#4F46E5`, `18px`) | Le token **le plus proche**, ou une question : « nouveau token ou valeur existante ? » |
| Une instance de composant Figma (Button / Primary) | Le composant de `INVENTAIRE.md` (`.btn.btn--primary`) |
| Un composant Figma sans équivalent ici | Une décision `DECISION.md` : variante ou nouveau composant |
| Un auto-layout | Une mise en page qui utilise les tokens d'espacement |

C'est exactement ce que fait la commande **`/depuis-figma`**.

## Les icônes : dépose, c'est tout

Les icônes ne se recopient pas à la main : elles ont leur propre circuit.
1. Dans Figma, sélectionne l'icône → *Export* → **SVG**.
2. Dépose le fichier dans `src/atoms/icon/svg/` (le nom Figma, même « Icon=Arrow Right.svg », est accepté).
3. Rien d'autre à faire si le catalogue tourne (sinon, `/verifier`) : le fichier est **renommé** (`arrow-right.svg`), **nettoyé** (taille fixe, styles et métadonnées retirés) et ses couleurs passent en `currentColor` : l'icône prendra la couleur du texte autour. Elle apparaît dans le catalogue, prête à être utilisée.

Si ton icône avait plusieurs couleurs, l'outil te prévient : elle devient monochrome. C'est voulu, une icône d'interface suit la couleur de son texte.

## Ce qui rend la traduction meilleure : ta maquette

Plus ta maquette est **rigoureuse**, plus le résultat est fidèle :
- **Variables partout**, avec des noms proches de tes tokens (`color/text/muted` ↔ `--color-text-muted`). Les tokens sont au format DTCG : avec un plugin comme Tokens Studio, Figma et le code peuvent même partager **les mêmes fichiers**.
- **Composants et variantes** nommés comme dans ton design system (`Button` / `variant=primary`, `size=sm`).
- **Auto-layout** plutôt que du positionnement libre.
- **Calques nommés** (« Carte projet », pas « Frame 1247 »), **icônes en composants** nommés (`Icon/Search`).

Autrement dit : l'hygiène Figma que tu connais déjà devient directement **de la qualité de code**.

## La méthode

1. Dans Figma, sélectionne une frame et copie son lien (clic droit → *Copy link to selection*).
2. Dans le chat (mode Agent) : `/depuis-figma` → colle le lien.
3. L'IA lit la frame et te rend d'abord une **table de correspondance** : chaque élément de la maquette, le composant et les tokens du design system qu'elle va utiliser, et les écarts.
4. **Tu arbitres les écarts** (c'est ton rôle de designer) : « ce gris-là, c'est `text-muted` », « cette carte, c'est une variante de `card` ».
5. Elle construit la page, lance `npm run check`, et note tes arbitrages dans `MEMORY.md`.
6. Compare la page et la maquette côte à côte. Les écarts → `/nouvelle-regle` (voir [Lâcher les crayons](04-lacher-les-crayons.md)), pas de retouche à la main.

> 💡 Sans le serveur MCP, la commande marche aussi avec une **capture d'écran** glissée dans le chat. Elle sera moins précise : l'IA devine les valeurs au lieu de les lire.
