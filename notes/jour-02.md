# Jour 2 : 04-06/12/2026

## Shell
- cp : copie un fichier ; cp -r pour un dossier.
- mv : déplace ET renomme (même commande).
- rm : supprime sans corbeille ; rm -r pour un dossier. Jamais rm -rf sans vérifier le chemin.
- man <commande> : le manuel ; / pour chercher dedans, q pour quitter.

## JavaScript (test de placement 8,5/10)
- || remplace tout ce qui est falsy ; ?? remplace seulement null/undefined ; && sert de « si… alors ».
- filter renvoie un tableau ; find renvoie un élément ou undefined.
- map transforme et garde le résultat ; forEach agit sans rien renvoyer.

## Async (section ASYNC-1)
- Une Promise = un chèque : en attente, puis résolue ou rejetée, une seule fois.
- Ordre d'exécution : code synchrone, puis les promises (.then), puis setTimeout.
- resolve n'existe que dans l'exécuteur, donc le setTimeout va dedans (wait).
- fetch renvoie une Response ; response.json() renvoie une 2e promesse, d'où deux .then ou deux await.
- fetch ne rejette que sur une erreur réseau : une 404 se gère avec response.ok + throw.
- try/catch côté appelant, là où on sait quoi faire de l'erreur.
- Une fonction async renvoie toujours une promesse ; un await oublié ne plante pas, il donne undefined plus loin.

## Encore flou
- Rien.

## Ce que j'ai appris
Le vrai danger en async, ce n'est pas l'erreur qui plante, c'est celle qui passe en silence.