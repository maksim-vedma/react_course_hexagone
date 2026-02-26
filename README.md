# Cours React

## Révision Javascript
### Import du JS

```html
// Juste avant la fermeture du body
<script src="monscript.js"></script>

// OU
// Solution moderne: dans la head SI on ajoute l'attribut HTML "defer"
<head>
    <script defer src="monscript.js"></script>
</head>

```

### Ajout d'Events sur la page
```html
// Pas joli joli...
<button onclick="mafonction()">Click me !!</button>
```
Favorisez plutôt un addEventListener classique:

```html
<button id="btn">Click me !!</button>
```
```js

const btn = document.getElementById('btn');
btn.addEventListener("click", mafonction);
```
Si vous avez besoin de passer un paramètre, utilisez une fontion fléchée (lambda):
```js
function increment(value) {
    console.log("Hello !");
}

btn.addEventListener('click', () => increment(5));

btn.addEventListener('contextmenu', (e) => {
    // On peut même récupérer l'Event en lui même pour le traiter.
    console.log(e)
    increment(42);
})

````
## Qu'est ce que React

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

En revanche, celà va au delà du cadre de ce cours.

Enfin, sachez qu'il existe [React Native](https://reactnative.dev/), un framework qui permet d'utiliser React pour créer des applications mobiles.

## Installation de React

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
># Optionnel, normalement vite vous propose de lancer cette commande à votre place au moment de l'installation
> npm install
>
># On lance le serveur de dev
> npm run dev 
> ````

Pour couper le server de dev, vous pouvez simplement depuis le terminal faire Control + C.
Pour le relancer, `npm run dev`;


## Premiers pas avec React et Création de Components

Le point de départ de notre application est un simple fichier `index.html` contenant une div #root et un import de JS... et c'est tout ce dont nous avons besoin !

Par défault, nous avons un composant `App` qui représente l'application dans son intégralité.
Le fichier `main.jsx` récupère la div #root et `injecte` à l'intérieur notre App.

### Un component, c'est quoi ?
- une fonction Javascript qui retourne "un morceau d'HTML"
- on verra plus tard qu'un component à l'avantage d'être "isolé" et donc d'avoir sa propre logique (sans risque de débordements)

```jsx
function MonComponent() {
    return (
        <div>Yeah !</div>
    )
}
// La syntaxe "fonction fléchée" marche tout aussi bien !
const MonComponent = () => {
    return (
        <div>Yeah mais fléché !</div>
    )
}
```

>[!WARNING]
> Pour que ce "JSX" (Html dans du Javascript) fonctionne, il faut néamoins respecté quelques règles:
> - [ ] le component doit retourner UN SEUL élément Html (qui peut avoir des enfants) OU un `fragment` (<> </>)
> - [ ] si le component retourne plus d'une ligne de Jsx, il faudra que le Jsx soit entre parenthèse pour être identifié comme une seule valeur
> - [ ] l'attribut html `class` est renommé `className` (car "class" est un terme réservé en JS)
> - [ ] l'attribut html `for` est renommé `htmlFor` (car "for" est un terme réservé en JS)
> - [ ] les balises Html auto-fermantes DOIVENT avoir le `/` final (habituellement optionnel en HTML5)
> - [ ] pour passer du style à un élément, il faudra utiliser un objet Javascript avec en clés, les propriétés CSS (en camelCase), et en valeur, une string (ou number pour les pixels)
> - [ ] Si l'on souhait insérer du Javascript (fonction, variable) il faudra utiliser `{}`

```jsx
export const SomeForm = () => {
  return (
    <>
        {/* PERDU  ! */}
        <input class="form-control" for="firstname" style="background-color: blue">

        {/* Parfait ! */}
        <input className="form-control" htmlFor="firstname" style={{backgroundColor: "blue"}} />
    </>
  )
}
```


## Rappel sur les imports en Javascript
Pour importer un component ou une fonction d'un fichier depuis un autre on peut utiliser:
- un export (rend le module/la fonction importable)
- un import
Vous pouvez "généralement" compter sur votre IDE pour vous gérer les importations automatiquement.

```jsx
// Export
export function MonComponent {

}

