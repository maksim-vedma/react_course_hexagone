# Installation de React

### Rappel sur NPM
Quand vous installez Node (runtime Javascript pour serveur), vous installez en même temps son gestionnaire de paquets: NPM (Node Package Manager).

Npm permet d'installer des paquets Node sur votre machine de façon global, de la même façon qu'un Package Manager Linux (apt, pacman...).
```shell
# J'installe live-server sur ma machine, il sera disponible depuis n'importe où
npm install -G live-server
```

En revanche, on s'en sert principalement pour installer des librairies dans le contexte d'un projet spécifique.
```shell
npm install bootstrap@5.3.8
# ou 
npm i bootstrap@5.3.8

# Si l'on souhaite désinstaller
npm rm bootstrap@5.3.8
```

A chaque installation/désinstallation, un fichier `package.json` sera mis à jour avec une liste de toutes les dépendances du projet et de leurs versions.

Par exemple, nous voyons que notre projet à besoin de React, React-dom et nous avons rajouté bootstrap.
```json
  "dependencies": {
    "bootstrap": "^5.3.8",
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
```

On peut également installer des librairies qui ne servent qu'au développement (comme un linter qui vérifie notre code), auquel cas, nous précisons le flag `-D` pour
que la librairie soit installée en tant que dépendances de développement: on pourra donc s'en passer lors du build final en production, ce qui allègera l'appli.

```shell
npm i -D sass
```


### Initialisation avec Vite

Pour initialiser un projet React, la meilleure solution (en 2026) est de passer par Vite.

Laissez vous guider pendant l'installation.

[Vite](https://vite.dev/guide/)
```shell
npm create vite@latest
```

Dans le cadre de ce cours, nous avons utilisé:
- React
- Javascript + Compiler

Concrètement, que fait cette commande ?
- [ ] elle créé un nouveau dossier en se basant sur un skeleton existant
- [ ] le skeleton contient déjà un fichier `package.json` avec le minimum de dépendances requises pour une application React
- [ ] elle déclare des scripts, notament:
    - `npm run dev`: lance un serveur de développement avec hot reloading (l'application se met à jour en direct quand le code source est modifié)
    - `npm run build`: génère un build optimisé de votre application. C'est ce build que vous mettrez sur votre serveur
- [ ] mise en place d'un linter (outil vérifiant la qualité de votre code)
- [ ] Vite fait également office de librairie pour tests unitaires/fonctionnels

Une fois la commande lancée, Vite se chargera d'installer toutes les dépendances (qui vivront dans `node_modules`) et de lancer le serveur de développement.

> [!TIP]
> Si vous avez besoin de lancer ces commandes à la main (quand vous ré-installez le projet par exemple), les voici:
>```shell
> # Optionnel, normalement vite vous propose de lancer cette commande à votre place au moment de l'installation
> npm install
>
> # On lance le dev
> npm run dev 
> ```

Pour couper le server de dev, vous pouvez simplement depuis le terminal faire Control + C.
Pour le relancer, `npm run dev`;

