# Révision Javascript

### Import du JS

```html
// Juste avant la fermeture du body
<script src="monscript.js"></script>

// OU
// Solution moderne: dans la head SI on ajoute l'attribut HTML "defer"
<head>
    <script defer src="monscript.js"></script>
</head>

```

### Ajout d'Events sur la page
```html
// Pas joli joli...
<button onclick="mafonction()">Click me !!</button>
```
Favorisez plutôt un addEventListener classique:

```html
<button id="btn">Click me !!</button>
```
```js

const btn = document.getElementById('btn');
btn.addEventListener("click", mafonction);
```
Si vous avez besoin de passer un paramètre, utilisez une fontion fléchée (lambda):
```js
function increment(value) {
    console.log("Hello !");
}

btn.addEventListener('click', () => increment(5));

btn.addEventListener('contextmenu', (e) => {
    // On peut même récupérer l'Event en lui même pour le traiter.
    console.log(e)
    increment(42);
})

```
