import {
  registrarUsuario,
  listarUsuarios,
  obtenerUsuario,
  actualizarUsuario,
  eliminarUsuario,
  loginUsuario,
  obtenerFavoritos,
  agregarFavorito,
  eliminarFavorito,
  guardarComentario
} from "../services/usuarioService.js";

export const registrarUsuarioController = async (req, res) => {
  try {
    const nuevoUsuario = await registrarUsuario(req.body);
    res.status(201).send(nuevoUsuario);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const listarUsuariosController = async (_req, res) => {
  try {
    const usuarios = await listarUsuarios();
    res.status(200).send(usuarios);
  } catch (error) {
    res.status(500).send({ error: "Error interno del servidor" });
  }
};

export const obtenerUsuarioController = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await obtenerUsuario(id);
    if (!usuario) return res.status(404).send({ error: error.message });
    res.status(200).send(usuario);
  } catch (error) {
    res.status(500).send({ error: "Error interno del servidor" });
  }
};

export const actualizarUsuarioController = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioActualizado = await actualizarUsuario(id, req.body);
    if (!usuarioActualizado) return res.status(404).send({ error: error.message });
    res.status(200).send(usuarioActualizado);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const eliminarUsuarioController = async (req, res) => {
  try {
    const { id } = req.params;
    const ok = await eliminarUsuario(id);
    if (!ok) return res.status(404).send({ error: error.message });
    res.status(204).send();
  } catch (error) {
    res.status(500).send({ error: "Error interno del servidor" });
  }
};

export const loginUsuarioController = async (req, res) => {
  try {
    const id = await loginUsuario(req.body);
    res.status(200).send({ id });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const obtenerFavoritosController = async (req, res) => {
  try {
    const { id } = req.params;
    const favoritos = await obtenerFavoritos(id);
    res.status(200).send(favoritos);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const agregarFavoritoController = async (req, res) => {
  try {
    const { id } = req.params;
    const { peliculaId } = req.body;
    const favoritos = await agregarFavorito(id, peliculaId);
    res.status(200).send(favoritos);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const eliminarFavoritoController = async (req, res) => {
  try {
    const { id, peliculaId } = req.params;
    const favoritos = await eliminarFavorito(id, peliculaId);
    res.status(200).send(favoritos);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

export const guardarComentarioController = async (req, res) => {
    try {
        const { id, peliculaId } = req.params;
        const { comentario } = req.body;

        const favoritoActualizado = await guardarComentario(id, peliculaId, comentario);

        res.status(200).send(favoritoActualizado);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};