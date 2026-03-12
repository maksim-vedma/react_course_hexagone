import { Carousel } from "./components/Carousel.jsx"
import {useState} from 'react';

import { Navbar } from "./components/Navbar.jsx"
import { CardList } from "./components/CardList.jsx"
import { Quote } from "./components/Quote.jsx"
import { Button } from "./components/Button.jsx"
import { Section } from "./components/Section.jsx"
import { Counter } from "./components/Counter.jsx"
import { PokemonForm } from "./components/PokemonForm.jsx";
import { PersonList } from "./components/PersonList.jsx";
import { Thermometer } from "./components/Thermometer.jsx";

function App() {
  const isAdmin = false;
  let students = ["Kevin", "Antoine", "Léa", "Eve"];

  const articles = [
    {
      id: 1,
      title: "Paradise Killer",
      image: "https://imgs.search.brave.com/kkBklH-85dKni9XXjW--La3PSo7H3K1ySk_rOsD3Dco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/cmFwdG9yLm5ldC9z/aXRlcy9kZWZhdWx0/L2ZpbGVzLzIwMjAt/MDgvUGFyYWRpc2VL/aWxsZXJfS2V5QXJ0/XzE5MjAoMSkuanBn",
      desc: "lorem",
      published: true,
    },
    {
      id: 2,
      title: "Signalis",
      image: "https://imgs.search.brave.com/w4eDzImiZBVmhC3asYLO1Mgd607yzxwA-bqMj1g5nu8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuYWN0dWdhbWlu/Zy5uZXQvbWVkaWEv/MjAyMi8xMC9zaWdu/YWxpcy1rZXktYXJ0/LTMwMHgxNzAuanBn",
      desc: "lorem",
      published: true,
    },
    {
      id: 3,
      title: "Void Stranger",
      image: "coucou",
      desc: "lorem",
      published: true,
    },
  ];

const [firstname, setFirstname] = useState("");

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <Counter max={10} min={0}/>
        <Counter initial={20} />
        {/* <PokemonForm /> */}
        <PersonList />

        <Thermometer initialTemperature={15} />
        <Thermometer initialTemperature={38} />
      </div>

      <Section title="Section 2" image="https://imgs.search.brave.com/E6EkYykKWEu0zO0fu7tBMuyWvBzinxjfS_RdZ1Ai1DE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMS5z/bmRjZG4uY29tL2Fy/dHdvcmtzLTAwMDIw/Nzc0NTMzNC1nMGt6/OXUtdDEwODB4MTA4/MC5qcGc">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste rerum natus debitis? Culpa accusamus fugiat ipsum, modi itaque incidunt quae, aut sit corrupti ut architecto, rem omnis! Assumenda, cupiditate ullam?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste rerum natus debitis? Culpa accusamus fugiat ipsum, modi itaque incidunt quae, aut sit corrupti ut architecto, rem omnis! Assumenda, cupiditate ullam?</p>
        <Button>CTA</Button>
      </Section>

      <div className="container">
        <Quote author="Jules Vernes" quote="Un truc" />
      </div>

      {/* <Carousel /> */}
      <CardList articles={articles} />
    </>
  )
}

export default App

