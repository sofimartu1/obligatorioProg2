import Pelicula from "../models/pelicula.js";

export const crearPelicula = async (data) => {
    const nueva = new Pelicula(data);
    return await nueva.save();
};

export const obtenerPeliculas = async () => {
    return await Pelicula.find();
};

export const obtenerPeliculaPorId = async (id) => {
    return await Pelicula.findById(id);
};

export const actualizarPeliculaPorId = async (id, data) => {
    return await Pelicula.findByIdAndUpdate(id, data, { new: true });
};

export const eliminarPeliculaPorId = async (id) => {
    return await Pelicula.findByIdAndDelete(id);
};
