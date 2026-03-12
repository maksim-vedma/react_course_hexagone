# Correction TP Todo App

Voici une correction détaillée pas à pas pour l'exercice Todo App.

## Structure des données

Avant de coder, définissons ce qu'est une "Task" (tâche) :

```javascript
// Une task est un objet avec :
{
  id: "un-identifiant-unique",  // Identifiant unique (UUID)
  label: "Nom de la tâche",      // Le nom de la tâche
  completed: false               // false = en cours, true = terminée
}
```

## Étape 1 : Component TaskItem

Ce component affiche une seule tâche avec :
- Le nom de la tâche
- Un style différent selon le statut (terminée ou non)
- Un bouton pour basculer le statut
- Un bouton pour supprimer la tâche

```jsx
// src/components/TaskItem.jsx

function TaskItem({ task, onToggle, onDelete }) {
  // task : l'objet tâche à afficher
  // onToggle : fonction appelée quand on clique pour changer le statut
  // onDelete : fonction appelée quand on clique pour supprimer

  return (
    <li className={`task-item ${task.completed ? "completed" : "pending"}`}>
      {/* 
        className dynamique :
        - Si completed = true → "task-item completed"
        - Si completed = false → "task-item pending"
        Cela permet d'appliquer un style différent selon le statut
      */}

      {/* Case à cocher pour basculer le statut */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {/* Le nom de la tâche */}
      <span className="task-label">{task.label}</span>

      {/* Bouton pour supprimer cette tâche spécifique */}
      <button onClick={() => onDelete(task.id)}>Supprimer</button>
    </li>
  );
}

export default TaskItem;
```

## Étape 2 : Component TaskList

Ce component affiche la liste de toutes les tâches.

```jsx
// src/components/TaskList.jsx
import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete }) {
  // tasks : tableau de toutes les tâches
  // onToggle et onDelete : transmis à chaque TaskItem

  return (
    <ul className="task-list">
      {/* 
        On parcourt le tableau tasks avec map()
        Pour chaque task, on crée un TaskItem
        Important : toujours mettre une clé (key) unique !
      */}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}  // Clé unique pour React (ici l'id)
          task={task}    // La tâche à afficher
          onToggle={onToggle}  // Fonction pour changer le statut
          onDelete={onDelete}  // Fonction pour supprimer
        />
      ))}
    </ul>
  );
}

export default TaskList;
```

## Étape 3 : Component AddTodo

Ce component contient le formulaire pour ajouter une nouvelle tâche.

```jsx
// src/components/AddTodo.jsx
import { useState } from "react";
import "./AddTodo.css";

function AddTodo({ onAdd }) {
  // onAdd : fonction appelée quand on valide le formulaire,
  // elle reçoit le label de la nouvelle tâche

  // State pour le champ de texte
  // useState est un Hook React qui permet de gérer l'état local
  const [label, setLabel] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    // On ne peut pas ajouter une tâche vide !
    // trim() enlève les espaces au début et à la fin
    if (!label.trim()) {
      return; // Ne rien faire si le champ est vide
    }

    // Appeler la fonction pour ajouter la tâche
    onAdd(label);

    // Réinitialiser le champ de texte
    setLabel("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-todo">
      {/* 
        Champ de texte pour le nom de la tâche
        value={label} : la valeur est liée au state
        onChange : mis à jour le state à chaque caractère tapé
      */}
      <input
        type="text"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Nom de la tâche..."
      />

      {/* Bouton de validation */}
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddTodo;
```

## Étape 4 : Component TodoApp (composant principal)

C'est le composant parent qui gère toute la logique de l'application.

