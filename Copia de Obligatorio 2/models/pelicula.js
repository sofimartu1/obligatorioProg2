import mongoose from 'mongoose';

let schema = mongoose.Schema;

let peliculaSchema = new schema({
    idGenero: { type: Number, required: true },
    titulo: { type: String, required: true },
    fechaLanzamiento: { type: String, required: true},
    poster: { type: String, required: true},
    banner: { type: String, required: true},
    descripcion: { type: String, required: true },
})

let Pelicula = mongoose.model("Pelicula", peliculaSchema)

export default Pelicula;