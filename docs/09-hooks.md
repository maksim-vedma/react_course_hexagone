# Les Hooks ("crochets")

Les Hooks (littéralement "crochets") ont été créés pour permettre aux fonctions de "se brancher" sur les fonctionnalités internes de React.
Ce sont eux qui nous permettent de rendre notre applicatin `reactive`.

Par exemple, `useState` nous permet de créer une variable et de synchroniser cette donnée avec l'affichage à l'écran: si la valeur du state change, le composant se re-rend sur la page avec la nouvelle valeur

> [!TIP]
Pour que React puisse suivre quel "crochet" correspond à quelle donnée, tu dois respecter deux règles strictes :
> - [x] Appel au top-level uniquement : on ne peux pas appeler un Hook à l'intérieur d'une boucle (for), d'une condition (if) ou d'une fonction imbriquée.
> - [x] s'utilisent exclusivement dans les composants fonctionnels React ou dans d'autres Hooks personnalisés. Jamais dans une fonction JavaScript classique.
