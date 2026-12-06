# 2. Bien prompter : un bon prompt, c'est un bon brief

Tu sais déjà écrire un bon brief, et le recevoir quand il est mauvais. Un prompt, c'est pareil : l'IA est un prestataire très rapide, très cultivé, **qui ne connaît rien de ton projet** et qui n'ose pas toujours poser de questions. Elle comble les trous en devinant. Plus il y a de trous, plus elle invente.

## Ce que ce kit fait déjà à ta place

Une partie du brief est **déjà écrite** et envoyée à chaque demande : les règles (`AGENTS.md`), la méthode (les skills), l'existant (`INVENTAIRE.md`), l'historique (`MEMORY.md`). **Ne les répète pas.** Ton prompt n'a besoin que de ce qui est propre à ta demande.

## Les 6 ingrédients d'un bon prompt

| Ingrédient | Question | Exemple |
|---|---|---|
| **1. Le besoin** (pas la solution) | Pour qui, pour quoi ? | « L'utilisateur doit pouvoir supprimer un projet sans le faire par erreur. » |
| **2. Le contexte** | Où ça s'insère ? | « Dans la carte projet, à côté du bouton Ouvrir. » |
| **3. Les contraintes** | Qu'est-ce qui est imposé ou interdit ? | « Pas de nouvelle couleur de marque. Une confirmation est obligatoire. » |
| **4. Les références** | Sur quoi s'appuyer ? | « Inspire-toi de la molécule form-field pour le message d'erreur. » + capture d'écran |
| **5. Le livrable** | Qu'est-ce que j'attends exactement ? | « La variante du bouton + une modale de confirmation, visibles dans le catalogue. » |
| **6. Le critère de réussite** | Comment je saurai que c'est bon ? | « `/verifier` ne signale rien, et je peux tester la suppression sur la page d'accueil. » |

Il n'est pas nécessaire d'avoir les 6 à chaque fois : pour une petite demande, 1 et 2 suffisent. Plus la demande est grosse, plus il en faut.

## Avant / après

| ❌ Prompt flou | Pourquoi ça rate | ✅ Prompt clair |
|---|---|---|
| « Fais une page de contact » | Elle invente le contenu, la structure, le ton | « Crée une page de contact pour un studio de design. Formulaire (nom, e-mail, sujet, message) + bloc adresse. Réutilise le template page-standard. **Propose-moi d'abord le plan.** » |
| « C'est moche, refais » | Aucun indice sur ce qui ne va pas | « Les cartes sont trop serrées entre elles et le titre se perd. Augmente l'espace entre les cartes et donne plus de poids au titre, avec les tokens existants. » |
| « Mets un bouton rouge » | Rouge pour quoi ? La solution sans le besoin | « Il faut un bouton pour une action destructrice (supprimer). Il doit se distinguer clairement du bouton principal. » |
| « Améliore l'accessibilité » | Trop large, elle va tout toucher | « Vérifie que tous les états de focus sont visibles sur la page d'accueil, et dis-moi ce qui manque avant de corriger. » |
| « Crée tout le design system d'une app de réservation » | Trop gros d'un coup : elle va bâcler | Découpe en plusieurs demandes : tokens, puis atomes manquants, puis organismes, puis une page. Une demande par étape. |

## Les bonnes habitudes

- **Une demande = un objectif.** Trois choses à faire, c'est trois demandes. Chacune est plus fiable et plus facile à vérifier.
- **Demande un plan d'abord** pour tout ce qui est gros : « propose-moi le plan avant de coder ». Tu corriges le plan, c'est beaucoup moins cher que de corriger le code.
- **Parle d'intention, pas de technique.** « Les cartes doivent passer sur une colonne sur mobile » plutôt que « ajoute un media query à 768px ». Voir [ton rôle](01-ton-role.md).
- **Montre.** Glisse une capture d'écran dans le chat (une maquette Figma, un site de référence, le rendu actuel annoté). Une image vaut beaucoup de mots, et l'IA ne voit **pas** le rendu par elle-même.
- **Désigne les fichiers.** Dans le chat Copilot, tape `#` pour joindre un fichier précis (ex. `#card.css`) : l'IA le lit au lieu de le chercher.
- **Fais un retour précis, comme en revue de design** : quoi, où, dans quelle direction. « Trop serré », « pas assez contrasté », « on ne comprend pas que c'est cliquable ».
- **Quand la conversation part en vrille, recommence.** Une nouvelle conversation (`+`) avec un meilleur prompt vaut mieux que dix corrections. L'IA s'embrouille dans un long historique ; `MEMORY.md` garde l'essentiel.
- **Si tu répètes souvent la même consigne, ne la retape pas** : mets-la dans `MEMORY.md` (`/memoriser`), dans un skill, ou crée un prompt réutilisable dans `.github/prompts/`.

## Un modèle de prompt à copier

```
Besoin : <ce que l'utilisateur doit pouvoir faire, et pourquoi>
Où : <page / composant concerné>
Contraintes : <ce qui est imposé ou interdit>
Références : <composant existant, capture, lien>
Livrable : <ce que j'attends>
Commence par me proposer un plan (décision réutiliser / variante / nouveau pour chaque élément).
```
