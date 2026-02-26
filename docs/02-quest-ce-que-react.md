# Qu'est ce que React

React est une librairie Javascript permettant de réaliser des interfaces Web complexes et réactives.
React est loin d'être la seule option dans le milieu et a de nombreux conccurents. C'est un domaine qui évolue très vite.

- [React](https://react.dev/)
    - fichiers en `jsx` (ou `tsx` avec Typescript)
    - composants "fonctions" en un seul fichier
    - syntaxe assez atypique
    - aucun véritable "standard" n'est imposé
    - relativement léger, il faut aller soi même chercher les libs/extensions selon les besoins
    - peu devenir très complexe quand il s'agit de booster les performances

- [Angular](https://angular.dev/)
    - orienté Objet
    - composants splités en plusieurs fichiers (un template html, une feuille CSS, et la logique JS)
    - impose Typescript
    - très lourd
    - beaucoup d'actions qui se font via CLI

- [Vue](https://vuejs.org/)
    - à la base inspiré d'Angular, se rapproche de plus en plus de React
    - très léger
    - fichiers ".vue"
    - bonne érgonomie, relativement simple à utiliser
    - très bonne performances par défault, mais peu de moyen d'aller plus loin

- [Svelte](https://svelte.dev/)
    - fichiers "svelte"
    - facile à utiliser
    - excellente performances
    - encore relativement peu utilisé, surtout en entreprise


De nos jours, chacun de ces framework possède un équivalent "Fullstack", généralement avec une logique de
`Server Components` qui agissent comme des Controllers et permettent de pré-générer le HTML côté serveur (très utile pour le SEO).

- [Next](https://nextjs.org/)
- [Nuxt](https://nuxt.com/)
- [SvelteKit](https://svelte.dev/docs/kit/introduction)

En revanche, celà va au dela du cadre de ce cours.

Enfin, sachez qu'il existe [React Native](https://reactnative.dev/), un framework qui permet d'utiliser React pour créer des applications mobiles.
