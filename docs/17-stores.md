# Les Stores : Gestion d'état globale

## Pourquoi un store plutôt que useState ou Context ?

### Les limites de `useState`

Avec `useState`, chaque composant possède sa propre copie de l'état. Quand plusieurs composants doivent partager la même donnée, vous devez :
- Remonter l'état au plus proche ancêtre commun
- Le passer en props à tous les composants enfants
- Ce qui速 créé du **prop drilling** (transmission de props à travers plusieurs niveaux)

### Les limites du Context

Le Context API améliore le prop drilling, mais présente des inconvénients :
- **Re-renders inutiles** : quand le contexte change, TOUS les composants qui le consomment se re-rendent
- **Difficile à scinder** : un seul contexte = toute la valeur doit changer ensemble
- **Syntaxe verbeuse** : boilerplate important (createContext, Provider, useContext, etc.)
- **Pas de middleware** : impossible de facilement ajouter du logging, de la persistence, etc.

### L'intérêt des stores

Les bibliothèques de stores (Zustand, Jotai, Redux Toolkit) apportent :
- **Syntaxe simple** : quelques lignes suffisent pour créer un store
- **Sélection fine** : chaque composant ne s'abonne qu'aux données qu'il utilise
- **Middleware intégré** : persistence, logging, time-travel debugging
- **Performances optimisées** : re-renders minimisés
- **Meilleure architecture** : sépare la logique métier de l'UI

> [!TIP]
> Pour les petites applications, Context suffit. Pour des applications moyennes à grandes, un store comme Zustand ou Jotai simplifie considérablement la maintenance.

---

# Zustand

> [Documentation officielle](https://zustand-demo.pmnd.rs/)

Zustand est une bibliothèque de gestion d'état minuscule (1KB) mais puissante. Elle utilise un pattern de store unique avec des hooks.

## Installation

```bash
npm install zustand
```

## Création d'un store

```jsx
import { create } from 'zustand';

const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

## Utilisation dans un composant

```jsx
function Counter() {
  const { count, increment, decrement } = useCounterStore();

  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={decrement}>-</button>
      <button onClick={increment}>+</button>
    </div>
  );
}
```

## Pattern recommandé : fichier dédié

Créez un fichier par domaine fonctionnel :

```jsx
// stores/userStore.js
import { create } from 'zustand';

export const useUserStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: (userData) => set({ 
    user: userData, 
    isAuthenticated: true 
  }),
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false 
  }),
}));
```

```jsx
// stores/cartStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (product) => set((state) => ({
        items: [...state.items, product]
      })),
      removeItem: (productId) => set((state) => ({
        items: state.items.filter(item => item.id !== productId)
      })),
      clearCart: () => set({ items: [] }),
    }),
    { name: 'cart-storage' }
  )
);
```

## Sélection fine (optimisation)

Zustand ne re-rend que lorsque la valeur sélectionnée change :

```jsx
function CartBadge() {
  // Ce composant ne re-rend que quand items.length change
  const itemCount = useCartStore((state) => state.items.length);
  
  return <span>{itemCount} articles</span>;
}

