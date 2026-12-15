import { useForm } from "react-hook-form";
const Form = ({hacerPelicula}) => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  return (
    <div className="text-white flex min-h-screen flex-col p-5 justify-center">
      <form
        className="gap-4  bg-gray-800 rounded-2xl p-5 text-l justify-center items-center"
        onSubmit={handleSubmit(
          (pelicula) => hacerPelicula(pelicula),
          (errores) => {
            if (
              Object.values(errores).some((error) => error.type === "required")
            ) {
              alert("Completar todos los campos");
            }
          },
        )}
      >
        <h2 className="text-center text-cyan-700 pb-5 text-2xl font-bold">
          Pide tu película
        </h2>
        <div className="flex flex-col">
          <div className="flex flex-col">
            <label className="px-4" htmlFor="nombre">
              Ingresa el nombre
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Ej: Avengers: End Game"
              id="nombre"
              name="nombre"
              type="text"
              {...register("nombre", {
                required: "Nombre es obligatorio",
                minLength: { value: 1, message: "El minimo es 1 caracteres" },
                maxLength: { value: 50, message: "El maximo es 50 caracteres" },
              })}
            ></input>
            {errors.nombre && <p>{errors.nombre.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="descripcion">
              Ingresa una descripcion
            </label>
            <input
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              placeholder="Una breve descripcion"
              id="descripcion"
              name="descripcion"
              type="textarea"
              {...register("descripcion", {
                required: "descripcion es obligatorio",
                minLength: { value: 2, message: "El minimo es 2 caracteres" },
                maxLength: { value: 200, message: "El maximo es 200 caracteres" },
              })}
            ></input>
            {errors.descripcion && <p>{errors.descripcion.message}</p>}
          </div>
          <div className="flex flex-col">
            <label className="px-4" htmlFor="genero">
              Ingresa su genero
            </label>
            <select
              className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-cyan-950"
              id="genero"
              name="genero"
              type="text"
              {...register("genero", {
                required: "genero es obligatorio",
              })}
            >
                <option >Terror</option>
                <option>Comedia</option>
                <option>Ficcion</option>
                <option>Accion</option>
                <option>Drama</option>
                <option>Romance</option>
                <option>Infantil</option>
            </select>
            {errors.genero && <p>{errors.genero.message}</p>}
          </div>
        </div>

        <div className="mx-4 mt-4">
          <button
            className=" w-full bg-cyan-900 rounded-xl p-4 transition-colors duration-300 hover:bg-cyan-950"
            type="submit"
          >
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}


export default Form;