// Import (depuis un autre fichier bien sûr)
import {MonComponent} from "./components/MonComponent"

// ---------------------- OU ----------------------------------

// import défault
function MonComponent {

}
// Export
export default MonComponent;
// Import (default)
import MonComponent from "./components/MonComponent"
````

Personnellement je préfère la syntaxte `{ MonComponent }` car elle est plus explicite

## Props (ou comment rendre les components dynamiques)

Vous pouvez "injecter" des props à un components.
Cela fonctionne (presque) de la même façon que des paramètres pour une fonction.

Notez que le SEUL paramètre est "props".

Props est un objet, donc pour accéder aux différents props, vous devez utiliser la syntaxe `props.montruc`.

```jsx
export const QuoteAlt = (props) => {
  return (
    <blockquote>
      <p>{props.quote}</p>
      <span>{props.author}</span>
    </blockquote>
  )
}
```

En revanche, ce n'est pas idéal car, quand on voit le code, on ne comprend pas bien quels sont les "props" attendus par le component.

Pour rendre le code plus explicite, on peut `destructurer` nos props.
Cela signifie que l'on "ouvre" notre objet props pour n'en garder que les clés qui nous intéressent.
```jsx
// ATTENTION: notez les {} autour des props !
export const Quote = ({author, quote}) => {
  return (
    <blockquote>
      <p>{quote}</p>
      <span>{author}</span>
    </blockquote>
  )
}


// Exemple d'utilisation du component dans un component parent
function App() {
  return (
    <>
      <Quote author="Jules Vernes" quote="Un truc" />
    </>
  )
}
```

On peut passer sous forme de "props" n'importe quelle donnée (string, bool, number etc...)
```jsx
function App() {
    const obj = {
        dico: "python?"
    };

  return (
    <>
      <MonComponent name="Hello" x={42} isAdmin={true} data={obj} />
    </>
  )
}
```

Si vous avez besoin de passez des attributs HTML (souvent, des classes CSS) aux éléments à l'intérieur d'un component,
il faudra là aussi passer par des props.

En jouant avec la concaténation, vous pouvez par exemple donner des classes CSS par défaut à un component, tout en laissant la possibilité
d'ajouter de nouvelles classes si besoin:

```jsx
const Card = ({classes}) => {
    return (
        // le component a toujours `card` et `p-3`, mais on ajoute plus de classes si besoin
        <div className={`card p-3 ${classes}`}> </div>
    )
}
```


Pour concaténer, plusieurs solutions:

```js
const world = "World!";

const avecQuotes = "Hello, " + world;
const avecBackticks = `Hello ${world}`;
```


### Et le reste !?
Si vous voulez que votre component puisse accépter un nombre inconnu d'attributs HTML en plus de ses props, vous pouvez utiliser le
"rest" des props et les dispatcher sur un élément Html:
```jsx
const Input = ({value, classes, ...rest}) => {
    return (
        <input value={value} className={classes} {...rest} />
    )
}

const Form = () => {
    return (
        <form>
            {/* // Required et "type" seront dans "...rest" et appliquer dans le component */}
            <Input value="coucou" classes="p-2" required type="hidden" />
        </form>
    )
}
````

### Les enfants
`children` est un props réservé qui se passe différement:
au lieu d'utiliser une forme `attr=value` vous pouvez simplement passer du Html/Components DANS 
l'appel de votre component.

```jsx
const Section = ({title, children}) => {
    return (
        <section>
            <h2>{title}</h2>
            {children}
        </section>
    )
}

