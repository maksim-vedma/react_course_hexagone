# Rappel sur les imports en Javascript
Pour importer un component ou une fonction d'un fichier depuis un autre on peut utiliser:
- un export (rend le module/la fonction importable)
- un import
Vous pouvez "généralement" compter sur votre IDE pour vous gérer les importations automatiquement.

```jsx
// Export
export function MonComponent {

}

// Import (depuis un autre fichier bien sûr)
import {MonComponent} from "./components/MonComponent"

// ---------------------- OU ----------------------------------

// import défault
function MonComponent {

}
// Export
export default MonComponent;
// Import (default)
import MonComponent from "./components/MonComponent"
```

Personnellement je préfère la syntaxte `{ MonComponent }` car elle est plus explicite
