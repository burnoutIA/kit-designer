# 8. Hygiène IA : une session, un sujet

## Le contexte, c'est la mémoire de travail de l'IA

Dans une conversation (une **session**), l'IA ne retient rien « dans sa tête » : à chaque message, elle **relit tout** ce qui s'est dit depuis le début. Tes demandes, ses réponses, les fichiers qu'elle a ouverts, les résultats des commandes. Tout ça forme le **contexte**, et il a une taille maximale : la **fenêtre de contexte**.

Imagine un plan de travail : au début il est rangé, chaque document est bien visible. Au fil de la session, on empile des maquettes, des brouillons, des versions abandonnées… Plus le plan de travail est encombré, plus on risque de prendre la mauvaise feuille.

## Pourquoi une IA devient moins fiable quand le contexte se remplit

- **Son attention se dilue** : les consignes du début (et même `AGENTS.md`) pèsent moins face à tout ce qui s'est accumulé.
- **Elle mélange les sujets** : une décision prise pour la page d'accueil « déborde » sur la page paramètres.
- **Elle se raccroche aux erreurs passées** : une mauvaise piste abandonnée reste dans le contexte et continue de l'influencer.
- **Quand c'est plein, elle compacte** : l'outil résume automatiquement le début de la conversation pour faire de la place (le **compactage**). Le résumé perd des détails, parfois ceux qui comptaient.
- **Ça coûte plus cher et c'est plus lent** : tout le contexte est relu à chaque message.

> **Règle pratique : au-delà de la moitié du contexte, la fiabilité baisse. Ouvre une nouvelle session.**
> Ce n'est pas un seuil magique, mais un bon réflexe. Si ta version de VS Code affiche le remplissage du contexte dans le chat, garde un œil dessus.

## Quand ouvrir une nouvelle session (le `+` en haut du chat)

- **Tu changes de sujet** : nouveau composant, nouvelle page, autre problème. Toujours.
- **Le contexte dépasse la moitié.**
- **L'IA tourne en rond** : elle refait une erreur déjà corrigée, se contredit, ou « oublie » une règle.
- **Après une longue phase d'essais** : les pistes abandonnées polluent la suite.
- **Pour tester une règle** : une session neuve, c'est la seule preuve que la règle suffit ([lâcher les crayons](04-lacher-les-crayons.md)).

## Changer de session sans rien perdre

La session s'efface, mais tes **fichiers** restent. Avant de fermer :
1. **Ce qui doit durer va dans les fichiers** : une préférence ou une décision → `/memoriser` ; une erreur à ne plus refaire → `/nouvelle-regle`.
2. **Fais un commit** ([Git](07-git.md)) : l'état du travail est enregistré.
3. Dans la nouvelle session, **un message de reprise court** suffit :
   > « On continue la page Paramètres. Le formulaire est fait, il reste la zone de suppression du compte. Les décisions sont dans MEMORY.md. »

C'est tout l'intérêt de `MEMORY.md`, `INVENTAIRE.md` et des règles : grâce à eux, une session neuve **repart bien informée, sans le bruit**.

## Garder le contexte propre pendant une session

- **Une demande = un objectif** ([bien prompter](02-bien-prompter.md)).
- **Joins seulement les fichiers utiles** (`#nom-du-fichier`), pas tout le dossier.
- **Ne colle pas d'énormes blocs** (un export complet, un long document) si un extrait suffit.
- **Préfère recommencer à corriger dix fois** : une nouvelle session avec un meilleur prompt est souvent plus rapide.

## Les autres règles d'hygiène

- **Confidentialité** : ce que tu colles dans le chat part chez un fournisseur d'IA. Pas de données clients sensibles, pas de mots de passe, pas de documents sous NDA sans l'accord de ton client ou de ton employeur.
- **Garde la main sur les permissions** : en mode Agent, Copilot te demande l'autorisation avant de lancer certaines commandes. Lis ce qu'il s'apprête à faire avant d'accepter. N'active pas l'approbation automatique « pour tout » tant que tu ne maîtrises pas ce qu'elle fait.
- **Relis avant de valider** : l'IA est sûre d'elle, même quand elle se trompe. Le catalogue, `npm run check` et le diff Git sont tes moyens de vérifier.
- **Commit avant les grosses demandes** : c'est ton bouton « annuler » ([Git](07-git.md)).
