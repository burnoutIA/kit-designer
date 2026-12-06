---
agent: agent
description: Ouvre le catalogue du design system, le cours et la documentation
---
Lance le catalogue pour que je puisse voir le design system.

1. S'il tourne déjà (http://localhost:3000 répond), ne relance rien.
2. Sinon, lance `npm start` **en tâche de fond** (il doit continuer à tourner). Si le port 3000 est pris, utilise un autre port.
3. Réponds-moi seulement avec les liens, sans détail technique :
   - le catalogue : http://localhost:3000
   - le cours : http://localhost:3000/cours/
   - la documentation : http://localhost:3000/docs/

   Et précise que les pages se mettent à jour toutes seules quand un fichier change.
4. En cas d'erreur, explique-la en une phrase simple et propose la solution (par exemple : Node.js n'est pas installé → lien de téléchargement).
