---
agent: agent
description: Traduit une frame Figma en page ou composant du design system (pas une copie brute)
---
Maquette à traduire : **${input:figma:lien Figma de la frame (ou « capture » si tu en glisses une dans le chat)}**

Ce que c'est : ${input:quoi:ex. « page paramètres du compte » ou « carte de prix »}

Objectif : **traduire** cette maquette dans le design system existant, pas la recopier. Voir [guide/06-depuis-figma.md](../../guide/06-depuis-figma.md).

1. **Lire la maquette** : si un outil Figma (serveur MCP) est disponible, utilise-le pour récupérer la structure, les variables, les composants et les textes de la frame. Sinon, analyse la capture d'écran et dis-moi que les valeurs sont estimées.
2. **Construire la table de correspondance**, sans rien écrire dans `src/` :
   | Élément de la maquette | Composant / classe du design system | Tokens | Décision (✅ / 🔁 / 🆕) |
   en t'appuyant sur [INVENTAIRE.md](../../INVENTAIRE.md), [DECISION.md](../../DECISION.md) et [MEMORY.md](../../MEMORY.md).
   - Une variable Figma → le token sémantique correspondant.
   - Une valeur sans variable → le token le plus proche (indique l'écart), jamais la valeur brute.
   - Une instance de composant Figma → le composant existant équivalent.
   - Une icône → une icône de l'atome `icon` ; si elle manque, exporte-la en SVG (ou demande-moi l'export) dans `src/atoms/icon/svg/`, jamais de SVG collé en ligne.
3. **Lister les écarts à arbitrer** (valeurs sans token proche, composants sans équivalent, différences avec les règles de MEMORY.md) et **attendre mes réponses**.
4. Après validation : créer ce qui manque (skills `tokens`, `atom`, `compose`), puis la page ou le composant (skill `page`). Jamais de valeur en dur.
5. Lancer `npm run check` jusqu'à zéro erreur.
6. Noter mes arbitrages dans MEMORY.md (skill `memoire`), et me lister les différences visibles restantes entre la maquette et le résultat.
