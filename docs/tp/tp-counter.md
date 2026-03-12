# TP Counter (useState)

Réaliser un component Counter qui permet de mettre à jour
un compteur en direct. Il nous faut:

- [ ] affichage de la valeur actuelle
- [ ] un bouton + 1
- [ ] un bouton + 5
- [ ] un bouton - 1
- [ ] un bouton - 5
- [ ] un bouton Reset

Dans un second temps:
- [ ] un bouton "hide" pour cacher/montrer le compteur
- [ ] si le "count" est plus grand que 10, on change la couleur du chiffre :)

Enfin, rendons notre component plus flexible, on doit pouvoir
définir pour chaque Counter:
- [ ] une valeur initiale
- [ ] une valeur min
- [ ] une valeur max

Utilisation de useState:
```jsx
import { useState } from "react";

export const MonComponent = () => {
    // [getter, setter] = useState(valeurInitiale);
    const [bidule, setBidule] = useState("");
}
```
