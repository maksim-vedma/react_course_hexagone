import { useState } from "react";

export const PokemonForm = ({ }) => {
  // const [person, setPerson] = useState({
  //   firstname: "Bernard",
  //   age: 50,
  // });
  //

  const [pokemon, setPokemon] = useState({
    level: 50, // champs nombre ?
    name: "Pikachu", // champs texte
    type: "Electric", // choix dans une liste (select)
    caught: true, // checkbox
  });

  const changePokeName = (newName) => {
    setPokemon(prev => ({
      ...prev,
      name: newName,
    }));
  }

  const changePokeType = (newType) => {
    setPokemon(prev => ({
      ...prev,
      type: newType,
    }));
  }

  const changePokeStatus = (wasCaught) => {
    setPokemon(prev => ({
      ...prev,
      caught: wasCaught,
    }));
  }

  const onPokemonChange = (key, value) => {
    setPokemon(prev => ({
      ...prev,
      [key]: value
    }));
  }


  return (
    <div>PersonForm component
      <div>Nom: {pokemon.name}</div>
      <div>Level: {pokemon.level}</div>
      <div>Type: {pokemon.type}</div>
      <div>Status: {pokemon.caught ? "OK" : "Nope"}</div>

      <input onChange={(e) => changePokeName(e.target.value)}
        value={pokemon.name}
      />

      <input name="name" onChange={(e) => onPokemonChange(e.target.name, e.target.value)}
        value={pokemon.name}
      />

      <select value={pokemon.type} onChange={(e) => changePokeType(e.target.value)}>
        <option value="electric">Electrique</option>
        <option value="fire">Feu</option>
        <option value="water">Eau</option>
      </select>

      <input type="checkbox" onChange={(e) => changePokeStatus(e.target.checked)}
        value={pokemon.caught}
      />
    </div>
  )
}
