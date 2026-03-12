# TP List (useState avec array)

Réaliser un component PersonList qui affiche dynamiquement une liste de personnes:

> [!TIP]
> La logique est presque la même que pour les states 
> de type Objet

- [ ] on a un "state" de type array: `["Alice", "Bob"]`
- [ ] affichage des personnes (string) dans une liste html (ul)

Dans un second temps:
- [ ] bouton "ajout" qui ajoute à la liste un nouveau prénom "New"
- [ ] bouton "retirer" qui supprime le dernier élément de la liste

Enfin: 
- [ ] un input qui permet de saisir le nom de la personne à ajouter
- [ ] quand on apppuie sur le bouton d'ajout, on ajoute une personne avec le prénom saisi dans le champs ci-dessus
- [ ] bouton "supprimer" en face de chaque prénom pour qu'on puisse retirer un élément en particulier

FINAL BOSS:
- [ ] le bouton "ajout"... bah... utilisez plutôt votre component Button à la place :D

```jsx
const [people, setPeople] =  useState(["alice", "bernard"]);
```
