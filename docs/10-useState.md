# useState

`useState` est un des nombreux `hooks` que React met à notre disposition.

Les "hooks" sont des fonctions qui permettent d'intéragir et de se
greffer au système de réactivité de React.

> [!TIP]
> Tous les hooks commencent par "use", ce qui permet de les identifier facilement.

## useState

Le "state" est l'état d'un component.

Pour faire plus simple, il vous permet de créer une variable et d'en suivre dynamiquement les changements
afin de vous assurer qu'à chaque changement, le component sera bien re-rendu graphiquement.

Le State d'un component est "interne" et isolé, ce qui vous garanti que la présence de plusieurs instances 
d'un même component ne rentrent pas en conflit.

Utilisation de useState:
```jsx
import { useState } from "react";

export const MonComponent = () => {
    // [getter, setter] = useState(valeurInitiale);
    const [bidule, setBidule] = useState("");
}
```

On remarque que `useState` nous renvoi un tuple: un `getter` et un `setter`.

### Convention de nommage:
Il est bonne pratique de nommer le getter de la même façon que vous auriez nommez une variable
et le setter sera simplement préfixé d'un "set".

- getter: count, name, age...
- setter: setCount, setName, setAge...

### Utilisation du setter
On doit __forcément__ passer par le setter pour changer la valeur, sinon vous risquez de vite vous heurter à des comportements inattendus
et indésirables !

On imagine avoir un getter "count" et un setter "setCount":

- setCount(50) => la valeur de count devient 50
- setCount((prev) => prev + 1) => la valeur de count est incrémentée de 1

On peut donc soit imposer une nouvelle valeur, soit définir une nouvelle valeur qui dépend de la valeur actuelle (très fréquent !).
Dans ce second cas, il est NECESSAIRE de donner au setter une fonction fléchée:
```jsx
const [count, setCount ] = useState(0);

// setter((valeurPrécedente) => on retourne la prochaine valeur)
setCount((prev) => prev + 1);

// ou, sur plusieur lignes si vous avez une logique plus complexe
setCount((prev) => {
    if (prev < 50) {
        return prev + 1
    } else {
        return prev;
    }
});
```

### Exemples
```jsx
const [firstname, setFirstname] = useState("");
const [age, setAge] = useState(18);
const [isLoading, setIsLoading] = useState(false);

return (
    // On "toggle" un booléan à chaque clique
    <button onClick={() => setIsLoading(prev => !prev)}>Charger</button>

    // On incrémente un compteur
    <button onClick={() => setAge(prev => prev + 1)}>Bon anniversaire !</button>

    // On récupère une saisie utilisateur
    <input onChange={(e) => setFirstname(e.target.value)}
        value={firstname}
    />
    <button onClick={() => setFirstname("")}>Reset</button>
)
```


### Gestion des Objets et des Tableaux dans le State

#### Objets

Malheureusement il est impossible de simplement modifier un objet ou un tableau dans le state
car React n'est pas capable de détecter le changement.

Pour forcer la chose, nous sommes obliger de `remplacer` intégralement l'objet par un nouveau:

> [!ABSTRACT]
> C'est un peu comme si React pouvait identifier un oeuf uniquement à sa coquille:
> - si nous conservons le contenu, mais changeons la coquille, React comprendra que ce n'est "plus le même oeuf" !

```jsx
const [person, setPerson] = useState({
    firstname: "Bernard",
    age: 50,
    isOk: true,
});

const changeName = (newName) => {
    setPerson(prev => ({
        ...prev,
        firstname: newName,
    }));
}

const changeAge = (newAge) => {
    setPerson(prev => ({
        ...prev,
        age: newAge,
    }));
}
 
// Ou encore mieux !! Fonction générique:
// On l'utilisera ainsi: 
//
// <input onChange={(e) => onPersonChange("firstname", e.target.value)} />
// <input onChange={(e) => onPersonChange("isOk", e.target.checked)} type="checkbox" />
const onPersonChange = (key, value) => {
setPerson(prev => ({
    ...prev,
    [key]: value // la propriété à modifier est envoyée sous forme de paramètre !
}));
}

return (
    <input onChange={(e) => setPerson(prev => {
        // Je créé un nouvel objet (nouvelle coquille)
        return {
          ...prev, // Destructuration: je récupère le contenu de l'ancien objet
          firstname: e.target.value, // j'édite certains propriétés
        };
      })}
        value={person.firstname}
    />
)
```

#### Tableaux

Même problème (et solution !) pour les tableaux: il est nécessaire de reconstruire un nouveau tableau à chaque fois.

En revanche, ce n'est pas si difficile car les tableaux en JS possèdent de nombreuses méthodes qui retourne justement un nouveau tableau:
- filter: "filtre" un tableau en ne conservant que certains résultats
- map: transforme chaque élément d'un tableau et l'injecte dans un nouveau tableau
- slice: créer un nouveau tableau qui est une "tranche" du tableau d'origine (tableau.slice(0, 3) => on récupère uniquement les 4 premiers éléments)

```jsx
const [students, setStudents] = useState([]);

const add = (newStudent) => {
    setStudents(prev => ([
        ...students, // on récupère l'ancienne liste que l'on décompose
        newStudent, // on ajoute à la fin le nouvel élément
    ]));
}

// On "filtre" notre tableau en retirant les éléments indésirable
// ici, nous cherchons un étudiant en particulier: on garde tout SAUF lui
const remove = (studentToRemove) => {
    setStudents(prev => prev.filter(student => student !== studentToRemove));
}

const updateOne = (id, updatedStudent) => {
    setStudents(prev => prev.map(student => {
        // Si c'est le student que l'on cherche, on le remplace !
        if (student.id === updatedStudent.id) {
            return updatedStudent;
        }

        // Sinon, on ne touche à rien et on retourne l'élément tel quel
        return student;
    }));
}
```

## Transmition de State
Il est tout a fait possible de "transférer" un state sous forme de props: getter ET setters !

```jsx
export const TodoApp = () => {
    const [tasks, setTasks] = useState([]);

    const addTask = (newTask) => {
        setTasks(prev => [...prev, newTask]));
    }

    return (
        // On donne le getter
        <TaskList tasks={tasks}>

        // On peut avoir un enfant qui accepte un setter entier
        <TastForm setTasks={setTasks} />
        // Ou bien juste une fonction qui utilise le setter pour plus de contrôle
        <TastForm onSubmit={addTask} />
    )
}
```

> [!NOTE]
> On remarque qu'il est très simple de transférer de la donnée d'un component Parent à un enfant
> En revanche, impossible pour un component de transférer des données à un parent ou un "cousin" de même niveau
> Un pattern courant est donc d'avoir un parent "maître" de la données, qui "prète" l'information et les fonctions
> à ses enfants de façon très sélective (on ne donne à un enfant que le strict minimum).
> Exemple: 
> - la liste n'a besoin que du tableau de donnée pour les afficher
> - le formulaire d'ajout doit être capable de modifier le tableau (ajout) mais n'a pas besoin de la liste complète


