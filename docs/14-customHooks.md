# Les Custom Hooks

Un **Custom Hook** est une fonction JavaScript qui utilise les Hooks React et qui permet d'extraire la logique réutilisable d'un composant.

## Pourquoi créer un Custom Hook ?

- Éviter la duplication de code entre composants
- Extraire la logique métier du composant
- Rendre le code plus lisible et maintenable

## Règles à respecter

1. **Son nom doit commencer par `use`** (convention React)
2. **Peut utiliser d'autres Hooks** (useState, useEffect, useRef, etc.)
3. **Est une fonction JavaScript classique**

## Exemple : Création de useCount

Voici un custom hook qui encapsule la logique d'un compteur :

```jsx
import { useState } from 'react';

function useCount(valeurInitial = 0) {
  const [count, setCount] = useState(valeurInitial);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(valeurInitial);

  return {
    count,
    setCount,
    increment,
    decrement,
    reset
  };
}
```

## Utilisation du hook

```jsx
function Compteur() {
  const { count, increment, decrement, reset } = useCount(10);

  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

## Version avec useRef pour un ID unique

Voici un autre exemple de custom hook qui génère des ID uniques :

```jsx
import { useRef } from 'react';

function useUniqueId() {
  const idRef = useRef(0);

  const getNextId = () => {
    idRef.current += 1;
    return `id-${idRef.current}`;
  };

  return { getNextId };
}

// Utilisation
function Liste() {
  const { getNextId } = useUniqueId();

  return (
    <ul>
      <li id={getNextId()}>Élément 1</li>
      <li id={getNextId()}>Élément 2</li>
      <li id={getNextId()}>Élément 3</li>
    </ul>
  );
}
```

## Résumé

- Un Custom Hook est une fonction qui utilise d'autres Hooks
- Son nom doit commencer par `use`
- Permet de partager de la logique entre composants
- Peut retourner ce que vous voulez (objets, fonctions, valeurs)
