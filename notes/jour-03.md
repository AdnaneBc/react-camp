# Jour 3 : 07-08/12/2026

## Shell
- PATH : la liste des dossiers où le terminal cherche les commandes, dans l'ordre.
- which : indique quel fichier le terminal exécute pour une commande (où elle est installée).
- && vs ; : `&&` exécute la 2e commande seulement si la 1re a réussi ; `;` exécute tout, même si une commande échoue.
- .zshrc et source : `.zshrc` est la mémoire permanente, lue à l'ouverture de chaque terminal ; `source ~/.zshrc` le relit dans le terminal déjà ouvert (alias compris).

## React
- Fragment : rassemble plusieurs éléments JSX sous un seul parent sans créer d'élément dans le DOM.
- Découper un composant : améliore la lisibilité, et limite le re-render à une petite partie au lieu de toute l'app, parce que le state est isolé dans le petit composant.
- ...props : en paramètre (rest), récupère les props restantes ; dans le JSX (spread, `<button {...props}>`), les redistribue sur l'élément.
- key : permet à React de reconnaître chaque élément d'une liste entre deux rendus ; utiliser un id stable, jamais l'index qui peut changer.
- props.children : contient tout ce qui est placé entre la balise ouvrante et fermante du composant.

## Encore flou
- Rien pour l'instant.

## Ce que j'ai appris
Le terminal et React suivent la même logique : comprendre ce qui se passe derrière (PATH, re-render) évite les bugs invisibles.