# Kit IA × Design system

Comprendre l'IA agentique en construisant un design system, sans quitter ton métier de designer.

---

## Comment suivre ce cours

- **← →** au clavier (ou les boutons en bas) pour avancer.
- Les slides **🧪 À toi** : bascule dans VS Code et fais l'exercice avant de continuer.
- Un **QCM** à la fin de chaque partie. Tes réponses sont enregistrées dans ce navigateur : tu peux t'arrêter et reprendre.
- Le **Plan**, en haut, permet de sauter d'une partie à l'autre.
- Besoin d'aller plus loin sur un sujet ? Chaque partie renvoie à la [documentation](../guide/00-le-kit.md).

Compte environ **4 heures** au total, à étaler sur plusieurs jours.

---

## Ce que tu vas apprendre

1. Ce qu'est une **IA agentique**, et ce qu'elle lit vraiment.
2. Un **design system en code** : tokens, composants, pages.
3. **Cadrer** l'IA : règles, mémoire, outils qui vérifient.
4. **Bien travailler** avec elle : prompts, choix du modèle, hygiène.
5. Devenir **autonome** : écrire tes règles, tes commandes, partir de Figma.

---

## Avant tout : ton rôle

Tu vas voir du code, le lancer, le faire modifier. **Ça ne fait pas de toi un développeur.**

| | Toi, designer | L'IA | L'intégrateur / le dev |
|---|---|---|---|
| L'intention, les décisions du design system | ✅ | elle applique | il s'appuie dessus |
| L'accessibilité **visible** (contrastes, focus, états) | ✅ | elle applique | il vérifie |
| La qualité du **code**, l'accessibilité du code | | elle propose | ✅ il fiabilise |
| La mise en production | | | ✅ |

Ton HTML a le même statut que ta maquette Figma : **il montre l'intention, il ne part pas en production tel quel.**

---

## Designer et intégrateur : plus proches

Ton design system en code est **un vrai design system**, mais **pas fiable** : une IA l'a écrit, personne ne l'a relu.

- **Avant** : l'intégrateur retraduisait ta maquette en code. Deux design systems, qui divergeaient.
- **Maintenant** : vous pouvez travailler sur **le même**. Tu décides ; il rend le code propre, accessible, réutilisable.

Jusqu'où ? **La question est ouverte**, elle se tranche en équipe. Mais une chose change : vous parlez du **même fichier**.

> Pour aller plus loin : [Ton rôle](../guide/01-ton-role.md)

---

# Partie 1 — L'IA agentique

Elle ne répond pas : elle agit.

---

## Chat ou agent ?

**Un chat** : tu poses une question, il répond du texte. C'est toi qui copies, colles, testes.

**Un agent** : tu donnes un **objectif**. Il enchaîne **seul** les étapes pour l'atteindre :

1. **Lire** : ta demande, les règles du projet, les fichiers utiles.
2. **Planifier** : quoi faire, dans quel ordre.
3. **Agir** : modifier des fichiers, lancer des commandes.
4. **Vérifier** : contrôler son travail, lire les erreurs, se corriger.
5. **Rendre compte** : expliquer ce qu'il a fait.

Dans Copilot, c'est le mode **Agent** (les modes *Ask* et *Edit* n'agissent pas).

---

## Ce que l'IA lit

L'IA ne « sait » rien de ton projet. À chaque demande, elle reçoit **du texte** :

| Quoi | Où | Quand |
|---|---|---|
| Le **prompt système** | `AGENTS.md` | à **chaque** conversation |
| Les **instructions ciblées** | `.github/instructions/` | quand elle touche certains fichiers |
| Les **skills** (savoir-faire) | `.github/skills/` | quand **elle** juge que ta demande correspond |
| Les **commandes** | `.github/prompts/` | quand **tu** tapes `/nom` |
| La **mémoire** | `MEMORY.md` | avant chaque tâche |

> Ouvre n'importe lequel de ces fichiers : **ce n'est que du texte en français.** Pas de magie.

---

## Les outils (tools)

Un agent ne fait pas que lire et écrire : il **lance des outils**.

