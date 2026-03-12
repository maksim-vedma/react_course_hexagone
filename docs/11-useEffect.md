# useEffect: les effets secondaires

En résumé, `useEffect` permet d'exécuter des effets de bord (side effects) dans vos composants fonctionnels. 
On parle d'effet de bord pour tout ce qui "sort" du strict cadre du rendu de l'interface : 
- appels API
- abonnements à des événements,
- manipulation directe du DOM
- mise en place de timers (setTimeout, setInterval)
- nettoyage de ressources

## Syntaxe de base

Le Hook useEffect accepte deux arguments :

- [ ] Une fonction qui contient la logique de l'effet.
- [ ] Un tableau de dépendances (optionnel) qui détermine quand l'effet doit se déclencher.

```jsx
import { useEffect } from 'react';

function MonComposant() {
  useEffect(() => {
    // Votre code ici
  }, [dependances]); 
}
```

Sans dépendance, le useEffect s'exécute après **chaque** rendu du composant.

## Ŀes 3 cas de déclenchement

Le comportement de useEffect change radicalement selon ce que vous passez dans le tableau de dépendances.


| Dépendances | Comportement |
|-------------|--------------|
| `[]` | Une seule fois au montage (comme `componentDidMount`) |
| `[value]` | À chaque fois que `value` change |
|rien | Après chaque rendu |


### Cas n°1 : Pas de tableau de dépendances

L'effet s'exécute après chaque rendu du composant (au montage et à chaque mise à jour).

```jsx
useEffect(() => {
  console.log("Je m'exécute à CHAQUE rendu");
});
```

> [!ATTENTION]
> C'est un cas assez rare qui peut causer des problèmes de performance.


### Tableau de dépendances vide []
L'effet ne s'exécute qu'une seule fois, juste après le premier rendu (le "montage"). 
C'est idéal pour configurer des choses ou récupérer des données initiales.

```jsx
useEffect(() => {
  console.log("Je ne m'exécute qu'au montage (une seule fois)");
  // Exemple : Appel API initial
  fetchData();
}, []);
```

### Cas n°3 : Tableau avec des dépendances `[prop, state]`
L'effet s'exécute au montage, puis se redéclenche uniquement si l'une des valeurs du tableau change.

```jsx
const [count, setCount] = useState(0);

useEffect(() => {
  console.log("Le compteur a changé, il vaut maintenant :", count);
}, [count]); // L'effet observe 'count'
```

## Exemples concrets


### 1. Appel API au chargement

```jsx
import { useEffect, useState } from "react";

const UsersList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://api.example.com/users")
            .then(res => res.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            });
    }, []);  // Tableau vide: une seule fois au montage

    if (loading) return <p>Chargement...</p>;

    return (
        <ul>
            {users.map(user => <li key={user.id}>{user.name}</li>)}
        </ul>
    );
};
```

Autre exemple d'appel api, mais en utilisant la syntaxe "async/await":
```jsx
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Cela peut paraître contre-intuitif, mais on défini la fonciton asynchrone DANS le useEffect, juste avant de l'utiliser
    const fetchUser = async () => {
      const response = await fetch(`https://api.example.com/users/${userId}`);
      const data = await response.json();
      if (isMounted) setUser(data);
    };

    setIsLoading(true);
    fetchUser();
    setIsLoading(false);
  }, [userId]); // On relance l'appel UNIQUEMENT si l'userId change

  if (isLoading) return <p>Chargement...</p>;

  if (!user) return <p>Impossible de trouver cet utilisateur...</p>;

  return <div>Nom : {user.name}</div>;
}
```

### 2. Exécuter un effet quand une variable change

```jsx
const SearchBar = () => {
    const [query, setQuery] = useState("");

    useEffect(() => {
        console.log("L'utilisateur recherche:", query);
    }, [query]);  // S'exécute à chaque changement de query

    return (
        <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher..."
        />
    );
};
```

### 3. Timer (setInterval)

```jsx
const Chrono = () => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);

        // Nettoyage: essentiel pour éviter les fuites de mémoire
        return () => clearInterval(interval);
    }, []);  // Au montage uniquement

    return <p>Temps écoulé: {seconds} secondes</p>;
};
```

## Le retour de fonction (cleanup)

Quand votre effet retourne une fonction, React l'exécute avant le prochain effet ou au démontage du composant.

```jsx
useEffect(() => {
    const handler = () => console.log("Scroll!");

    window.addEventListener("scroll", handler);

    // Cleanup: au nettoyage
    return () => window.removeEventListener("scroll", handler);
}, []);
```

> [!WARNING]
> Toujours nettoyer les abonnements, listeners et timers pour éviter les fuites de mémoire!

## Erreurs fréquentes

### 1. Oublier le tableau de dépendances

```jsx
// ❌ Mauvais: effet à chaque rendu
useEffect(() => {
    setCount(count + 1);
});

// ✅ Bon: effet contrôlé
useEffect(() => {
    setCount(c => c + 1);
}, [count]);
```

### 2. Dépendances incorrectes

```jsx
const Calcul = ({ a, b }) => {
    const [result, setResult] = useState(0);

    useEffect(() => {
        setResult(a + b);
    }, [a, b]);  // Bien inclure toutes les valeurs utilisées dans l'effet

    return <p>Résultat: {result}</p>;
};
```

### 3. Stale closures

```jsx
const Counter = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            console.log("Count:", count); // ⚠️ count sera toujours 0!
        }, 1000);
        return () => clearInterval(timer);
    }, []);  // count n'est pas dans les dépendances

    // ✅ Solution: utiliser une fonction avec la valeur précédente
    useEffect(() => {
        const timer = setInterval(() => {
            setCount(c => console.log("Count:", c));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
};
```

## Résumé

| Scénario | Dépendances |
|----------|-------------|
| Appel API une seule fois | `[]` |
| Réagir à un changement de state | `[maVariable]` |
| Timer/Listener | `[]` + cleanup |
| Appels API à chaque changement | `[variable1, variable2]` |
