# 7. Petite initiation à Git

Maintenant que ton design vit dans des fichiers, il te faut un **historique des versions**. C'est Git. Bonne nouvelle : tu connais déjà le principe, Figma fait la même chose.

## Tu connais déjà Git (sans le savoir)

| Dans Figma | Dans Git | En clair |
|---|---|---|
| Historique des versions | **Historique** (*log*) | La liste de toutes les versions enregistrées |
| « Ajouter au historique » (version nommée) | **Commit** | Une version enregistrée, avec un message qui dit ce qui a changé |
| Comparer deux versions | **Diff** | Voir exactement ce qui a changé, ligne par ligne |
| Restaurer une version | **Revert** / **Discard** | Revenir en arrière |
| Branche | **Branche** (*branch*) | Une copie de travail pour explorer sans toucher à la version principale |
| Fusionner une branche | **Merge** | Ramener le travail d'une branche dans la version principale |
| Demander une revue de branche | **Pull request** (sur GitHub) | Proposer ses changements, qu'un collègue les relise avant fusion |
| Le fichier dans le cloud Figma | **GitHub** | Le stockage en ligne, partagé avec l'équipe |

## Pourquoi c'est indispensable avec une IA

- **Filet de sécurité** : l'IA peut modifier dix fichiers en une demande. Si le résultat ne te plaît pas, tu reviens en arrière en un clic.
- **Voir ce qu'elle a vraiment fait** : le diff montre chaque fichier touché. Pas besoin de comprendre chaque ligne ([ton rôle](01-ton-role.md)) : tu vois *quels* fichiers ont changé, et tu repères vite si elle a touché quelque chose d'inattendu.
- **Tester tes règles proprement** ([lâcher les crayons](04-lacher-les-crayons.md), [choisir son modèle](03-choisir-son-modele.md)) : tu annules, tu relances, et tu repars toujours du même état.
- **Raconter l'histoire du design system** : les messages de commit, c'est le journal de tes décisions.

## Mise en route (une seule fois)

1. **Installer Git** : sur Mac, VS Code te le proposera (outils Xcode) ; sur Windows, télécharge-le sur [git-scm.com](https://git-scm.com). Redémarre VS Code ensuite.
2. Dans VS Code, ouvre le panneau **Source Control** (icône à trois ronds reliés, dans la barre de gauche, ou `Ctrl+Shift+G`).
3. Clique sur **Initialize Repository**. Ton dossier est maintenant suivi par Git.
4. Au premier commit, Git peut te demander ton nom et ton e-mail : ils signent tes versions.
5. Fais ton **premier commit** : écris « Version de départ du kit » dans le champ message, puis clique sur **Commit** (et accepte d'inclure tous les fichiers si VS Code le demande).

## Le rythme de travail avec l'IA

```
 Commit (état propre)  ──►  Demande à l'IA  ──►  Regarde le diff + le catalogue
                                                         │
                         ┌───────────── ça me va ────────┴──────── ça ne me va pas ─────────┐
                         ▼                                                                    ▼
             Commit avec un message clair                          Discard (annuler) → corriger la règle
                                                                    ou le prompt → redemander
```

**Toujours partir d'un état « commité »** avant une demande importante : c'est ce qui rend l'annulation possible.

## Les gestes du quotidien, dans VS Code

| Je veux… | Dans le panneau Source Control |
|---|---|
| Voir ce qui a changé | La liste **Changes** : clique sur un fichier pour voir le diff (avant à gauche, après à droite) |
| Annuler tous les changements depuis le dernier commit | `…` → **Discard All Changes** (⚠ définitif pour ces changements) |
| Annuler un seul fichier | Survole le fichier → flèche « Discard Changes » |
| Enregistrer une version | Message + **Commit** |
| Faire écrire le message par l'IA | L'icône ✨ dans le champ du message (si disponible), puis **relis-le** |
| Voir l'historique | Section **Timeline** (en bas de l'explorateur), ou le graphe dans Source Control |
| Explorer une idée sans risque | Clique sur le nom de la branche en bas à gauche → **Create new branch** (ex. `essai-theme-vert`). Si l'idée est bonne, tu la fusionnes ; sinon tu reviens sur `main` et tu l'abandonnes |

## Un bon message de commit

Comme un bon nom de version Figma : **ce qui change, et pourquoi**, en une phrase.

| ❌ | ✅ |
|---|---|
| « modifs » | « Ajoute la variante btn--danger pour les actions de suppression » |
| « fix » | « Corrige le contraste du texte des badges warning » |
| « wip page » | « Crée la page Paramètres à partir de la maquette Figma » |
| « règles » | « Ajoute une règle : un seul btn--primary par page » |

Une version = **une idée**. Si tu as fait trois choses, fais trois commits : tu pourras annuler l'une sans perdre les autres.

## Et GitHub ?

Git fonctionne très bien **en local, tout seul**. GitHub sert quand tu veux :
- **sauvegarder en ligne** et retrouver ton travail sur une autre machine ;
- **partager** ton design system avec un dev, qui récupère tes tokens et ton catalogue ;
- **faire relire** tes changements avec une *pull request*, comme une revue de branche Figma.

Pour publier : dans Source Control, **Publish Branch** (ou **Publish to GitHub**) et suis les étapes avec ton compte GitHub (le même que pour Copilot). Choisis **dépôt privé** si ce n'est pas destiné au public.

## Ce que l'IA fait (et ne fait pas) avec Git

D'après `AGENTS.md`, l'IA ne fait **jamais** de commit ni de publication sans te le demander. Elle te **propose** un message de commit à la fin d'une tâche validée. C'est toi qui décides de ce qui entre dans l'historique, comme c'est toi qui valides une version dans Figma.
