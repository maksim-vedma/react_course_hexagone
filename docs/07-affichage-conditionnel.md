# Affichage conditionnel (if)
Contrairement aux autres framework JS qui proposents tous ou presque un mot clé permettant de rendre du Html sous condition, React ne propose pas
de `if`.

Pour obtenir l'équivalent d'un "If", il faudra alors ruser en "court circuitant" notre code.

```js
const isOk = true;
isOk && console.log("Je ne me lance que si la condition est vraie !")
```

Pour obtenir l'équivalent d'un "If"/"Else", c'est une expression ternaire qui est généralement employé.

```js
const currentUser = {firstname: "Alice"};
// Syntaxe ternaire: [condition] ? [A] : [B];
const welcomeMessage = currentUser ? "Bonjour utilisateur" : "Bonjour, connectez vous !";

// Equivalent de:
let welcomeMessage = "";
if (currentUser) {
    welcomeMessage = "Bonjour utilisateur";
} else {
    welcomeMessage = "Bonjour, connectez vous !";
}
```

Si vous avez un cas plus complexe à gérer, vous pouvez enchainer les ternaires mais cela nuira très certainement à la lisibilité du code...
Dans ce cas, réalisez votre logique dans le component, mais à l'extérieur de son retour JSX. Générer votre morceau conditionnel de JSX dans une variable intermédiaire (voir ci-dessous).



### Exemple Complet
```jsx
export const Dashboard = () => {
    const isAdmin = true;
    const isLoggedIn = true;

    // Gérer If/ElseIf/ElseIf...
    const count = 42;
    let jsxShunk;
    if (count > 10) {
        jsxShunk = <div>C'est beaucoup !</div>
    } else if (count < 0) {
        jsxShunk = <div><span>C'est peu...</span></div>
    } else {
        jsxShunk = null; // aucun affichage
    }

    return (
        <div>
            {/* // Equivalent de If */}
            {isAdmin && <div>Bonjour Administrateur</div>}

            {/* // If / Else */}
            {!isLoggedIn ? (
                <>
                <button>Se connecter</button>
                <button>S' inscrire</button>
                </>
            ) : <div>Se déconnecter</div>}

            {jsxShunk} // On Injecte notre morceau conditionnel de Jsx (Résultat du if/elseif/else)
        </div>
    );
}
```

