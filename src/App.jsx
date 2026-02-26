import { Carousel } from "./components/Carousel.jsx"

import { Navbar } from "./components/Navbar.jsx"
import { CardList } from "./components/CardList.jsx"
import { Quote } from "./components/Quote.jsx"
import { Button } from "./components/Button.jsx"
import { Section } from "./components/Section.jsx"

function App() {
  const isAdmin = false;
  let students = ["Kevin", "Antoine", "Léa", "Eve"];

  const articles = [
    {
      title: "Paradise Killer",
      image: "https://imgs.search.brave.com/kkBklH-85dKni9XXjW--La3PSo7H3K1ySk_rOsD3Dco/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWNo/cmFwdG9yLm5ldC9z/aXRlcy9kZWZhdWx0/L2ZpbGVzLzIwMjAt/MDgvUGFyYWRpc2VL/aWxsZXJfS2V5QXJ0/XzE5MjAoMSkuanBn",
      desc: "lorem",
      published: true,
    },
    {
      title: "Signalis",
      image: "https://imgs.search.brave.com/w4eDzImiZBVmhC3asYLO1Mgd607yzxwA-bqMj1g5nu8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuYWN0dWdhbWlu/Zy5uZXQvbWVkaWEv/MjAyMi8xMC9zaWdu/YWxpcy1rZXktYXJ0/LTMwMHgxNzAuanBn",
      desc: "lorem",
      published: true,
    },
    {
      title: "Void Stranger",
      image: "coucou",
      desc: "lorem",
      published: true,
    },
  ];


  const studentsBis = students.map((student) => {
    return student + "COUCOU";
  });

  let template;
  if (isAdmin) {
    template = <CardList />
  } else if (false) {
    template = <div>Pas admin !</div>
  } else {
    template = ""
  }



  return (
    <>
      <ul>
        {/* // Boucle / Foreach */}
        {students.map((student, i) => <li>{i} : {student}</li>)}

        {/* // Boucle / Foreach (sur plusieurs lignes) */}
        {students.map((student) => {
          return (
            <li>{student}</li>
          )
        })}
      </ul>
      {template}

      {/* // If */}
      {isAdmin && <div>Coucou je suis admin</div>}

      {/* // If / Else */}
      {isAdmin ? (
        <>
          <div>Bonjour admin</div>
          <div>Bonjour admin</div>
          <div>Bonjour admin</div>
        </>
      ) : <div>Au revoir !</div>}

      <Navbar />

      <Button size="lg">
        Gros bouton par défaut !
      </Button>

      <Button color="danger" size="sm">
        Petit petit rouge
      </Button>
      <Section title="Section 1" image="https://imgs.search.brave.com/E6EkYykKWEu0zO0fu7tBMuyWvBzinxjfS_RdZ1Ai1DE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMS5z/bmRjZG4uY29tL2Fy/dHdvcmtzLTAwMDIw/Nzc0NTMzNC1nMGt6/OXUtdDEwODB4MTA4/MC5qcGc">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Adipisci explicabo sed harum dolore quis saepe expedita sunt eum. Distinctio odio magni eveniet accusamus voluptas repellendus debitis veniam vel repellat repudiandae?
      </Section>

      <Section title="Section 2" image="https://imgs.search.brave.com/E6EkYykKWEu0zO0fu7tBMuyWvBzinxjfS_RdZ1Ai1DE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pMS5z/bmRjZG4uY29tL2Fy/dHdvcmtzLTAwMDIw/Nzc0NTMzNC1nMGt6/OXUtdDEwODB4MTA4/MC5qcGc">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste rerum natus debitis? Culpa accusamus fugiat ipsum, modi itaque incidunt quae, aut sit corrupti ut architecto, rem omnis! Assumenda, cupiditate ullam?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste rerum natus debitis? Culpa accusamus fugiat ipsum, modi itaque incidunt quae, aut sit corrupti ut architecto, rem omnis! Assumenda, cupiditate ullam?</p>
        <Button>CTA</Button>
      </Section>

      <Quote author="Jules Vernes" quote="Un truc" />
      {/* <Button text="ACHETER !!!" color="danger" size="sm" className="ms-5" /> */}

      <Quote author="Jules Vernes" quote="Un truc" />
      {/* <Carousel /> */}
      <CardList articles={articles} />
    </>
  )
}

export default App

