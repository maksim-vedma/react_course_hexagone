import { useState } from "react";
import { Button } from "./Button";

export const PersonList = ({ }) => {
  const [people, setPeople] = useState(["alice", "bernard", "Charlie"]);
  const [name, setName] = useState("");

  // TODO fonction "ajout"
  const add = (newPerson) => {
    if (name !== "") {
      setPeople((prev) => [...prev, newPerson]);
    }
  }

  const remove = (item) => {
    setPeople((prev) => prev.filter(person => person !== item));
  }

  const removeLast = () => {
    setPeople((prev) => prev.slice(0, -1));
  }

  // TODO fonction "retirer"

  return (
    // TODO afficher une liste avec les prénoms
    <div>
      <h2>Liste de personnes</h2>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <Button onClick={() => add(name)}>Ajouter une personne</Button>
      <button onClick={() => removeLast()}>Retirer le dernier</button>
      <ul>
        {people.map((person, index) => (
          <li key={index}>
            <PersonCard person={person} onDelete={() => remove(person)} />
          </li>
        ))}
      </ul>
    </div>
  )
}

const PersonCard = ({person, onDelete}) => {
  return (
    <article>
      <span>{person}</span>
      <button onClick={onDelete}>DELETE</button>
    </article>
  )

}