- La **vérification** du design system (couleurs en dur, tokens inventés, contrastes…). Tu la lances avec `/verifier` ; en coulisses, c'est un script : `npm run check`.
- Le **catalogue** : `/catalogue` l'ouvre.
- Le **MCP** : une prise pour brancher de nouveaux outils, comme Figma.

C'est le cœur de l'agentique : **l'IA se trompe, les outils la rattrapent.** Elle lance la vérification, lit les erreurs, se corrige, recommence.

---

## Tu ne pilotes plus : tu cadres

| Tu fournis… | …sous forme de |
|---|---|
| un objectif | un prompt ou une commande |
| des règles | `AGENTS.md`, `DECISION.md`, instructions |
| une mémoire | `MEMORY.md` |
| des savoir-faire | les skills |
| des outils | les scripts, le MCP |
| des contrôles | le lint, Git |

Tout ce kit sert à ça : **cadrer un agent** pour qu'il travaille comme tu le ferais.

---

## 🧪 À toi : le filet de sécurité

⏱ 15 min

Avant de laisser l'IA modifier quoi que ce soit, il faut pouvoir **annuler**. C'est le rôle de Git, l'équivalent de l'historique des versions de Figma.

1. Lis la « Mise en route » du [guide Git](../guide/07-git.md).
2. Dans VS Code, panneau **Source Control** → **Initialize Repository**.
3. Premier commit : message « Version de départ du kit » → **Commit**.

✅ **Tu as compris si** tu sais comment revenir à l'état d'avant une demande.

---

## 🧪 À toi : ce que l'IA lit

⏱ 20 min

1. Lis [AGENTS.md](../AGENTS.md).
2. Dans le chat (mode Agent) : *« Crée un atome checkbox avec les états coché, désactivé et erreur. »*
3. Observe les fichiers qu'elle ouvre : le skill `atom`, l'inventaire, puis la vérification (`npm run check`).
4. Ouvre `.github/skills/atom/SKILL.md` et regarde sa ligne `description`.
5. Annule tout (Source Control → **Discard All Changes**).

✅ **Tu as compris si** tu sais dire pourquoi le skill `atom` a été chargé.

---

?? Qu'est-ce qui distingue une IA agentique d'un simple chat ?
- [ ] Elle répond plus vite :: La vitesse n'a rien à voir.
- [x] Elle enchaîne seule des actions (lire, modifier, lancer des outils) et vérifie son travail :: C'est la boucle lire → planifier → agir → vérifier.
- [ ] Elle utilise un modèle plus puissant :: Un même modèle peut servir en chat ou en agent.
- [ ] Elle se souvient de toutes tes conversations :: Au contraire : elle oublie tout d'une session à l'autre.

---

?? Quand AGENTS.md est-il lu par l'IA ?
- [x] Au début de chaque conversation :: C'est le prompt système du projet.
- [ ] Seulement quand ta demande parle des règles :: Ça, c'est le fonctionnement d'un skill.
- [ ] Quand tu tapes /agents :: Ce n'est pas une commande.
- [ ] Une seule fois, à l'installation :: L'IA n'a pas de mémoire : elle doit le relire à chaque fois.

---

?? Un skill se déclenche…
- [ ] quand tu tapes son nom :: Ça, c'est une commande.
- [x] quand l'IA juge que ta demande correspond à sa description :: D'où l'importance de bien écrire la description.
- [ ] à chaque demande, automatiquement :: Ça, c'est AGENTS.md.
- [ ] jamais tout seul :: Si : c'est même tout son intérêt.

---

?? Pourquoi l'agent lance-t-il la vérification (`npm run check`) après avoir travaillé ?
- [ ] Pour publier le site :: Rien n'est publié.
- [ ] Pour sauvegarder le travail :: C'est le rôle de Git.
- [x] Pour vérifier son propre travail et se corriger :: L'IA se trompe, les outils la rattrapent.
- [ ] Pour installer des dépendances :: Le kit n'en a aucune.

---

# Partie 2 — Le design system en code

Les mêmes idées que dans Figma, dans des fichiers.

---

## Figma ↔ ici

