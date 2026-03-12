# TP Todo App

Réaliser un component TodoApp qui permet:
- de lister des Tasks (tâches)
- d'ajouter de nouvelles Tasks
- de filtrer les Tasks par status (finies/en cours)
- de supprimer les Tasks termminées
- de supprimer une Task particulière


> [!SUMMARY]
> Voici une liste des composants attendus:
>
> - [ ] TodoApp est le component parent qui englobe toute l'application
> - [ ] TaskList représente la liste des Tasks uniquement
> - [ ] TaskItem représente un élément de la liste
>   - [ ] Affiche le label de la Task
>   - [ ] Un style distinct permet de facilement identifier le status de la Task (finie ? en cours ?)
>   - [ ] Pouvoir tagger la Task en "terminée" ou "en cours" (?)
>   - [ ] Un bouton doit pouvoir permettre de supprimer la Task en question
> - [ ] AddTodo est le component qui contient le formulaire d'ajout de Task
>   - [ ] Un champs de texte pour renseigner le nom d'une nouvelle Task
>   - [ ] Un bouton de validation pour valider la création d'une nouvelle Task

> [!TIP]
> Pour générer un id unique: 
> ```js
> const uuid = crypto.randomUUID();
> ````

> [!TIP]
> Vous n'êtes PAS obligés de découper l'application en components immédiatement !!
> La refactorisation peut être assez complexe en elle-même !


> [!ATTENTION]
> - [ ] Il ne faut pas que l'on puisse ajouter une Task qui n'a pas de nom (comment empêcher ça ?)
> - [ ] Un bouton doit permettre de supprimer toutes les Tasks "terminées"
> - [ ] Un bouton (?) doit permettre de n'afficher que les Tasks en cours (pas les "terminées")
