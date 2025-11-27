import {
  crearPelicula,
  obtenerPeliculas,
  obtenerPeliculaPorId,
  actualizarPeliculaPorId,
  eliminarPeliculaPorId
} from '../repository/peliculaRepository.js';

export const registrarPelicula = async (data) => {
  const { titulo, fechaLanzamiento, poster, banner, idGenero } = data;

  if (!titulo || !fechaLanzamiento || !poster || !banner || idGenero === undefined) {
    throw new Error("titulo, fechaLanzamiento, poster, banner e idGenero son requeridos");
  }

  if (typeof idGenero !== "number") {
    throw new Error("idGenero debe ser un número");
  }

  if (idGenero < 0) {
    throw new Error("idGenero no puede ser negativo");
  }

  return await crearPelicula(data);
};

export const listarPeliculas = async () => {
  return await obtenerPeliculas();
};

export const obtenerPelicula = async (id) => {
  const pelicula = await obtenerPeliculaPorId(id);

  if (!pelicula) {
    throw new Error("Película no encontrada");
  }

  return pelicula;
};

export const actualizarPelicula = async (id, data) => {

  const pelicula = await obtenerPeliculaPorId(id);

  if (!pelicula) {
    throw new Error("Película no encontrada");
  }

  const peliculaActualizada = await actualizarPeliculaPorId(id, data);
  return peliculaActualizada;
};

export const eliminarPelicula = async (id) => {
  await eliminarPeliculaPorId(id);
};

export const buscarPeliculaPorTitulo = async (titulo) => {
  const pelis = await obtenerPeliculas();
  const filtradas = pelis.filter(p =>
    p.titulo.toLowerCase().includes(titulo.toLowerCase())
  );
  return filtradas;
};
