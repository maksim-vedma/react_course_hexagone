# Boucles: répéter un Component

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
> nous devons veillez à donner une `key` unique à l'élément parent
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
      image: "https://imgs.search.brave.com/kkBklH-85dKni9XXjW--La3PSo7H3K1ySk_rOsD3Dco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/cmFwdG9yLm5ldC9z/aXRlcy9kZWZhdWx0/L2ZpbGVzLzIwMjAt/MDgvUGFyYWRpc2VL/aWxsZXJfS2V5QXJ0XzE5MjAoMSkuanBn",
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


