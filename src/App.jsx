import "./App.css";
import { useState } from "react";
import Form from "./assets/Components/Form";
import Peliculas from "./assets/Components/ListaPeliculas";

function App() {
  const guardado = localStorage.getItem("peliculas");

  const [peliculas, setPeliculas] = useState(
    guardado === null ? [] : JSON.parse(guardado),
  );
  const borrarPelicula = (nombrePelicula) => {
    const peliculasFiltradas = peliculas.filter((item) => item !== nombrePelicula);
    setPeliculas(peliculasFiltradas);
  };
  function hacerPelicula(pelicula) {
    const nuevasPeliculas = [...peliculas, pelicula];
    const existe = peliculas.some(
  (guardada) =>
    guardada.nombre.trim().toLowerCase() ===
    pelicula.nombre.trim().toLowerCase()
);
    if (existe) {
      alert("Lo siento, esa película ya existe");
    } else {
      setPeliculas(nuevasPeliculas);
      localStorage.setItem("peliculas", JSON.stringify(nuevasPeliculas));
      alert("Tu película ha sido guardada");
    }
  }
  return (
    <>
      <div className="">
        <main className="bg-gray-900">
          <section className="w-full flex flex-col md:container mx-auto md:grid grid-cols-2">
            <Form hacerPelicula={hacerPelicula}></Form>
          <div></div>
            <Peliculas peliculas={peliculas} borrarPelicula={borrarPelicula}></Peliculas>
          </section>
        </main>
      </div>
    </>
  );
}

export default App;

