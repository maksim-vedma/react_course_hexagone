# useRef: références mutables

`useRef` est un Hook React qui permet de créer une **référence mutable** qui persiste entre les renders. Contrairement à `useState`, modifier une référence ne déclenche pas de nouveau rendu du composant.

## À quoi sert useRef ?

- Stocker une valeur qui change sans provoquer de re-render
- Accéder directement à un élément du DOM
- Stocker des valeurs qui doivent être préservées entre les renders sans être des données d'affichage

## Syntaxe de base

```jsx
import { useRef } from 'react';

function MonComposant() {
  const maRef = useRef(valeurInitiale);
  
  // Accéder à la valeur actuelle
  console.log(maRef.current);
  
  // Modifier la valeur
  maRef.current = nouvelleValeur;
}
```

## Cas d'utilisation courants

### 1. Stocker une valeur sans re-render

Utile quand vous avez besoin de suivre une valeur mais que vous ne voulez pas déclencher de rendu à chaque changement.

```jsx
const CompteurRendu = () => {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  renderCount.current++;

  return (
    <div>
      <p>Nombre de renders: {renderCount.current}</p>
      <button onClick={() => setCount(c => c + 1)}>Incrémenter</button>
    </div>
  );
};
```

### 2. Accéder à un élément du DOM

`useRef` permet d'obtenir une référence directe à un élément HTML.

```jsx
const InputFocus = () => {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClick}>Mettre le focus</button>
    </div>
  );
};
```

### 3. Stocker une valeur précédente (previous value)

Comparer une valeur avec sa valeur précédente.

```jsx
const PreviousValue = ({ value }) => {
  const prevRef = useRef();

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return <p>Précédent: {prevRef.current}, Actuel: {value}</p>;
};
```

### 4. Stocker un setInterval ou setTimeout

```jsx
const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    }
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <div>
      <p>Secondes: {seconds}</p>
      <button onClick={start}>Démarrer</button>
      <button onClick={stop}>Arrêter</button>
    </div>
  );
};
```

## useRef vs useState

| Caractéristique | useRef | useState |
|-----------------|--------|----------|
| Déclenche un re-render | Non | Oui |
| Persiste entre les renders | Oui | Oui |
| Utilisé pour l'affichage | Non | Oui |
| Valeur accessible via | `.current` | Variable directe |

## Résumé

- `useRef` crée une référence mutable qui ne provoque pas de re-render
- La valeur est accessible via `.current`
- Utile pour : accès DOM, compteurs de renders, timers, stockage de valeurs temporaires
- Contrairement à `useState`, ce n'est pas une donnée d'affichage
