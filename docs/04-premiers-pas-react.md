# Premiers pas avec React et Création de Components

Le point de départ de notre application est un simple fichier `index.html` contenant une div #root et un import de JS... et c'est tout ce dont nous avons besoin !

Par défault, nous avons un composant `App` qui représente l'application dans son intégralité.
Le fichier `main.jsx` récupère la div #root et `injecte` à l'intérieur notre App.

### Un component, c'est quoi ?
- une fonction Javascript qui retourne "un morceau d'HTML"
- on verra plus tard qu'un component à l'avantage d'être "isolé" et donc d'avoir sa propre logique (sans risque de débordements)

```jsx
function MonComponent() {
    return (
        <div>Yeah !</div>
    )
}
// La syntaxe "fonction fléchée" marche tout aussi bien !
const MonComponent = () => {
    return (
        <div>Yeah mais fléché !</div>
    )
}
```

>[!WARNING]
> Pour que ce "JSX" (Html dans du Javascript) fonctionne, il faut néamoins respecté quelques règles:
> - [ ] le component doit retourner UN SEUL élément Html (qui peut avoir des enfants) OU un `fragment` (<> </>)
> - [ ] si le component retourne plus d'une ligne de Jsx, il faudra que le Jsx soit entre parenthèse pour être identifié comme une seule valeur
> - [ ] l'attribut html `class` est renommé `className` (car "class" est un terme réservé en JS)
> - [ ] l'attribut html `for` est renommé `htmlFor` (car "for" est un terme réservé en JS)
> - [ ] les balises Html auto-fermantes DOIVENT avoir le `/` final (habituellement optionnel en HTML5)
> - [ ] pour passer du style à un élément, il faudra utiliser un objet Javascript avec en clés, les propriétés CSS (en camelCase), et en valeur, une string (ou number pour les pixels)
> - [ ] Si l'on souhait insérer du Javascript (fonction, variable) il faudra utiliser `{}`

```jsx
export const SomeForm = () => {
  return (
      {/* PERDU  ! */}
      <input class="form-control" for="firstname" style="background-color: blue">

      {/* Parfait ! */}
      <input className="form-control" htmlFor="firstname" style={{backgroundColor: "blue"}} />
  )
}
```

