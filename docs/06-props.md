# Props (ou comment rendre les components dynamiques)

Vous pouvez "injecter" des props à un components.
Cela fonctionne (presque) de la même façon que des paramètres pour une fonction.

Notez que le SEUL paramètre est "props".

Props est un objet, donc pour accéder aux différents props, vous devez utiliser la syntaxe `props.montruc`.

```jsx
export const QuoteAlt = (props) => {
  return (
    <blockquote>
      <p>{props.quote}</p>
      <span>{props.author}</span>
    </blockquote>
  )
}
```

En revanche, ce n'est pas idéal car, quand on voit le code, on ne comprend pas bien quels sont les "props" attendus par le component.

Pour rendre le code plus explicite, on peut `destructurer` nos props.
Cela signifie que l'on "ouvre" notre objet props pour n'en garder que les clés qui nous intéressent.
```jsx
// ATTENTION: notez les {} autour des props !
export const Quote = ({author, quote}) => {
  return (
    <blockquote>
      <p>{quote}</p>
      <span>{author}</span>
    </blockquote>
  )
}


// Exemple d'utilisation du component dans un component parent
function App() {
  return (
    <>
      <Quote author="Jules Vernes" quote="Un truc" />
    </>
  )
}
```

On peut passer sous forme de "props" n'importe quelle donnée (string, bool, number etc...)
```jsx
function App() {
    const obj = {
        dico: "python?"
    };

  return (
    <>
      <MonComponent name="Hello" x={42} isAdmin={true} data={obj} />
    </>
  )
}
```

Si vous avez besoin de passez des attributs HTML (souvent, des classes CSS) aux éléments à l'intérieur d'un component,
il faudra là aussi passer par des props.

En jouant avec la concaténation, vous pouvez par exemple donner des classes CSS par défaut à un component, tout en laissant la possibilité
d'ajouter de nouvelles classes si besoin:

```jsx
const Card = ({classes}) => {
    return (
        // le component a toujours `card` et `p-3`, mais on ajoute plus de classes si besoin
        <div className={`card p-3 ${classes}`}> </div>
    )
}
```


Pour concaténer, plusieurs solutions:

```js
const world = "World!";

const avecQuotes = "Hello, " + world;
const avecBackticks = `Hello ${world}`;
```


### Et le reste !?
Si vous voulez que votre component puisse accépter un nombre inconnu d'attributs HTML en plus de ses props, vous pouvez utiliser le
"rest" des props et les dispatcher sur un élément Html:
```jsx
const Input = ({value, classes, ...rest}) => {
    return (
        <input value={value} className={classes} {...rest} />
    )
}

const Form = () => {
    return (
        <form>
            {/* // Required et "type" seront dans "...rest" et appliquer dans le component */}
            <Input value="coucou" classes="p-2" required type="hidden" />
        </form>
    )
}
```

### Les enfants
`children` est un props réservé qui se passe différement:
au lieu d'utiliser une forme `attr=value` vous pouvez simplement passer du Html/Components DANS 
l'appel de votre component.

```jsx
const Section = ({title, children}) => {
    return (
        <section>
            <h2>{title}</h2>
            {children}
        </section>
    )
}

const Page = () => {
    return (
        <Section title="props classique">
            <p>
                Je suis le contenu de la section, on peut me récupérer avec le 
                props "children".
            </p>
            <Button label="Read more"/>
        </Section>
    )
```

> [!TLDR]
> D'une manière général, plus votre component accepte de props et plus il devient flexible.
> En revanche, il devient aussi potentiellement plus complexe à utiliser et maintenir.
>
> A vous de voir quand il est préférable d' ajouter un props à un component existant, ou simplement faire un nouveau component.