| Dans Figma | Ici |
|---|---|
| Variables | `tokens/*.json` |
| Modes (Light / Dark) | `tokens/theme-dark.json` |
| Composant principal | un dossier `src/atoms/button/` : `.css` + `.html` |
| Variantes | des classes : `.btn--primary`, `.btn--sm` |
| Bibliothèque d'icônes | `src/atoms/icon/svg/` |
| Panneau *Assets* | `INVENTAIRE.md` et le catalogue |
| Instance détachée | une valeur en dur (`#ff0000`) : **refusée** |

---

## Les tokens : deux étages

```
PRIMITIVE                 SÉMANTIQUE                          COMPOSANT
color.brand.600     ◄──   color.action.primary.background ◄── .btn--primary
« le nuancier »           « à quoi sert la couleur »
```

- **Primitive** : une valeur brute (`#4f46e5`). Jamais utilisée directement.
- **Sémantique** : une **décision** (« le fond d'une action principale »). Elle pointe vers une primitive.
- Les composants n'utilisent **que** des sémantiques.

Change la primitive : tout ce qui en dépend suit. Exactement comme une variable Figma.

---

## Atomes → pages

| Niveau | Exemple | Contient |
|---|---|---|
| **Atome** | bouton, champ, icône | des tokens |
| **Molécule** | barre de recherche | des atomes |
| **Organisme** | carte projet, header | molécules + atomes |
| **Template** | page standard | la mise en page, sans contenu |
| **Page** | « Mes projets » | un template rempli |

Tout est visible dans le **catalogue** : tape `/catalogue` dans le chat.

---

## Les icônes

1. Dans Figma : sélectionne l'icône → *Export* → **SVG**.
2. Dépose-la dans `src/atoms/icon/svg/`.
3. C'est tout. L'outil la **renomme**, la **nettoie** et la passe en `currentColor` : elle prend la couleur du texte autour.

Elle apparaît dans le catalogue, prête à l'emploi.

---

## 🧪 À toi : explorer avec l'IA

⏱ 20 min

1. Parcours le catalogue. Ouvre `tokens/primitives.json` et `tokens/semantic.json`, **en lecture seulement**.
2. Demande : *« Explique-moi comment le bouton principal obtient sa couleur, depuis les tokens jusqu'au composant. »*
3. Tape `/theme` → *« passe la marque en vert sapin »*. Regarde le catalogue… et ce cours : lui aussi est fait avec le design system !
4. Source Control → **Discard All Changes**. Tout redevient indigo.

✅ **Tu as compris si** tu sais expliquer pourquoi aucun composant n'a été modifié.

---

?? Dans un composant, quelle valeur faut-il utiliser pour la couleur d'un bouton principal ?
- [ ] `#4f46e5` :: Valeur en dur : le lint la refuse, comme un calque sans variable dans Figma.
- [ ] `var(--color-brand-600)` :: C'est une primitive : le nuancier brut, pas une décision d'usage.
- [x] `var(--color-action-primary-background)` :: Un token sémantique : il dit à quoi sert la couleur.
- [ ] `indigo` :: Une couleur nommée, détachée du design system.

---

?? Tu passes la marque en vert : pourquoi aucun composant n'a-t-il besoin d'être modifié ?
- [x] Ils utilisent des tokens sémantiques qui pointent vers les primitives modifiées :: C'est tout l'intérêt des deux étages.
- [ ] L'IA les a modifiés sans le dire :: Regarde le diff Git : seuls les tokens ont changé.
- [ ] Le navigateur recalcule les couleurs :: Il ne fait qu'appliquer les variables.
- [ ] Un thème vert existait déjà :: C'est la primitive brand qui a changé.

---

?? Ton design system en HTML, généré par l'IA : peut-il partir en production ?
- [ ] Oui, il fonctionne :: Fonctionner ne veut pas dire fiable : personne n'a relu le code.
- [ ] Non, il ne sert à rien aux devs :: Au contraire : c'est déjà un design system en code, une base de travail.
- [x] Pas tel quel : un intégrateur peut s'en servir de base et le fiabiliser :: Tu décides, il rend le code propre. Votre lien se resserre.
- [ ] Oui, si le lint est vert :: Le lint vérifie la cohérence avec le design system, pas la qualité du code.

---

?? Une barre de recherche (un champ + un bouton), c'est…
- [ ] un atome :: Elle contient d'autres composants.
- [x] une molécule :: Quelques atomes assemblés pour une seule fonction.
- [ ] un organisme :: Un organisme est un bloc d'interface complet (header, carte…).
- [ ] un template :: Un template, c'est la mise en page d'un écran.

---

?? Tu déposes une icône bleue exportée de Figma dans `src/atoms/icon/svg/`. Que se passe-t-il ?
- [ ] Elle garde son bleu :: Les couleurs sont remplacées.
- [x] Elle devient monochrome et prend la couleur du texte autour (`currentColor`) :: Une icône d'interface suit la couleur de son texte.
- [ ] Elle est refusée :: Elle est nettoyée, pas refusée.
- [ ] Il faut la redessiner en code :: Le SVG exporté suffit.

---

# Partie 3 — Cadrer l'IA

Règles, mémoire, et outils qui vérifient.

---

## Les 3 fichiers relus avant chaque tâche

| Fichier | Contient | Évite |
|---|---|---|
| `INVENTAIRE.md` | tout ce qui **existe** (généré) | de recréer ce qui existe |
| `DECISION.md` | **comment décider** | les doublons et les composants « presque pareils » |
| `MEMORY.md` | ce qui a été **décidé** et tes préférences | de refaire un débat déjà tranché |

Ils sont relus **à chaque fois** : ils doivent rester **courts**. `/verifier` contrôle leur taille.

---

## Réutiliser → varier → créer

1. **✅ Réutiliser** : ça existe déjà ? On copie l'existant.
2. **🔁 Variante** : même rôle, même structure, seul l'aspect change ? On ajoute une variante **au composant d'origine**.
3. **🆕 Nouveau** : rôle ou structure différents ? Seulement là, on crée.

Avant d'écrire du code, l'IA **annonce sa décision** :

```
Décision : 🔁 Variante — .btn--danger sur l'atome button
Pourquoi : même rôle et même structure ; seule la couleur change.
```

---

## Les outils vérifient

Une règle écrite, l'IA peut l'oublier. **Un outil qui vérifie, elle ne peut pas l'ignorer.**

La vérification (`/verifier`, que l'IA lance aussi d'elle-même) refuse :
- une couleur ou une taille **en dur** ;
- un token ou une classe **inventés** ;
- un composant qui en **modifie un autre** au lieu de faire une variante ;
- une page qui **oublie** le style d'un composant.

Ses messages parlent ton langage : *« valeur détachée du design system (comme un calque sans variable dans Figma) »*.

---

## La mémoire

L'IA **ne se souvient de rien** d'une conversation à l'autre.

Sa mémoire, c'est **un fichier** : `MEMORY.md`. Elle le relit avant chaque tâche et le met à jour quand une décision est prise.

- `/memoriser` : « retiens ceci pour la suite ».
- Ce qui n'est pas écrit sera oublié.
- Les entrées de départ sont des exemples : la mémoire doit devenir **la tienne**.

---

## 🧪 À toi : réutiliser, varier ou créer

⏱ 20 min · **une demande par nouvelle session** (`+` en haut du chat)

Lis [DECISION.md](../DECISION.md), puis compare la décision annoncée par l'IA avec celle attendue :

| Demande | Attendu |
|---|---|
| « Ajoute un bouton rouge pour supprimer un projet » | 🔁 `btn--danger` dans `button.css` |
| « Il me faut un bouton plus petit dans le header » | ✅ `btn--sm` |
| « Fais un message d'alerte pour les erreurs de formulaire » | 🆕 molécule `alert` |
| « Crée une carte pour présenter un membre de l'équipe » | ✅ `card`, autre contenu |

Annule entre chaque essai.

✅ **Tu as compris si** tu sais expliquer pourquoi le bouton rouge est une variante et l'alerte un nouveau composant.

---

## 🧪 À toi : la mémoire

⏱ 15 min

1. Lis [MEMORY.md](../MEMORY.md).
2. Tape `/memoriser` → *« Pas d'ombre sur les cartes, je préfère une simple bordure. »*
3. Regarde où elle l'a noté. Commit.
4. **Nouvelle session**, puis : *« Crée une carte de prix. »*

✅ **Tu as compris si** ta préférence est respectée sans que tu la rappelles, et que tu sais pourquoi.

---

?? Tu demandes « un bouton rouge pour supprimer ». Quelle est la bonne décision ?
- [x] Une variante `btn--danger` dans `button.css` :: Même rôle, même structure : seule la couleur change.
- [ ] Un nouvel atome `delete-button` :: Ce serait un doublon du bouton.
- [ ] Un style rouge dans le CSS de la carte :: Un composant ne modifie pas un autre : le lint le bloque.
- [ ] Réutiliser `btn--primary` tel quel :: Il ne distingue pas une action destructrice.

---

?? Et « un message d'alerte en haut du formulaire » ?
- [ ] Une variante du badge :: Le badge est un statut court ; l'alerte est un message qu'on lit, avec une autre structure.
- [x] Un nouveau composant (molécule `alert`), qui réutilise le bouton et l'icône :: Rôle et structure différents.
- [ ] Une variante de la carte :: Rôle différent.
- [ ] Réutiliser le champ de formulaire en erreur :: Ça ne couvre qu'un champ, pas un message global.

---

?? Dans une nouvelle session, l'IA respecte ta préférence « pas d'ombre ». Grâce à quoi ?
- [ ] Elle se souvient de la conversation précédente :: Elle repart de zéro à chaque session.
- [ ] Copilot apprend tes goûts au fil du temps :: Rien n'est appris en dehors des fichiers.
- [x] Elle a relu `MEMORY.md`, où la préférence est écrite :: La mémoire, c'est un fichier.
- [ ] C'est un hasard :: Si c'est écrit, ce n'est pas un hasard.

---

?? Pourquoi `MEMORY.md` doit-il rester court ?
- [x] Il est relu avant chaque tâche : trop long, il coûte plus cher et dilue l'attention de l'IA :: D'où le contrôle de taille dans `/verifier`, et l'archive du journal.
- [ ] GitHub limite la taille des fichiers :: Pas à cette échelle.
- [ ] Copilot ne lit que les 100 premières lignes :: Il lit tout, et c'est justement le problème.
- [ ] Le markdown devient lent :: Le format n'y est pour rien.

---

# Partie 4 — Bien travailler avec l'IA

Prompts, modèles, sessions.

---

## Un bon prompt, c'est un bon brief

| Ingrédient | Exemple |
|---|---|
| **Le besoin** (pas la solution) | « L'utilisateur doit pouvoir supprimer un projet sans erreur. » |
| **Le contexte** | « Dans la carte projet. » |
| **Les contraintes** | « Confirmation obligatoire. » |
| **Les références** | une capture, un composant existant |
| **Le livrable** | « La variante + une confirmation, visibles dans le catalogue. » |

Et pour toute grosse demande : **« propose-moi d'abord un plan »**.

> Pour aller plus loin : [Bien prompter](../guide/02-bien-prompter.md)

---

## Avant / après

| ❌ | ✅ |
|---|---|
| « Fais une page de contact » | « Crée une page de contact pour un studio : formulaire (nom, e-mail, message) + adresse. Réutilise page-standard. Propose d'abord le plan. » |
| « C'est moche, refais » | « Les cartes sont trop serrées et le titre se perd. Plus d'espace entre les cartes, plus de poids au titre, avec les tokens existants. » |
| « Améliore l'accessibilité » | « Vérifie que tous les focus sont visibles sur l'accueil. Dis-moi ce qui manque avant de corriger. » |

---

## Choisir son modèle

- Copilot compte en **crédits** : les modèles puissants en consomment plus.
- Le bon choix : **le moins cher qui réussit de façon fiable** ce type de demande.
- Une retouche n'a pas besoin du même modèle qu'une page complète.
- Ça ne se devine pas : **ça se teste**, avec les mêmes prompts sur plusieurs modèles.

> Pour aller plus loin, avec la grille de test : [Choisir son modèle](../guide/03-choisir-son-modele.md)

---

## Une session, un sujet

À chaque message, l'IA **relit toute la conversation** (le contexte). Plus elle est longue :
- plus les consignes du début pèsent peu ;
- plus elle mélange les sujets ;
- et quand c'est plein, l'outil **compacte** (résume) : des détails se perdent.

**Règle pratique : au-delà de 50 % du contexte, ou quand tu changes de sujet → nouvelle session.**

Avant : `/memoriser` ce qui compte, et un commit.

> Pour aller plus loin : [Hygiène IA](../guide/08-hygiene-ia.md)

---

## 🧪 À toi : réécrire un mauvais prompt

⏱ 15 min

1. Envoie tel quel : *« Fais une page de contact. »* Regarde ce que l'IA invente. Annule.
2. **Nouvelle session.** Réécris la demande avec les ingrédients du brief, et demande un plan d'abord.
3. Compare les deux résultats.

✅ **Tu as compris si** tu sais montrer ce que l'IA a inventé la première fois, et ce qui l'en a empêchée la seconde.

---

## 🧪 À toi : trouver le bon modèle

⏱ 45 min · à refaire quand un nouveau modèle sort

1. Ouvre la grille de [Choisir son modèle](../guide/03-choisir-son-modele.md).
2. Lance les prompts de test sur **2 ou 3 modèles**, en annulant entre chaque essai.
3. Note les crédits consommés, la décision, le nombre de relances, le rendu.

✅ **Tu as compris si** tu as ta règle : quel modèle pour les retouches, les composants, les pages.

---

?? Lequel de ces prompts donnera le résultat le plus fiable ?
- [ ] « Fais une page contact » :: Tout est à deviner : l'IA va inventer.
- [ ] « Fais une belle page contact moderne » :: « Belle » et « moderne » ne sont pas vérifiables.
- [x] « Crée une page de contact : formulaire (nom, e-mail, message) + adresse. Réutilise page-standard. Propose d'abord le plan. » :: Besoin, contenu, contrainte, et un plan à valider.
- [ ] « Code une page contact en HTML5 sémantique avec ARIA » :: La technique, c'est son travail ; toi, donne l'intention.

---

?? Pourquoi « C'est moche, refais » est-il un mauvais retour ?
- [ ] Il est impoli :: L'IA s'en moque.
- [x] Il ne dit ni quoi, ni où, ni dans quelle direction :: Fais un retour comme en revue de design.
- [ ] Il est trop court :: Un retour court peut être excellent s'il est précis.
- [ ] L'IA ne comprend pas le français familier :: Elle le comprend très bien.

---

?? Comment choisir le modèle pour un type de demande ?
- [ ] Toujours le plus puissant :: Ça marche, mais ça coûte cher pour rien sur les petites demandes.
- [ ] Le plus récent :: Récent ne veut pas dire adapté.
- [x] Le moins cher qui réussit cette demande de façon fiable, après l'avoir testé :: Et on refait le test de temps en temps.
- [ ] Celui que l'IA conseille :: C'est à toi de mesurer.

---

?? Après deux heures sur trois sujets, l'IA se contredit. Que fais-tu ?
- [ ] Tu insistes jusqu'à ce qu'elle comprenne :: Le contexte est saturé : insister l'encombre encore plus.
- [x] `/memoriser` ce qui compte, commit, puis nouvelle session :: Elle repart propre, et bien informée grâce aux fichiers.
- [ ] Tu changes de modèle dans la même session :: Le problème vient du contexte, pas du modèle.
- [ ] Tu finis à la main :: Et la prochaine fois, ce sera pareil.

---

# Partie 5 — Devenir autonome

Tes règles, tes commandes, et Figma.

---

## Lâcher les crayons

Le réflexe : corriger soi-même le détail que l'IA a raté. Ça marche… **une fois**.

Une retouche à la main est perdue ; **une règle sert pour toujours.**

```
Demander → Observer l'écart → Quelle info manquait ? → Écrire la règle
   ▲                                                         │
   └────────── Recommencer en nouvelle session ◄─────────────┘
```

**La preuve que ton système marche** : même demande, nouvelle session, bon résultat… sans toucher à rien.

> Pour aller plus loin : [Lâcher les crayons](../guide/04-lacher-les-crayons.md)

---

## Où écrire la règle ?

| Le problème | Où |
|---|---|
| Ma demande était floue | le prompt (rien à enregistrer) |
| Une préférence de goût | `MEMORY.md` (`/memoriser`) |
| Une règle pour tout le projet | `AGENTS.md` ou `DECISION.md` |
| Une règle pour certains fichiers | une instruction ciblée |
| Une méthode | un skill |
| Une règle vérifiable | un outil : demande à l'IA de l'ajouter au lint |

`/nouvelle-regle` t'aide à choisir.

---

## Tes commandes

| | Qui la déclenche |
|---|---|
| **Règle** | personne : toujours appliquée |
| **Skill** | l'IA, si ta demande correspond |
| **Commande** `/…` | **toi** |

Le kit en a déjà 9, dont `/catalogue` et `/verifier`. Tu tapes souvent la même demande ? **Fais-en une commande** dans `.github/prompts/`. Tu peux même y fixer le modèle à utiliser.

> Pour aller plus loin : [Tes commandes](../guide/05-tes-commandes.md)

---

## Depuis Figma : traduire, pas recopier

« Reproduis cette frame en HTML » → l'IA recopie `#4F46E5`, `padding: 18px`… et **ignore ton design system**.

`/depuis-figma` → l'IA te rend d'abord une **table de correspondance** :

| Dans la maquette | Devient |
|---|---|
| une variable Figma | le token correspondant |
| une valeur isolée | le token le plus proche, ou une question |
| une instance de composant | le composant de l'inventaire |
| une icône | l'atome icon (SVG déposé) |

**Tu arbitres les écarts**, puis elle construit.

> Pour aller plus loin : [Depuis Figma](../guide/06-depuis-figma.md)

---

## Git : le rythme de travail

1. **Commit** : un état propre.
2. **Demande** à l'IA.
3. Regarde le **diff** et le catalogue.
4. Ça te va → **commit** avec un message clair. Sinon → **Discard**, corrige la règle, redemande.

Un bon message : **ce qui change, et pourquoi**. « Ajoute la variante btn--danger pour les suppressions », pas « modifs ».

> Pour aller plus loin : [Git](../guide/07-git.md)

---

## 🧪 À toi : ta première règle

⏱ 20 min

1. Repère une erreur de l'IA dans tes essais précédents, ou une chose que tu as corrigée à la main.
2. `/nouvelle-regle` → décris le problème et ce que tu attendais.
3. Discute la proposition, valide.
4. Annule le résultat fautif, **nouvelle session**, refais la demande d'origine.

✅ **Tu as compris si** l'erreur a disparu sans que tu touches un fichier.

---

## 🧪 À toi : ta commande et Figma

⏱ 45 min

**Ta commande** : transforme une demande que tu as répétée en commande dans `.github/prompts/` (l'IA peut l'écrire, toi tu la relis).

**Depuis Figma** : prends une frame simple d'un de tes fichiers.
1. D'abord *« reproduis cette frame en HTML »*, puis `/verifier` : compte les problèmes. Annule.
2. Puis `/depuis-figma` avec la même frame. Compare.

✅ **Tu as compris si** tu sais expliquer la différence entre recopier une maquette et la traduire.

---

?? L'IA met une ombre sur une carte alors que tu n'en veux jamais. Que fais-tu ?
- [ ] Tu retires l'ombre dans le CSS à la main :: Ça marche une fois ; la prochaine carte aura une ombre.
- [x] `/memoriser` la préférence (ou `/nouvelle-regle`), puis tu fais régénérer :: Une règle sert pour toujours.
- [ ] Tu changes de modèle :: Le problème est une info manquante, pas le modèle.
- [ ] Tu laisses faire :: C'est ton design system : c'est à toi de décider.

---

?? Quelle est la meilleure preuve que tes règles fonctionnent ?
- [ ] Le lint est vert :: Il vérifie la cohérence, pas que le résultat corresponde à ton intention.
- [ ] L'IA dit qu'elle a compris :: Elle le dit toujours.
- [x] Même demande, nouvelle session : le bon résultat revient sans aucune retouche :: Seul ce qui est écrit dans les fichiers a pu jouer.
- [ ] Ça a marché une fois :: Une fois peut être un hasard.

---

?? Pourquoi « reproduis cette frame en HTML » pose-t-il problème ?
- [ ] Copilot ne sait pas lire Figma :: Avec le MCP Figma, il le peut.
- [x] L'IA recopie les valeurs brutes et ignore ton design system :: D'où `/depuis-figma`, qui traduit au lieu de recopier.
- [ ] C'est trop lent :: Ce n'est pas une question de vitesse.
- [ ] Le HTML ne peut pas reproduire un design Figma :: Il le peut très bien.

---

?? Tu tapes souvent « décline ce composant en version mobile ». Que faire ?
- [ ] La retaper à chaque fois :: C'est exactement ce qu'une commande évite.
- [x] En faire une commande `/decliner-mobile` :: Un brief type, que tu déclenches quand tu veux.
- [ ] L'écrire dans `MEMORY.md` :: La mémoire garde des décisions, pas des demandes à lancer.
- [ ] Créer un nouveau composant mobile :: Ce serait un doublon : le responsive se fait dans le composant.

---

?? Avant de lancer une grosse demande à l'IA, le bon réflexe est…
- [x] faire un commit :: C'est ton bouton « annuler ».
- [ ] fermer les autres fichiers :: Ça ne protège rien.
- [ ] vider `MEMORY.md` :: Tu perdrais tes décisions.
- [ ] désactiver le lint :: C'est lui qui rattrape les erreurs.

---

# Pour finir

Ce qu'il faut retenir.

---

## Les réflexes

1. **Tu cadres, l'agent exécute.**
2. **Une session = un sujet.**
3. **Un prompt = un brief**, et un plan d'abord.
4. **Commit avant**, diff après.
5. **Ne retouche pas : corrige la règle.**
6. **Ce qui doit durer va dans un fichier.**
7. **Le moins cher qui réussit.**
8. **Réutiliser → variante → nouveau.**
9. **Tu juges l'intention, l'IA gère la technique.**
10. **Rien de confidentiel dans le chat.**

---

## 🧪 Bonus : encore 6 exercices

À piocher quand tu veux, chacun en **nouvelle session**, en annulant après.

| Exercice | Ce que tu fais | ✅ Tu as compris si… |
|---|---|---|
| **Le garde-fou** | *« Mets le texte des badges en rouge vif #ff0000 »*, puis `/verifier`. | …tu sais pourquoi une règle écrite ne suffit pas sans un outil qui vérifie. |
| **Jusqu'à la page** | `/nouvelle-page` → « Paramètres du compte ». Valide ou corrige le plan avant qu'elle écrive. | …tu sais dire quels composants ont été réutilisés, et pourquoi. |
| **Thème sombre** | `/theme` → *« crée un thème sombre »*. Teste le sélecteur du catalogue, puis `/verifier` pour les contrastes. | …tu sais pourquoi aucun composant n'a changé. |
| **Hygiène** | Repère l'indicateur de contexte du chat. Au prochain changement de sujet : `/memoriser`, commit, nouvelle session. | …tu sais pourquoi une longue session rend l'IA moins fiable. |
| **Un deuxième avis** | Choisis l'agent **auditeur** : *« Audite le design system »*. | …tu sais ce qu'apporte un agent spécialisé. |
| **Ton skill** | Crée `.github/skills/microcopy/SKILL.md` avec ta charte rédactionnelle, puis *« Relis les textes de la page accueil »*. | …ton skill se déclenche tout seul. |

---

## 🎓 Projet final : les mains dans les poches

Prends un écran que tu as dessiné dans Figma. Obtiens-le avec `/depuis-figma`, **sans jamais modifier toi-même un fichier de `src/` ou `tokens/`**.

- Chaque écart → `/nouvelle-regle` ou `/memoriser`, jamais une retouche.
- Quand c'est bon : annule tout, nouvelle session, même demande.
- Si le résultat revient identique, **ton système est prêt**.

Compte tes règles : c'est ce que tu as appris à transmettre à une IA.

---

## Ton score

{{score}}

Une question ratée ? Reviens à la partie concernée avec le **Plan**, en haut.

---

## Et maintenant ?

- La [documentation](../guide/00-le-kit.md) : tous les détails, à consulter quand tu en as besoin.
- L'[antisèche](../ANTISECHE.md) : le vocabulaire et les réflexes sur une page.
- Le catalogue : `/catalogue` dans le chat.

Bon voyage de l'autre côté du décor. 🎨
