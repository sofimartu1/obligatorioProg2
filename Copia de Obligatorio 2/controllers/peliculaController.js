import {registrarPelicula, listarPeliculas, obtenerPelicula, actualizarPelicula, eliminarPelicula, buscarPeliculaPorTitulo} from '../services/peliculaService.js';

export const registrarPeliculaController = async (req, res) => {
  try {
    const nuevaPelicula = await registrarPelicula(req.body);
    res.status(201).send(nuevaPelicula);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

export const listarPeliculasController = async (req, res) => {
  try {
    const peliculas = await listarPeliculas();
    res.status(200).send(peliculas);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

export const obtenerPeliculaController = async (req, res) => {
  try {
    const pelicula = await obtenerPelicula(req.params.id);
    res.status(200).send(pelicula);
  } catch (error) {
    res.status(404).send(error.message);
  }
};

export const actualizarPeliculaController = async (req, res) => {
  try {
    const peliculaActualizada = await actualizarPelicula(req.params.id, req.body);
    res.status(201).send(peliculaActualizada);
  } catch (error) {
    res.status(400).send(error.message);
  }
};

export const eliminarPeliculaController = async (req, res) => {
  try {
    await eliminarPelicula(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(404).send(error.message);
  }
};

export const buscarPeliculaController = async (req, res) => {
  try {
    const { titulo } = req.params;
    const peliculas = await buscarPeliculaPorTitulo(titulo);
    res.status(200).send(peliculas);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};