```jsx
// src/App.jsx (ou src/components/TodoApp.jsx)
import { useState } from "react";
import TaskList from "./components/TaskList";
import AddTodo from "./components/AddTodo";
import "./App.css";

function TodoApp() {
  // ============================================
  // STATE : les données de l'application
  // ============================================

  // Tableau des tâches (state = données qui changent)
  const [tasks, setTasks] = useState([
    // Exemple de données initiales pour tester
    { id: "1", label: "Apprendre React", completed: false },
    { id: "2", label: "Faire les exercices", completed: true },
  ]);

  // Filtre actuel : "all", "pending", ou "completed"
  const [filter, setFilter] = useState("all");

  // ============================================
  // FONCTIONS pour modifier les tâches
  // ============================================

  // Ajouter une nouvelle tâche
  function addTask(label) {
    const newTask = {
      // crypto.randomUUID() génère un ID unique
      id: crypto.randomUUID(),
      label: label,
      completed: false, // Par défaut, une nouvelle tâche n'est pas terminée
    };

    // Important : ne pas modifier le tableau directement !
    // Utiliser setTasks avec un nouveau tableau
    setTasks(prev => [...prev, newTask]);
    // Equivalent à : setTasks(tasks.concat(newTask))
  }

  // Basculer le statut d'une tâche (terminée <-> en cours)
  function toggleTask(id) {
    // map() crée un nouveau tableau en modifiant uniquement la tâche concernée
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          // Inverser le statut : true → false, false → true
          return { ...task, completed: !task.completed };
        }
        return task; // Les autres tâches ne changent pas
      })
    );
  }

  // Supprimer une tâche spécifique
  function deleteTask(id) {
    // filter() crée un nouveau tableau SANS la tâche à supprimer
    setTasks(prev => prev.filter((task) => task.id !== id));
  }

  // Supprimer toutes les tâches terminées
  function deleteCompletedTasks() {
    // Garder seulement les tâches qui ne sont PAS terminées
    setTasks(prev => prev.filter((task) => !task.completed));
  }

  // ============================================
  // FILTRAGE des tâches
  // ============================================
  
  // Créer un tableau filtré selon le filtre actuel
  let filteredTasks = tasks;
  
  if (filter === "pending") {
    // Afficher seulement les tâches en cours
    filteredTasks = tasks.filter((task) => !task.completed);
  } else if (filter === "completed") {
    // Afficher seulement les tâches terminées
    filteredTasks = tasks.filter((task) => task.completed);
  }
  // "all" : on garde toutes les tâches

  return (
    <div className="app">
      <h1>Todo App</h1>

      {/* Component pour ajouter une tâche */}
      <AddTodo onAdd={addTask} />

      {/* 
        Boutons de filtre
        className={filter === "all" ? "active" : ""}
        Ajoute la classe "active" seulement si le filtre est actif
      */}
      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          Toutes
        </button>
        <button
          className={filter === "pending" ? "active" : ""}
          onClick={() => setFilter("pending")}
        >
          En cours
        </button>
        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          Terminées
        </button>
      </div>

      {/* Component pour afficher la liste */}
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

      {/* 
        Bouton pour supprimer les tâches terminées
        On n'affiche ce bouton que s'il y a des tâches terminées
      */}
      {tasks.some((task) => task.completed) && (
        <button onClick={deleteCompletedTasks} className="delete-completed">
          Supprimer les tâches terminées
        </button>
      )}
    </div>
  );
}

export default TodoApp;
```

## Résumé des points clés

### 1. **Props (propriétés)**
Les données passent des composants parents vers les enfants via les props :
```jsx
// Parent
<TaskList tasks={tasks} onToggle={toggleTask} />

// Enfant
function TaskList({ tasks, onToggle }) { ... }
```

### 2. **State (état)**
Utilisez `useState` pour les données qui changent :
```jsx
const [tasks, setTasks] = useState([]);
const [filter, setFilter] = useState("all");
```

### 3. **Ne pas modifier le state directement**
```javascript
// ❌ Incorrect - modification directe
tasks.push(newTask);

// ✅ Correct - créer un nouveau tableau
setTasks(prev => [...prev, newTask]);
```

### 4. **Keys dans les boucles**
Toujours mettre une clé unique avec `map()` :
```jsx
{tasks.map((task) => (
  <TaskItem key={task.id} ... />
))}
```

### 5. **Événements et formulaires**
- `onChange` pour les champs de texte
- `onSubmit` pour les formulaires
- `event.preventDefault()` pour empêcher le rechargement

### 6. **Condition d'affichage**
- Opérateur ternaire : `condition ? valeur1 : valeur2`
- && pour afficher conditionnellement : `{condition && <Element />}`