const Page = () => {
    return (
        <Section title="props classique">
            Je suis le contenu de la section, on peut me récupérer avec le 
            props "children".
        </Section>
    )
```

> [!TLDR]
> D'une manière général, plus votre component accepte de props et plus il devient flexible.
> En revanche, il devient aussi potentiellement plus complexe à utiliser et maintenir.
>
> A vous de voir quand il est préférable d' ajouter un props à un component existant, ou simplement faire un nouveau component.

## Affichage conditionnel (if)
Contrairement aux autres framework JS qui proposents tous ou presque un mot clé permettant de rendre du Html sous condition, React ne propose pas
de `if`.

Pour obtenir l'équivalent d'un "If", il faudra alors ruser en "court circuitant" notre code.

```js
const isOk = true;
isOk && console.log("Je ne me lance que si la condition est vraie !")
```

Pour obtenir l'équivalent d'un "If"/"Else", c'est une expression ternaire qui est généralement employé.

```js
const currentUser = {firstname: "Alice"};
// Syntaxe ternaire: [condition] ? [A] : [B];
const welcomeMessage = currentUser ? "Bonjour utilisateur" : "Bonjour, connectez vous !";

// Equivalent de:
let welcomeMessage = "";
if (currentUser) {
    welcomeMessage = "Bonjour utilisateur";
} else {
    welcomeMessage = "Bonjour, connectez vous !";
}
```

Si vous avez un cas plus complexe à gérer, vous pouvez enchainer les ternaires mais cela nuira très certainement à la lisibilité du code...
Dans ce cas, réalisez votre logique dans le component, mais à l'extérieur de son retour JSX. Générer votre morceau conditionnel de JSX dans une variable intermédiaire (voir ci-dessous).



### Exemple Complet
```jsx
export const Dashboard = () => {
    const isAdmin = true;
    const isLoggedIn = true;

    // Gérer If/ElseIf/ElseIf...
    const count = 42;
    let jsxShunk;
    if (count > 10) {
        jsxShunk = <div>C'est beaucoup !</div>
    } else if (count < 0) {
        jsxShunk = <div><span>C'est peu...</span></div>
    } else {
        jsxShunk = null; // aucun affichage
    }

    return (
        <div>
            {/* // Equivalent de If */}
            {isAdmin && <div>Bonjour Administrateur</div>}

            {/* // If / Else */}
            {!isLoggedIn ? (
                <>
                <button>Se connecter</button>
                <button>S' inscrire</button>
                </>
            ) : <div>Se déconnecter</div>}

            {jsxShunk} // On Injecte notre morceau conditionnel de Jsx (Résultat du if/elseif/else)
        </div>
    );
}
````

## Boucles: répéter un Component

Une autre force de la programmation, c'est de pouvoir facilement répéter du code X fois.
Cela s'avère également très utile dans le contexte d'un framework JS.

Là encore, impossible d'utiliser un simple `for` comme on aurait pu s'y attendre, mais une solution existe.

En Javascript, il existe un certain nombre de méthodes sur les tableaux.

```js
const students = ["Alice", "Bob", "Charlie"];
const notes = [1, 5, 10];

// Map parcours le tableau, applique une "transformation" sur chaque élément, et génère un nouveau tableau
// On passe donc un callback (fonction) qui doit retourner la nouvelle valeur transformée
const lowerCaseNames = students.map((student) => student.toLowerCase());
const doubles = notes.map((note) => note * 2);

// Filter génère un nouveau tableau ne contenant que les éléments ayant passé un "test"
// On passe donc un callback (fonction) qui doit retourner un boolean
const goodMarks = notes.filter((note) => note >= 5);
```


Nous pouvons utiliser cela à notre avantage pour transformer une simple liste de prénoms en une suite d'élément JSX:
```jsx
const List = () => {
    const students = ["Alice", "Bob", "Charlie"];
    return (
        <ul>
            // Pour chaque étudiant, je veux un "li" avec son nom
            {students.map((student) => <li key={student}>{student}</li>)}
        </ul>
    )
}
```

>[!WARNING]
> Pour aider React à optimiser les performances en cas de changements (ajouts/suppression/modifications) dans la liste,
> nous devons veiller à donner une `key` unique à l'élément parent
> de chaque itération.
> Utiliser l'index de la boucle n'est pas une bonne pratique ! Et l'exemple ci-dessus ne gère pas le cas où deux étudiants
> auraient le même prénom...
>
> L'idéal étant d'utiliser un id/uuid.


### Cas plus complexe
Voici un pattern extrèmement puissant:

Nous savons que nos articles (provenant d'une API, ou en dur dans notre code) ont ce format:
```js
{
    id: 1,
    title: "Paradise Killer",
    image: "https://imgs.search.brave.com/kkBklH-85dKni9XXjW--La3PSo7H3K1ySk_rOsD3Dco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/cmFwdG9yLm5ldC9z/aXRlcy9kZWZhdWx0/L2ZpbGVzLzIwMjAt/MDgvUGFyYWRpc2VL/aWxsZXJfS2V5QXJ0/XzE5MjAoMSkuanBn",
    desc: "lorem ipsum",
},
```

Sachant cela, nous pouvez faire en sorte à ce que notre application React soit capable d'efficacement exploiter ces données bruts.

Nous créons un component `Card` qui s'attend à recevoir un titre, une image et une description (conformément à nos articles).
- Il n'affiche qu'un article... c'est TOUT
- Il n'a aucune connaissance du nombre total d'article, ni du contexte. Ça ne le regarde pas.

```jsx
export const Card = ({image, title, description}) => {
  return (
    <div className="card">
      <img src={image} className="card-img-top" alt="" />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  )
}
```


Nous créons un autre component `CardList` qui lui, ne reçoit qu'un props: une liste d'articles.
- C'est à lui de rendre le tout présentable et responsive
- C'est à lui d'afficher un message si la liste est vide

```jsx
export const CardList = ({ articles }) => {
  return (
    <div className="container">
      <div className="row gy-3">
        {/* // Nous pouvons même gérer le cas où la liste est vide */}
        {articles.length === 0 && <div>Nous n'avons pas d'articles actuellement</div>}

        {/* Pour chaque article, je veut une colonne Bootstrap contenant ma Card */}
        {articles
          .map(article => {
            return (
              <div className="col-md-4" key={article.id}>
                <Card title={article.title}
                  image={article.image}
                  description={article.desc}
                />
              </div>
            )
          })}
      </div>
    </div>
  )
}
```

Enfin, voici le résultat final:

```jsx
function App() {
  const articles = [
    {
      id: 1,
      title: "Paradise Killer",
      image: "https://imgs.search.brave.com/kkBklH-85dKni9XXjW--La3PSo7H3K1ySk_rOsD3Dco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/cmFwdG9yLm5ldC9z/aXRlcy9kZWZhdWx0/L2ZpbGVzLzIwMjAt/MDgvUGFyYWRpc2VL/aWxsZXJfS2V5QXJ0/XzE5MjAoMSkuanBn",
      desc: "lorem",
    },
    {
      id: 2,
      title: "Signalis",
      image: "https://imgs.search.brave.com/w4eDzImiZBVmhC3asYLO1Mgd607yzxwA-bqMj1g5nu8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuYWN0dWdhbWlu/Zy5uZXQvbWVkaWEv/MjAyMi8xMC9zaWdu/YWxpcy1rZXktYXJ0/LTMwMHgxNzAuanBn",
      desc: "lorem",
    },
    {
      id: 3,
      title: "Void Stranger",
      image: "coucou",
      desc: "lorem",
    },
  ];

  return (
    <>
      <Navbar />

      <CardList articles={articles} />


        {/* BONUS: On pourrait s'imaginer avoir plusieurs listes utilisant le mếme component */}
      <h2>Nos derniers articles</h2>
      <CardList articles={lastArticles} />

      <h2>TOP 10 des articles du site</h2>
      <CardList articles={topArticles} />
    </>
  )
}

```

Si l'on imagine que notre liste d'article vient d'une API, cela signifie que nous pouvons à présent piloter tout le contenu de l'application côté serveur sans nous
soucier des components qui gèrent la vue en interne.




