# Antisèche IA

> Pour la lire mise en forme dans VS Code : `Ctrl+Shift+V` (Mac : `Cmd+Shift+V`).

## L'agentique : le fil rouge de tout le kit

**IA conversationnelle** : tu poses une question, elle répond du texte, et c'est toi qui fais le reste (copier, coller, tester).
**IA agentique** : tu donnes un **objectif**, elle enchaîne **seule** les étapes pour l'atteindre, en boucle :

```
   Lire ──► Planifier ──► Agir ──► Vérifier ──┐
    ▲                                         │  erreur ? on recommence
    └─────────────────────────────────────────┘
                                              │  objectif atteint ?
                                              ▼
                                       Rendre compte
```

| Étape | Ce que fait l'agent | Avec quoi, dans ce kit |
|---|---|---|
| **Lire** | Comprendre la demande et la situation | `AGENTS.md`, `INVENTAIRE.md`, `MEMORY.md`, skills, fichiers du projet |
| **Planifier** | Décider quoi faire, dans quel ordre | `DECISION.md`, « propose-moi d'abord un plan » |
| **Agir** | Modifier des fichiers, lancer des commandes, interroger Figma | Les **tools** et le **MCP** |
| **Vérifier** | Contrôler son propre travail, lire les erreurs, se corriger | La vérification (`/verifier`, ou l'IA d'elle-même) |
| **Rendre compte** | Expliquer ce qui a été fait et décidé | Le résumé de fin, `MEMORY.md`, le diff Git |

**Les trois niveaux d'autonomie dans Copilot** : *Ask* (répond seulement) → *Edit* (modifie les fichiers que tu désignes) → **Agent** (lit, agit et vérifie en boucle, sur tout le projet).

### Ce que ça change pour toi : tu ne pilotes plus, tu **cadres**

Tu ne fais plus chaque étape toi-même : tu prépares le terrain pour qu'un agent les fasse bien. **Chaque pièce de ce kit est une partie de ce cadrage :**

| Tu fournis… | …sous forme de |
|---|---|
| Un objectif | Un prompt ou une commande |
| Des règles | `AGENTS.md`, `DECISION.md`, instructions ciblées |
| Une mémoire | `MEMORY.md` |
| Des savoir-faire | Les skills |
| Des outils | Les tools (scripts), le MCP |
| Des limites | Les permissions |
| Des contrôles | Le lint, les contrastes, Git |

### Plus d'autonomie, plus de vigilance

Un agent peut enchaîner dix actions. S'il part sur une mauvaise piste, l'erreur se propage à toutes les suivantes. D'où les réflexes : **plan d'abord**, **commit avant**, **permissions** lues avant d'accepter, **sessions courtes**, et **des outils qui vérifient** à sa place et à la tienne.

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
| **Agent** | Une IA qui ne fait pas que répondre : elle **agit** (lit, écrit, lance des outils) et **vérifie**, en boucle. Voir « L'agentique » en haut de page | Le mode **Agent** du chat (les modes *Ask* et *Edit* n'agissent pas) |
| **Tool** (outil) | Une action que l'IA peut déclencher : lire un fichier, lancer une commande, interroger Figma… | `npm run check`, `npm start`, les scripts de `scripts/` |
| **MCP** | Une prise standard pour brancher de nouveaux outils à l'IA | Le serveur MCP Figma → [guide 6](guide/06-depuis-figma.md) |
| **Permissions** | Ce que l'IA a le droit de faire sans te demander | Copilot demande avant de lancer certaines commandes : **lis avant d'accepter** |
| **Lint** | Un outil qui vérifie automatiquement le respect des règles | Dans `/verifier` : valeurs en dur, tokens et classes inventés |

## Les 11 réflexes

1. **Tu cadres, l'agent exécute** : objectif, règles, outils, contrôles.
2. **Une session = un sujet.** Au-delà de 50 % du contexte → nouvelle session.
3. **Un prompt = un brief** : besoin, contexte, contraintes, livrable.
4. **Plan d'abord** pour toute grosse demande.
5. **Commit avant**, diff après ([Git](guide/07-git.md)).
6. **Ne retouche pas : corrige la règle**, puis régénère.
7. **Ce qui doit durer va dans un fichier** (`/memoriser`, `/nouvelle-regle`).
8. **Le moins cher qui réussit** : teste les modèles par type de demande.
9. **Réutiliser → variante → nouveau** ([DECISION.md](DECISION.md)).
10. **Tu juges l'intention, l'IA gère la technique** ([ton rôle](guide/01-ton-role.md)).
11. **Rien de confidentiel dans le chat.**