function CartTotal() {
  // Ce composant ne re-rend que quand total change
  const total = useCartStore((state) => 
    state.items.reduce((sum, item) => sum + item.price, 0)
  );
  
  return <p>Total: {total}€</p>;
}
```

## Actions asynchrones

```jsx
const useUserStore = create((set) => ({
  user: null,
  loading: false,
  error: null,

  fetchUser: async (userId) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/users/${userId}`);
      const user = await response.json();
      set({ user, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));
```

## Middleware

Zustand propose des middleware prêts à l'emploi :

### Persistence (localStorage)

Synchronise automatiquement les données du store avec le localStorage de l'utilisateur.

```jsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'my-app-storage' }
  )
);
```

### Logger (devtools)

Permet de suivre en direct l'état du store pour le débugger plus simplement.

```jsx
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    (set) => ({
      count: 0,
      increment: () => set((state) => ({ count: state.count + 1 })),
    }),
    { name: 'MyStore' }
  )
);
```

## Résumé Zustand

| Fonctionnalité | Syntaxe |
|-----------------|---------|
| Créer un store | `create((set) => ({ ... }))` |
| Lire une valeur | `useStore((state) => state.value)` |
| Modifier | `set({ value: newValue })` |
| Async | Fonctions asynchrones dans le store |
| Persistance | `persist()` middleware |

---

# Jotai

> [Documentation officielle](https://jotai.org/)

Jotai est une bibliothèque de gestion d'état atomique. Au lieu d'un store unique, vous créez des "atomes" qui représentent des portions d'état. Cela permet une granularité très fine et避免 les re-renders inutiles.

## Installation

```bash
npm install jotai
```

## Principe des atomes

Un atome est une unité d'état qui peut être lue et modifiée indépendamment. Les composants s'abonnent aux atomes dont ils ont besoin.

## Création d'atomes

```jsx
import { atom } from 'jotai';

const countAtom = atom(0);
const userAtom = atom(null);
const cartAtom = atom([]);
```

### Atome dérivé (computed)

```jsx
const doubledCountAtom = atom((get) => get(countAtom) * 2);

const totalPriceAtom = atom((get) => {
  const items = get(cartAtom);
  return items.reduce((sum, item) => sum + item.price, 0);
});
```

## Utilisation dans un composant

```jsx
import { useAtom } from 'jotai';

function Counter() {
  const [count, setCount] = useAtom(countAtom);

  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
```

## Pattern recommandé : fichier par domaine

```jsx
// atoms/userAtoms.js
import { atom } from 'jotai';

export const userAtom = atom(null);
export const isAuthenticatedAtom = atom((get) => get(userAtom) !== null);

// atoms/cartAtoms.js
import { atom } from 'jotai';

export const cartItemsAtom = atom([]);
export const cartCountAtom = atom((get) => get(cartItemsAtom).length);
export const cartTotalAtom = atom((get) => 
  get(cartItemsAtom).reduce((sum, item) => sum + item.price, 0)
);
```

## Atomes avec actions

```jsx
// atoms/counterAtoms.js
import { atom } from 'jotai';

const countAtom = atom(0);

const incrementAtom = atom(
  (get) => get(countAtom),
  (get, set, value = 1) => set(countAtom, get(countAtom) + value)
);

const decrementAtom = atom(
  (get) => get(countAtom),
  (get, set, value = 1) => set(countAtom, get(countAtom) - value)
);
```

```jsx
function Counter() {
  const [count] = useAtom(countAtom);
  const [, increment] = useAtom(incrementAtom);
  const [, decrement] = useAtom(decrementAtom);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => increment()}>+</button>
      <button onClick={() => decrement()}>-</button>
    </div>
  );
}
```

## Atomes asynchrones

```jsx
import { atom } from 'jotai';
import { fetchAtom } from 'jotai/utils';

const userIdAtom = atom('123');

const userAtom = fetchAtom(async (get) => {
  const id = get(userIdAtom);
  const response = await fetch(`/api/users/${id}`);
  return response.json();
});
```

```jsx
function UserProfile() {
  const [user] = useAtom(userAtom);
  
  if (!user) return <p>Chargement...</p>;
  
  return <div>{user.name}</div>;
}
```

## Atom Family (usine à atomes)

Pour créer des atomes dynamiques basés sur un paramètre :

```jsx
import { atom } from 'jotai';
import { atomFamily } from 'jotai/utils';

const todoAtomFamily = atomFamily((id) =>
  atom(null)
);

function TodoItem({ id }) {
  const [todo, setTodo] = useAtom(todoAtomFamily(id));
  // ...
}
```

## Combinaison d'atomes

```jsx
import { atom } from 'jotai';
import { combineAtoms } from 'jotai/utils';

const firstNameAtom = atom('John');
const lastNameAtom = atom('Doe');

const fullNameAtom = combineAtoms(
  firstNameAtom,
  lastNameAtom,
  (firstName, lastName) => `${firstName} ${lastName}`
);
```

## Résumé Jotai

| Fonctionnalité | Syntaxe |
|-----------------|---------|
| Créer un atome | `atom(initialValue)` |
| Atome dérivé | `atom((get) => ...)` |
| Lire/écrire | `useAtom(atom)` |
| Async | Fonctions async dans l'atome |
| Atom family | `atomFamily((param) => atom(...))` |

---

# Comparaison

| Critère | Zustand | Jotai |
|---------|---------|-------|
| Philosophie | Store unique | Atomes multiples |
| Syntaxe | Simple et directe | Orienté programmation fonctionnelle |
| Re-renders | Sélection fine | Abonnement atomique |
| Courbe d'apprentissage | Faible | Moyenne |
| Taille | ~1KB | ~3KB |
| TypeScript | Excellent | Excellent |
| Use case idéal | Applications monolithiques | Applications modulaires |

## Quand choisir quoi ?

- **Zustand** : solution simple et directe, parfaite pour la plupart des cas
- **Jotai** : idéal quand vous avez beaucoup d'états indépendants ou besoin d'une granularité fine

> [!TIP]
> Les deux bibliothèques coexistent bien ! Vous pouvez même utiliser les deux dans la même application si nécessaire.
