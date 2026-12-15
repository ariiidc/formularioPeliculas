import Pelicula from "./Pelicula";

const Peliculas = ({peliculas, borrarPelicula}) => {
    return (
        <ul className="justify-center md:justify-items-stretch items-center container mx-auto sm:grid sm:grid-cols-1 lg:grid-cols-4 lg:grid md:grid md:grid-cols-2" >
           {peliculas.map((pelicula) => <Pelicula borrarPelicula={borrarPelicula} key={`${pelicula.fecha}-${pelicula.hora}`} pelicula={pelicula} />)}
        </ul>
    );
};

export default Peliculas;