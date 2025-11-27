import mongoose from "mongoose";
import dotenv from "dotenv";

import Pelicula from "../models/pelicula.js";
import peliculasData from "../data/dataPelis.js";

dotenv.config();

async function seedPeliculas() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Pelicula.deleteMany({});

    const peliculasAInsertar = peliculasData.map((p) => ({
      idGenero: p.id,
      titulo: p.title,
      fechaLanzamiento: String(p.year),
      poster: p.poster,
      banner: p.banner,
      descripcion: p.description
    }));

    await Pelicula.insertMany(peliculasAInsertar);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedPeliculas();