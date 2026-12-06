# 1. Ton rôle : produire du HTML ne fait pas de toi un dev front

C'est le piège n°1, et il est sournois : tu vas voir du code, le lancer, le modifier, et il va fonctionner. Il est tentant d'en conclure que tu es devenu intégrateur. **Ce n'est pas le cas, et ce n'est pas le but.**

## Ce qui ne change pas

Dans Figma, tu produis **déjà du code**, même si tu ne le vois pas :
- **Figma Make** génère du React. Tu « codes » déjà une application en décrivant ce que tu veux à une IA.
- Derrière tes calques classiques, il y a une **description structurée** (composants, variantes, variables, auto-layout qui fonctionne comme une grille CSS) que le **mode Dev** traduit en CSS pour les développeurs.

Pourtant, personne ne dit qu'un designer sur Figma est développeur front. Ici, tu produis du HTML/CSS. **Il a exactement le même statut que ta maquette Figma ou ton prototype Make** : il montre l'intention, il sert de référence, il permet de tester et de convaincre. Il n'est pas mis en production tel quel.

La seule différence : ici, le code est **visible**. C'est tout l'intérêt du kit, car tu vois l'envers du décor. Mais le voir ne change pas ton métier.

> Ta maquette Figma n'était pas « le site ». Ta maquette HTML non plus.

## Ce qui distingue ton rôle de celui d'un intégrateur ou d'un dev front

| | Designer (toi) | Intégrateur / dev front |
|---|---|---|
| **Produit** | L'intention : à quoi ça ressemble, comment ça se comporte, pourquoi | Le code qui part en production |
| **Qualité du code** | Pas ton sujet : il n'est pas réutilisé tel quel | Son métier : lisible, maintenable, performant, testé |
| **Accessibilité visible** : contrastes, tailles de cible, états, focus visible, hiérarchie, information jamais portée par la couleur seule | ✅ **Ta responsabilité**, comme dans Figma | Il l'applique |
| **Accessibilité dans le code** : balisage sémantique, ARIA, conformité RGAA/WCAG du code, lecteurs d'écran | ❌ Pas ton sujet. L'IA s'en occupe, mais **ça devra être vérifié par un dev ou un auditeur** | ✅ Sa responsabilité |
| **Normes W3C, compatibilité navigateurs, performance, sécurité** | ❌ Pas ton sujet | ✅ Sa responsabilité |
| **Design system** : tokens, cohérence, variantes, nommage | ✅ **Les décisions** : c'est le cœur de ce kit | ✅ **La fiabilité** : il relit, nettoie et rend les composants utilisables en production |

## Un design system, deux métiers qui se rapprochent

Ton design system en HTML est **déjà un vrai design system** : les mêmes tokens, composants et variantes que ce qui sera livré. Mais son code, écrit par une IA et relu par personne, **n'est pas fiable** en l'état.

C'est là que l'intégrateur (ou le dev front) entre en jeu, et plus tôt qu'avant :
- **Avant** : tu livrais une maquette Figma, il la **retraduisait** en code. Deux design systems, qui finissaient par diverger.
- **Maintenant** : vous pouvez travailler sur **le même**. Toi, tu décides (tokens, variantes, états) ; lui, il rend le code propre, accessible et réutilisable, **sans changer tes décisions**.

Jusqu'où aller ensemble ? La question est ouverte, et se tranche en équipe :
- l'intégrateur reprend tes composants et les fiabilise dans le même dépôt ;
- ou il s'en sert comme référence et garde son propre code, en partageant au moins les tokens.

Dans les deux cas, vous parlez du **même fichier**. Et ce qu'il corrige peut devenir une règle pour l'IA (`/nouvelle-regle`) : la génération suivante sera plus propre, et son travail de relecture plus léger.

> Ton travail ne devient pas du code de production. Mais il peut en devenir **la base**, si un intégrateur le reprend.

## « L'IA fait des choses que je ne sais pas vérifier » : c'est normal

L'IA va écrire des `aria-describedby`, des `role="search"`, des `:focus-visible`. Tu ne sauras pas dire si c'est juste. **Ce n'est pas un problème : c'était déjà le cas avant.** Sous Figma, tu ne vérifiais pas non plus le code du dev. Tu vérifiais que le résultat **correspondait à l'intention**.

Ta revue porte donc sur ce que tu sais juger :
- **Est-ce que ça ressemble à ce que je voulais ?** (regarde le catalogue)
- **Est-ce cohérent avec le design system ?** (`/verifier` le contrôle pour toi)
- **Est-ce que les états sont tous là ?** (survol, focus, erreur, désactivé, vide, chargement…)
- **Est-ce que les décisions sont tracées ?** (`MEMORY.md`)

Ce que tu ne sais pas juger, tu le **signales** au lieu de le valider : « code produit par IA, non revu techniquement ».

## Les deux pièges à éviter

1. **Croire que le HTML est livrable en production.** Il *a l'air* fini, et c'est justement le danger : un client ou un chef de projet pourrait vouloir « le mettre en ligne tel quel ». Présente-le toujours comme une **maquette interactive**.
2. **Passer ton temps sur le code au lieu du design.** Si tu te retrouves à débattre avec l'IA sur une syntaxe CSS, tu n'es plus dans ton rôle. Reformule en intention (« les cartes doivent s'empiler sur mobile ») et laisse-la gérer la technique.

## Ce que ce kit te fait gagner (et qui reste à toi)

- **Les tokens** (`tokens/*.json`, au format standard DTCG) : les devs peuvent les **réutiliser directement**, sans relecture. C'est ta décision de design, sous une forme qu'ils utilisent sans traduction.
- **Les composants** : une base que l'intégrateur peut fiabiliser, au lieu de tout recoder à partir d'une image.
- **L'inventaire et le catalogue** : la documentation vivante de ta librairie.
- **La maquette qui se comporte vraiment** : survols, focus, responsive. Plus convaincante qu'un prototype Figma, et plus proche de ce qui sera livré.
- **La compréhension** de ce que ton dev reçoit, de ce qui est facile ou coûteux pour lui. Ça rend vos échanges meilleurs, sans faire son travail.
