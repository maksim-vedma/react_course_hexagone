# useMemo et useCallback : Optimisation des performances

Ces deux hooks permettent d'optimiser les performances de vos composants en évitant des calculs ou des recréations inutiles.

## Le problème : recalculs inutiles

À chaque render d'un composant :
- Les fonctions sont recréées
- Les objets sont recréés
- Les calculs sont refaits

Cela peut causer des problèmes de performance, surtout avec des composants enfants qui reçoivent ces valeurs.

## useMemo : mémoriser une valeur calculée

`useMemo` permet de mémoriser le résultat d'un calcul coûteux. Le calcul n'est réexécuté que si ses dépendances changent.

### Syntaxe

```jsx
const valeurMemoisee = useMemo(() => {
  // Calcul coûteux
  return resultat;
}, [dependances]);
```

### Exemple concret

```jsx
import { useMemo, useState } from 'react';

function expensiveCalculation(n) {
  console.log('Calcul en cours...');
  return n * 2;
}

function Calculator({ count }) {
  // Sans useMemo : le calcul s'exécute à chaque render
  // const result = expensiveCalculation(count);
  
  // Avec useMemo : le calcul ne s'exécute que si count change
  const result = useMemo(() => expensiveCalculation(count), [count]);
  
  return <p>Résultat: {result}</p>;
}
```

### Cas d'usage classiques

**1. Filtrage de liste :**

```jsx
function ProductList({ products, filter }) {
  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [products, filter]);

  return (
    <ul>
      {filteredProducts.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}
```

**2. Objets dérivés :**

```jsx
function UserCard({ user }) {
  const fullName = useMemo(() => 
    `${user.firstname} ${user.lastname}`, 
    [user.firstname, user.lastname]
  );

  const userInitials = useMemo(() => 
    `${user.firstname[0]}${user.lastname[0]}`.toUpperCase(),
    [user.firstname, user.lastname]
  );

  return (
    <div>
      <h2>{fullName}</h2>
      <span>{userInitials}</span>
    </div>
  );
}
```

**3. Prévention des re-renders inutiles :**

```jsx
const ChildComponent = ({ config }) => {
  // Ce composant ne re-rend que si config change
  return <div>{config.title}</div>;
};

function Parent() {
  const [count, setCount] = useState(0);
  
  // Cet objet est recréé à chaque render du Parent
  // const config = { title: 'MonTitre', theme: 'dark' };
  
  // useMemo empêche la recréation sauf si les valeurs changent
  const config = useMemo(() => ({ 
    title: 'MonTitre', 
    theme: 'dark' 
  }), []);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>
        Incrémenter ({count})
      </button>
      <ChildComponent config={config} />
    </div>
  );
}
```

> [!TIP]
> Pour qu'un composant enfant ne re-rende pas, l'objet/valleur passé en props doit être exactement le même (même référence).

## useCallback : mémoriser une fonction

`useCallback` est similaire à useMemo mais，专门 pour les fonctions. Il retourne une version mémoïsée de la fonction qui ne change que si ses dépendances changent.

### Syntaxe

```jsx
const fonctionMemoisee = useCallback(() => {
  // Logique de la fonction
}, [dependances]);
```

### Exemple concret

```jsx
import { useCallback, useState } from 'react';

function Parent() {
  const [count, setCount] = useState(0);
  
  // Sans useCallback : une nouvelle fonction à chaque render
  // const handleClick = () => console.log('Click!');
  
  // Avec useCallback : même référence sauf si count change
  const handleClick = useCallback(() => {
    console.log('Compteur:', count);
  }, [count]);

  return <Child onClick={handleClick} />;
}

function Child({ onClick }) {
  return <button onClick={onClick}>Cliquer</button>;
}
```

### Cas d'usage classiques

**1. Optimisation des props passées à des enfants :**

```jsx
function Parent() {
  const [name, setName] = useState('');
  
  // Cette fonction change à chaque modification de name
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    console.log('Soumission:', name);
  }, [name]);

  return <Form onSubmit={handleSubmit} />;
}

const Form = React.memo(({ onSubmit }) => {
  console.log('Form render');
  return <form onSubmit={onSubmit}>...</form>;
});
```

**2. Utilisation dans des tableaux de dépendances :**

```jsx
function useLogger(value) {
  useEffect(() => {
    console.log('Value changed:', value);
  }, [value]);
}

function Parent() {
  const [count, setCount] = useState(0);
  
  // Si cette fonction est utilisée comme dépendance d'un useEffect,
  // elle ne doit pas changer à chaque render
  const logCount = useCallback(() => {
    console.log('Count:', count);
  }, [count]);

  useLogger(logCount);

  return <button onClick={() => setCount(c => c + 1)}>+</button>;
}
```

**3. Callbacks dans des listes :**

```jsx
function TodoList({ todos, onDelete }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

function TodoItem({ todo, onDelete }) {
  return (
    <li>
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>Supprimer</button>
    </li>
  );
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Acheter du pain' },
    { id: 2, text: 'Appeler le médecin' },
  ]);

  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  return <TodoList todos={todos} onDelete={handleDelete} />;
}
```

## useMemo vs useCallback

| Hook | Utilisation | Retourne |
|------|-------------|----------|
| `useMemo` | Valeur calculée | Le résultat du calcul |
| `useCallback` | Fonction | La fonction elle-même |

```jsx
// Ces deux formes sont équivalentes :
const fn1 = useCallback(() => console.log('hello'), []);
const fn2 = useMemo(() => () => console.log('hello'), []);
```

> [!WARNING]
> N'abusez pas de ces hooks ! Ils ont un coût. Utilisez-les uniquement quand :
> - Le calcul est réellement coûteux
> - Vous passez des objets/functions à des composants optimisés avec `React.memo`
> - La fonction est utilisée comme dépendance d'un autre hook

## Tableau récapitulatif

| Scénario | Solution |
|----------|----------|
| Calcul coûteux (filtre, tri, etc.) | `useMemo` |
| Objet passé à un enfant avec `React.memo` | `useMemo` |
| Fonction passée à un enfant | `useCallback` |
| Fonction utilisée comme dépendance | `useCallback` |
| Valeur simple (string, number) | Inutile dans la plupart des cas |

## Exemple complet

```jsx
import { useState, useMemo, useCallback } from 'react';

function App() {
  const [numbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [filter, setFilter] = useState('');
  const [multiplier, setMultiplier] = useState(1);

  // Calcul coûteux : ne s'exécute que si numbers ou filter change
  const filteredNumbers = useMemo(() => {
    return numbers.filter(n => n.toString().includes(filter));
  }, [numbers, filter]);

  // Résultat du calcul : ne change que si filteredNumbers ou multiplier change
  const result = useMemo(() => {
    return filteredNumbers.reduce((sum, n) => sum + n * multiplier, 0);
  }, [filteredNumbers, multiplier]);

  // Fonction pour reset : ne change jamais
  const handleReset = useCallback(() => {
    setFilter('');
    setMultiplier(1);
  }, []);

  return (
    <div>
      <input 
        value={filter} 
        onChange={e => setFilter(e.target.value)} 
        placeholder="Filtrer..."
      />
      <input 
        type="number" 
        value={multiplier}
        onChange={e => setMultiplier(Number(e.target.value))}
      />
      <p>Résultat: {result}</p>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
```
