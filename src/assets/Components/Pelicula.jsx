import { LuTrash2 } from "react-icons/lu";
const Pelicula = ({ pelicula, borrarPelicula }) => {
    return (
        <li className=" overflow-hidden bg-gray-700 text-white rounded-xl m-5">
            <div className="bg-cyan-700 p-5 text-center flex items-center">
                <img width="50" className="rounded-full mr-2">
                </img>
                <p>Dueño: {pelicula.nombre} {pelicula.apellido}</p>
              </div>
              <div className="p-5">
                <p>Fecha: {pelicula.fecha}</p>
                <p>Hora: {pelicula.hora}</p>
                <p>Sintomas: {pelicula.sintomas}</p>
              </div>
              <button
                onClick={() => {
                  borrarPelicula(pelicula);
                }}
                className=" bg-cyan-700 justify-end  p-3 rounded-xl m-5"
                type="button"
              >
                <LuTrash2 />
              </button>
            </li>
    );
};

export default Pelicula;