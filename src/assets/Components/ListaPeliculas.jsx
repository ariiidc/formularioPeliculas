import Pelicula from "./Pelicula";

const Peliculas = ({ peliculas, borrarPelicula }) => {
  return (
    <div><h2
        id="peliculas"
        className="text-center text-white font-bold text-xl my-5"
      >
        Películas ingresadas
      </h2>
      <ul className="justify-center md:justify-items-stretch items-center container mx-auto sm:grid sm:grid-cols-1 lg:grid-cols-4 lg:grid md:grid md:grid-cols-2">
        {peliculas.map((pelicula) => (
          <Pelicula
            borrarPelicula={borrarPelicula}
            key={pelicula.nombre}
            pelicula={pelicula}
          />
        ))}
      </ul></div>
      
  );
};

export default Peliculas;
