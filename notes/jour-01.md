# Jour 1 – 03/12/2026

## Shell
- cd .. vs cd - : cd .. remonte au dossier parent, cd - revient au dossier précédent (comme le bouton retour).
- chemin absolu vs relatif : l'absolu (commence par ~/ ou /) marche depuis n'importe où ; le relatif dépend du dossier en cours.
- guillemets autour de [id] : zsh lit [id] comme un motif de recherche de fichiers ; les guillemets lui font prendre le chemin tel quel.

## React
- impératif vs déclaratif : en JS, je crée chaque élément, je le remplis et je l'ajoute à la main (append) ; en React, je décris à quoi l'écran doit ressembler et React s'en occupe.
- UI = f(state) : l'écran est le résultat du state. Ex. : setFilter change le filtre, puis React re-rend le composant avec le nouveau filtre.
- dans LeadFlow, ce qui met à jour l'affichage : useState garde la valeur, c'est l'appel au setter (setLeads, setFilter) qui relance le rendu.
- chemin du JSX : Vite traduit le JSX en JS pour que le navigateur puisse l'exécuter, puis React construit le DOM dans #root.

## Méthode
- mon parcours : Standard (filtré) pour comprendre React en profondeur.
- learning by doing : je code en même temps que la vidéo et je tente les défis seul avant la solution.