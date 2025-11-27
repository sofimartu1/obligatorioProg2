import mongoose from 'mongoose';

let schema = mongoose.Schema;

let usuarioSchema = new schema({
  nombre: { type: String, required: true, trim: true },
  email:  { type: String, required: true, trim: true, lowercase: true, unique: true },
  password: { type: String, required: true, minlength: 6 },
  favoritos: [
    {
        idPelicula: { type: mongoose.Schema.Types.ObjectId, ref: "Pelicula" },
        comentario: { type: String, default: "" }
    }]
}, { timestamps: true });

let Usuario = mongoose.model('Usuario', usuarioSchema);

export default Usuario;
