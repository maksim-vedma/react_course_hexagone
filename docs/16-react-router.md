# React Router : la navigation dans votre application

React Router est la bibliothèque standard pour gérer la navigation dans une application React. Elle permet de créer des routes, de naviguer entre les pages sans rechargement, et de gérer les URL dynamiques.

## Installation

Pour installer React Router, utilisez npm :

```bash
npm install react-router-dom
```

## Mise en place du Router

Le Router doit envelopper toute votre application. Dans votre fichier principal (typiquement `main.jsx` ou `index.jsx`) :

```jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const root = createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

> [!TIP]
> `BrowserRouter` utilise l'API History du navigateur pour synchroniser l'URL avec votre application.

## Création des Routes

Dans votre composant `App.jsx`, définissez vos routes avec le composant `Routes` et `Route` :

```jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
```

### Routes imbriquées

Vous pouvez également créer des routes imbriquées :

```jsx
<Routes>
  <Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
  </Route>
</Routes>
```

Pour afficher les routes enfants, utilisez `<Outlet />` dans le composant parent :

```jsx
import { Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  );
}
```

### Approche moderne avec `createBrowserRouter`

Depuis React Router v6.4+, l'approche recommandée utilise `createBrowserRouter` avec `RouterProvider`. Cette méthode offre des avantages supplémentaires comme les loaders et actions pour la gestion des données.

**Dans votre fichier principal (`main.jsx`) :**

```jsx
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

const root = createRoot(document.getElementById("root"));

root.render(<RouterProvider router={router} />);
```

**Avantages de cette approche :**
- Configuration centralisée des routes
- Support des loaders (pré-chargement de données)
- Support des actions (gestion de formulaires)
- Meilleure gestion des erreurs avec `errorElement`

**Routes imbriquées avec `createBrowserRouter` :**

```jsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },
]);
```

Pour afficher les enfants, utilisez `<Outlet />` dans le composant Layout :

```jsx
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav>...</nav>
      <Outlet />
    </div>
  );
}
```

## Architecture du projet

Une bonne pratique consiste à organiser vos pages dans un dossier `src/pages` :

```
src/
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── UserProfile.jsx
├── components/
│   ├── Navbar.jsx
│   └── Footer.jsx
├── App.jsx
└── main.jsx
```

### Exemple de structure avec composants

```jsx
// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user/:id" element={<UserProfile />} />
      </Routes>
    </>
  );
}
```

## Navigation avec Link

Pour naviguer sans recharger la page, utilisez le composant `Link` :

```jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/about">À propos</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
```

Pour des liens avec styles actifs :

```jsx
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? "active" : ""}
      >
        Accueil
      </NavLink>
    </nav>
  );
}
```

## Les Hooks de React Router

React Router fournit plusieurs hooks pour gérer la navigation et les informations de route.

### useParams

Permet de récupérer les paramètres dynamiques de l'URL.

```jsx
import { useParams } from "react-router-dom";

function UserProfile() {
  const { id } = useParams();
  
  return <h1>Profil de l'utilisateur #{id}</h1>;
}

// Route: /user/42 -> affiche "Profil de l'utilisateur #42"
```

**Exemple concret avec récupération de données :**

```jsx
import { useParams, useEffect, useState } from "react-router-dom";

function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://api.example.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <p>Chargement...</p>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

### useNavigate

Permet de naviguer programmatiquement (via du code).

```jsx
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Logique d'authentification...
    navigate("/dashboard");
  };

  return <button onClick={handleLogin}>Se connecter</button>;
}
```

**Navigation avec options :**

```jsx
const navigate = useNavigate();

// Remplacer l'historique (empêche le retour en arrière)
navigate("/home", { replace: true });

// Naviguer en arrière
navigate(-1);

// Naviguer deux pages en arrière
navigate(-2);
```

**Exemple concret : formulaire de création**

```jsx
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title: "Nouveau post" })
    });

    navigate("/posts");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Titre" />
      <button type="submit">Créer</button>
    </form>
  );
}
```

### useLocation

Retourne l'objet location actuel, contenant des informations sur l'URL.

```jsx
import { useLocation } from "react-router-dom";

function Analytics() {
  const location = useLocation();

  useEffect(() => {
    console.log("Page visitée:", location.pathname);
    // Envoyer l'analyse à votre service
  }, [location]);

  return <p>Vous êtes sur : {location.pathname}</p>;
}
```

**Objet location :**

```jsx
const location = useLocation();
// {
//   pathname: "/user/42/posts",
//   search: "?sort=date",
//   hash: "#comments",
//   state: { from: "/home" },
//   key: "abc123"
// }
```

**Exemple concret : navigation avec état**

```jsx
// Navigation avec état
navigate("/product", { state: { from: "homepage", promo: "summer50" } });

// Récupération de l'état
function Product() {
  const location = useLocation();
  const from = location.state?.from; // "homepage"
  
  return <p>Venus de : {from}</p>;
}
```

### useSearchParams

Permet de lire et modifier les paramètres de requête URL.

```jsx
import { useSearchParams } from "react-router-dom";

function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const query = searchParams.get("q") || "";
  const page = searchParams.get("page") || "1";

  return (
    <div>
      <input 
        value={query}
        onChange={(e) => setSearchParams({ q: e.target.value, page: "1" })}
      />
      <p>Recherche : {query}</p>
      <p>Page : {page}</p>
    </div>
  );
}
```

**Autres méthodes utiles :**

```jsx
const [searchParams, setSearchParams] = useSearchParams();

// Vérifier si un paramètre existe
searchParams.has("filter");

// Obtenir tous les valeurs d'un paramètre
searchParams.getAll("tag");

// Supprimer un paramètre
searchParams.delete("q");

// Mettre à jour plusieurs paramètres
setSearchParams({ q: "react", page: "2", sort: "asc" });
```

### useMatch

Permet de vérifier si l'URL actuelle correspond à un pattern donné.

```jsx
import { useMatch } from "react-router-dom";

function ActiveIndicator() {
  const match = useMatch("/about");
  
  return match ? <span className="active">✓</span> : null;
}
```

**Avec des paramètres dynamiques :**

```jsx
const match = useMatch("/user/:id/posts/:postId");
// match.params = { id: "42", postId: "15" }
```

### useRoutes

Permet de définir vos routes de manière déclarative (tableau instead de JSX).

```jsx
import { useRoutes } from "react-router-dom";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { 
    path: "/dashboard", 
    element: <Dashboard />,
    children: [
      { path: "profile", element: <Profile /> },
      { path: "settings", element: <Settings /> }
    ]
  }
];

function App() {
  const element = useRoutes(routes);
  return element;
}
```

## Route 404 (Not Found)

Gérez les pages inexistantes avec une route catch-all :

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

## Résumé des hooks

| Hook | Utilisation |
|------|-------------|
| `useParams` | Récupérer les paramètres d'URL (`:id`) |
| `useNavigate` | Naviguer programmatiquement |
| `useLocation` | Obtenir les infos sur l'URL actuelle |
| `useSearchParams` | Lire/modifier les query strings |
| `useMatch` | Vérifier si l'URL correspond à un pattern |
| `useRoutes` | Définir les routes en tableau |

## Pour aller plus loin

- **Lazy loading** : Utilisez `React.lazy()` et `<Suspense>` pour charger les pages à la demande
- **Protected routes** : Créez un composant wrapper qui vérifie l'authentification
- **Nested layouts** : Combinez les routes imbriquées avec plusieurs `Outlet`
