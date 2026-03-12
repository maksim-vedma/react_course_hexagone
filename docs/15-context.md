# Le Context API React

Le **Context API** permet de partager des données entre plusieurs composants sans avoir à les passer en props à chaque niveau (prop drilling).

## Pattern classique : Tout dans un fichier

La méthode recommandée est de créer un fichier qui contient :
1. Le contexte
2. Le provider
3. Un custom hook pour consommer le contexte

### Création du contexte (fichier UserContext.js)

```jsx
import { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser doit être utilisé à l\'intérieur de UserProvider');
  }
  return context;
}
```

## Utilisation dans l'application

### 1. Envelopper l'app avec le Provider

```jsx
import { UserProvider } from './UserContext';

function App() {
  return (
    <UserProvider>
      <MonApplication />
    </UserProvider>
  );
}
```

### 2. Consommer le contexte dans un composant

```jsx
import { useUser } from './UserContext';

function Header() {
  const { user, isAuthenticated, logout } = useUser();

  return (
    <header>
      {isAuthenticated ? (
        <div>
          <span>Bienvenue, {user.name}</span>
          <button onClick={logout}>Déconnexion</button>
        </div>
      ) : (
        <span>Veuillez vous connecter</span>
      )}
    </header>
  );
}
```

## Créer plusieurs contextes

```jsx
// ThemeContext.js
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme doit être utilisé à l\'intérieur de ThemeProvider');
  }
  return context;
}
```

## Combiner plusieurs providers

```jsx
function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <MonApplication />
      </ThemeProvider>
    </UserProvider>
  );
}
```

## Quand utiliser le Context ?

- **Oui** : Authentification, thème, langue, préférences utilisateur
- **Non** : Données très dynamiques (préférer useState ou state management)

## Résumé

- `createContext()` crée le contexte
- `<MonContext.Provider value={...}>` rend les valeurs disponibles
- `useContext(MonContext)` ou un custom hook récupère les valeurs
- Le pattern recommandé : tout dans un seul fichier avec un hook d'accès
