---
name: memoire
description: Mettre à jour la mémoire du projet (MEMORY.md) — à utiliser à la fin de toute tâche qui a créé ou modifié un composant, une variante ou un token, quand une décision de design a été prise ou arbitrée, quand l'utilisateur exprime une préférence (« je préfère », « toujours », « jamais », « on évite ») ou corrige l'IA, ou quand on demande de « retenir », « noter », « se souvenir ».
---
# Skill : entretenir la mémoire du projet

L'IA repart de zéro à chaque conversation. [MEMORY.md](../../../MEMORY.md) est la seule chose qui fait le lien entre les sessions : **ce qui n'y est pas écrit sera oublié.** Mais une mémoire trop longue ou périmée induit en erreur. Il faut donc la tenir **courte, juste et à jour**.

## Quand écrire

| Situation | Section | Exemple |
|---|---|---|
| L'utilisateur exprime une préférence ou une règle | Préférences de l'équipe | « On évite les ombres, je préfère des bordures » |
| L'utilisateur corrige un choix de l'IA | Préférences **ou** Décisions | « Non, les badges ne doivent jamais être en majuscules » |
| Création d'un composant, d'une variante, d'un token | Journal des composants (+ Décisions si arbitrage) | `btn--danger` créé pour la suppression |
| Arbitrage entre deux options (réutiliser vs varier, etc.) | Décisions de design | « Carte membre = réutilisation de `card`, pas de variante » |
| Erreur non évidente rencontrée et résolue | Leçons et pièges | « Le focus de l'input était invisible sur fond `subtle` » |

## Quand NE PAS écrire

- Ce qui se lit déjà ailleurs : liste des composants et classes (→ `INVENTAIRE.md`), règles générales (→ `AGENTS.md`, `DECISION.md`), valeurs des tokens (→ `tokens/*.json`).
- Le détail de ce qui a été fait (fichiers modifiés, étapes) : c'est le rôle du résumé de fin de tâche et des messages de commit, pas de la mémoire.
- Les choses temporaires ou propres à une seule conversation (« on teste un rouge plus vif »).
- Les suppositions : seulement ce qui a été **décidé** ou **dit** par l'utilisateur.

## Comment écrire

1. **Relire tout MEMORY.md avant d'écrire.**
2. **Une info existe déjà ?** → la **mettre à jour** à sa place (nouvelle date), ne pas créer de doublon.
3. **Une info est contredite** par la nouvelle décision ? → **la remplacer** (et non ajouter une seconde ligne contradictoire). Si le changement est important, garder une trace courte : « *Remplace la décision du 2026-12-06 (ombres).* »
4. **Format** :
   - Décision : `- **AAAA-MM-JJ** — <la décision>. *Pourquoi :* <la raison>.` La raison est obligatoire : sans elle, la décision ne pourra pas être réévaluée plus tard.
   - Préférence : une ligne, formulée comme une règle (« Pas d'ombre sur les cartes : bordure `--color-border-default` »).
   - Journal : une ligne de tableau `| date | composant | 🆕/🔁/✅ | raison courte |`.
   - **Dates absolues** (2026-12-06), jamais « hier » ou « la semaine dernière ».
5. **Rester sous le budget** : MEMORY.md est relu avant **chaque** tâche. `npm run budget` échoue au-delà de 700 mots ou de 15 lignes de journal. Pour compacter :
   - déplacer les lignes les plus anciennes du journal dans `MEMORY-ARCHIVE.md` (le créer au besoin ; il n'est **pas** relu à chaque tâche) ;
   - fusionner les décisions qui se recoupent, retirer celles qui sont devenues évidentes dans le code ou l'inventaire ;
   - ne jamais supprimer une préférence ou une décision encore valable : la reformuler plus court.
6. **Dire à l'utilisateur ce qui a été noté**, en fin de réponse : « 📝 Noté dans MEMORY.md : … ». Il doit pouvoir corriger.

## Utiliser la mémoire

Au début d'une tâche, les **préférences** et **décisions** de MEMORY.md priment sur les choix par défaut de l'IA. Si une demande contredit la mémoire (« mets une ombre » alors qu'on a noté « pas d'ombre »), **le signaler** et demander laquelle des deux fait foi, puis mettre à jour la mémoire selon la réponse.
