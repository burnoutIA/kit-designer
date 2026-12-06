# 5. Créer tes propres commandes

Tu as déjà utilisé `/nouvel-atome`, `/memoriser`, `/nouvelle-regle`… Ce sont des **commandes** : des prompts tout prêts, rangés dans `.github/prompts/`. Tu peux créer les tiennes en quelques minutes, et c'est l'un des meilleurs gains de temps.

## Commande, skill, règle : qui déclenche quoi ?

| | Qui la déclenche | Quand | Analogie |
|---|---|---|---|
| **Règle** (`AGENTS.md`, instructions) | Personne : elle s'applique toujours | À chaque demande | La charte du studio |
| **Skill** | **L'IA**, si ta demande correspond à sa `description` | Quand elle le juge utile | La fiche méthode qu'on sort au besoin |
| **Commande** (`/…`) | **Toi**, en tapant `/nom` | Quand tu le décides | Un brief type pré-rempli |

Règle simple : si tu te surprends à **taper deux fois le même genre de demande**, fais-en une commande.

## Anatomie d'une commande

Un fichier `.github/prompts/<nom>.prompt.md` :

```markdown
---
agent: agent
description: Décline un composant en version mobile
model: <modèle choisi après tes tests du chapitre 3>
---
Adapte le composant **${input:composant:nom du composant, ex. card}** pour les écrans mobiles.

Contraintes : ${input:contraintes:ex. « les boutons passent en pleine largeur »}

1. Applique DECISION.md : c'est une adaptation responsive du composant existant, pas un nouveau composant.
2. Montre-moi d'abord ce qui change, avant de modifier.
3. Lance `npm run check` et note la décision dans MEMORY.md.
```

- **`description`** : ce qui s'affiche quand tu tapes `/` dans le chat.
- **`agent: agent`** : la commande s'exécute en mode Agent (elle peut lire, écrire, lancer des outils).
- **`model`** (facultatif) : impose un modèle pour cette commande. C'est là que tes tests du [chapitre 3](03-choisir-son-modele.md) paient : une commande de retouche peut utiliser un modèle économe, une commande de page un modèle plus fort.
- **`${input:nom:indice}`** : une question posée quand tu lances la commande. L'indice aide à répondre.
- **Les liens** vers des skills ou des fichiers (`[page](../skills/page/SKILL.md)`) : l'IA les lit.

> Les options disponibles dans l'en-tête évoluent avec les versions de VS Code. Si l'une n'est pas reconnue, VS Code la souligne : retire-la.

## Une bonne commande…

- **fait une seule chose**, avec un nom clair à l'infinitif ou en nom d'action (`/decliner-mobile`, `/revue-contenus`) ;
- **s'appuie sur les skills et règles existants** au lieu de les répéter (un lien suffit) ;
- **demande un plan ou une validation** avant les gros changements ;
- **finit par une vérification** (`npm run check`) et la mémoire.

Tu peux demander à l'IA de l'écrire pour toi : *« Crée une commande /decliner-mobile qui… »*. Puis relis-la et teste-la.

## Idées de commandes à créer

| Commande | Ce qu'elle ferait |
|---|---|
| `/decliner-mobile` | Adapter un composant ou une page aux petits écrans |
| `/etats` | Ajouter tous les états manquants d'un composant (survol, focus, erreur, vide, chargement…) |
| `/revue-contenus` | Relire les textes d'une page selon ta charte rédactionnelle |
| `/variante` | Ajouter une variante à un composant existant, en respectant DECISION.md |
| `/presentation` | Préparer une page de présentation d'un composant pour un client ou un dev |

## Et le terminal ?

Les outils du kit (`npm start`, `npm run check`…) se lancent dans un terminal. Plutôt que de te les faire taper, le kit les **emballe dans des commandes du chat** : `/catalogue` et `/verifier`. Ouvre leurs fichiers dans `.github/prompts/` : c'est un bon modèle. Une commande peut lancer un outil **et** t'expliquer le résultat dans ton vocabulaire.

Besoin d'un nouvel outil (« vérifier que toutes les images ont un texte alternatif », « exporter les tokens pour Figma ») ? **Demande à l'IA de le créer**, puis d'en faire une commande. Ton rôle : décider de ce que l'outil doit vérifier.
