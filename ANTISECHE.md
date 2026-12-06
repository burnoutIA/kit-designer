# Antisèche IA

> Pour la lire mise en forme dans VS Code : `Ctrl+Shift+V` (Mac : `Cmd+Shift+V`).

## Les bases

| Terme | C'est quoi | Ici / dans Copilot |
|---|---|---|
| **Modèle** | Le « cerveau » de l'IA (GPT, Claude, Gemini…, en plusieurs versions). Ils diffèrent en qualité, vitesse et prix | Menu de sélection dans le chat. Choisir le moins cher qui réussit → [guide 3](guide/03-choisir-son-modele.md) |
| **Token** | Un morceau de mot. C'est l'unité de ce que l'IA lit et écrit | Plus il y a de tokens, plus c'est lent et cher |
| **Crédit** | L'unité de facturation de Copilot. Une demande consomme plus ou moins de crédits selon le modèle | Quota selon ton abonnement |
| **Raisonnement** | Certains modèles « réfléchissent » avant de répondre : ils décomposent le problème | Plus fiable sur les tâches complexes (page, audit), mais plus lent et plus cher. Inutile pour une retouche |
| **Hallucination** | L'IA invente avec aplomb : un token, une classe, une info | Le lint attrape les tokens et classes inventés |

## La conversation

| Terme | C'est quoi | Ici / dans Copilot |
|---|---|---|
| **Session** | Une conversation. L'IA ne se souvient de rien d'une session à l'autre | Le `+` en haut du chat ouvre une nouvelle session |
| **Contexte** | Tout ce que l'IA a « sous les yeux » dans la session : messages, fichiers lus, résultats d'outils | Relu en entier à chaque message |
| **Fenêtre de contexte** | La taille maximale du contexte | **Au-delà de 50 % → nouvelle session** → [guide 8](guide/08-hygiene-ia.md) |
| **Compactage** | Quand le contexte est plein, l'outil résume le début de la conversation pour faire de la place. Des détails se perdent | Signe qu'il est temps de changer de session |
| **Run** | Une exécution complète de l'agent : de ta demande à sa réponse finale, avec toutes les étapes entre les deux | Un run peut lire 10 fichiers, en modifier 5 et lancer 3 commandes |

## Ce que l'IA lit

| Terme | C'est quoi | Qui le déclenche | Ici |
|---|---|---|---|
| **Prompt** | Ta demande | Toi | Le message dans le chat → [guide 2](guide/02-bien-prompter.md) |
| **Prompt système** | Les instructions de fond, envoyées avant ta demande | Automatique, **toujours** | [`AGENTS.md`](AGENTS.md) |
| **Instructions ciblées** | Règles qui ne s'appliquent qu'à certains fichiers | Automatique, selon les fichiers touchés | `.github/instructions/` |
| **Skill** | Un savoir-faire (méthode, modèles, checklist) | **L'IA**, si ta demande correspond à sa description | `.github/skills/` |
| **Commande** | Un prompt tout prêt, avec des questions à remplir | **Toi**, en tapant `/nom` | `.github/prompts/` → [guide 5](guide/05-tes-commandes.md) |
| **Agent personnalisé** | Un rôle (consignes + outils autorisés) | Toi, dans le menu des agents | `.github/agents/` (l'auditeur) |
| **Mémoire** | Ce qui doit survivre d'une session à l'autre | L'IA le relit à chaque tâche | [`MEMORY.md`](MEMORY.md), `/memoriser` |
| **Règle** | Une consigne durable, écrite dans l'un des fichiers ci-dessus | — | `/nouvelle-regle` → [guide 4](guide/04-lacher-les-crayons.md) |

## Ce que l'IA fait

| Terme | C'est quoi | Ici / dans Copilot |
|---|---|---|
| **Agent** | Une IA qui ne fait pas que répondre : elle **agit** (lit, écrit, lance des outils) et **vérifie**, en boucle | Le mode **Agent** du chat (les modes *Ask* et *Edit* n'agissent pas) |
| **Tool** (outil) | Une action que l'IA peut déclencher : lire un fichier, lancer une commande, interroger Figma… | `npm run check`, `npm start`, les scripts de `scripts/` |
| **MCP** | Une prise standard pour brancher de nouveaux outils à l'IA | Le serveur MCP Figma → [guide 6](guide/06-depuis-figma.md) |
| **Permissions** | Ce que l'IA a le droit de faire sans te demander | Copilot demande avant de lancer certaines commandes : **lis avant d'accepter** |
| **Lint** | Un outil qui vérifie automatiquement le respect des règles | `npm run lint` : valeurs en dur, tokens et classes inventés |

## Les 10 réflexes

1. **Une session = un sujet.** Au-delà de 50 % du contexte → nouvelle session.
2. **Un prompt = un brief** : besoin, contexte, contraintes, livrable.
3. **Plan d'abord** pour toute grosse demande.
4. **Commit avant**, diff après ([Git](guide/07-git.md)).
5. **Ne retouche pas : corrige la règle**, puis régénère.
6. **Ce qui doit durer va dans un fichier** (`/memoriser`, `/nouvelle-regle`).
7. **Le moins cher qui réussit** : teste les modèles par type de demande.
8. **Réutiliser → variante → nouveau** ([DECISION.md](DECISION.md)).
9. **Tu juges l'intention, l'IA gère la technique** ([ton rôle](guide/01-ton-role.md)).
10. **Rien de confidentiel dans le chat.**
