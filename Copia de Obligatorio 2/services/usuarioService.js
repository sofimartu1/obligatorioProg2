import { 
    crearUsuario, 
    obtenerUsuarios, 
    obtenerUsuarioPorId, 
    actualizarUsuarioPorId, 
    eliminarUsuarioPorId,
    buscarUsuarioPorEmail 
} from "../repository/usuarioRepository.js";

import { obtenerPeliculaPorId } from "../repository/peliculaRepository.js";

export const registrarUsuario = async (data) => {
    if (!data.nombre) {
        throw new Error("Nombre es requerido");
    }
    if (data.nombre.length < 3) {
        throw new Error("El nombre tiene que tener al menos 3 caracteres");
    }
    return await crearUsuario(data);
}

export const listarUsuarios = async () => {
    const usuarios = await obtenerUsuarios();
    if (usuarios.length === 0) {
        throw new Error("No hay usuarios para mostrar");
    }
    return usuarios;
}

export const obtenerUsuario = async (id) => {
    const usuario = await obtenerUsuarioPorId(id);
    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }
    return usuario;
}

export const actualizarUsuario = async (id, data) => {
    const usuario = await obtenerUsuarioPorId(id);
    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }
    if (data.nombre && data.nombre.length < 3) {
        throw new Error("El nombre tiene que tener al menos 3 caracteres");
    }
    return await actualizarUsuarioPorId(id, data);
}

export const eliminarUsuario = async (id) => {
    const usuario = await obtenerUsuarioPorId(id);
    if (!usuario) {
        throw new Error("Usuario no encontrado");
    }
    await eliminarUsuarioPorId(id);
    return true;
}

export const loginUsuario = async (data) => {
    if(!data.email || !data.password) {
        throw new Error ("Email y password son requeridos");
    }

    const usuario = await buscarUsuarioPorEmail(data.email);

    if(!usuario || usuario.password != data.password) {
        throw new Error ("Credenciales invaldias");
    }

    return usuario._id;
}

export const obtenerFavoritos = async (usuarioId) => {
  const usuario = await obtenerUsuarioPorId(usuarioId);

  if (!usuario) {
    throw new Error("Usuario no encontrado");
  }

  return usuario.favoritos || [];
};

export const agregarFavorito = async (usuarioId, peliculaId) => {
  const usuario = await obtenerUsuarioPorId(usuarioId);
  if (!usuario) throw new Error("Usuario no encontrado");

  const pelicula = await obtenerPeliculaPorId(peliculaId);
  if (!pelicula) throw new Error("Película no encontrada");

  if (!usuario.favoritos) {
    usuario.favoritos = [];
  }

  const yaExiste = usuario.favoritos.some(
    (fav) => fav.idPelicula.toString() === peliculaId.toString()
  );

  if (!yaExiste) {
    usuario.favoritos.push({
      idPelicula: peliculaId,
      comentario: "",
    });
  }

  const usuarioActualizado = await actualizarUsuarioPorId(usuarioId, usuario);
  return usuarioActualizado.favoritos;
};

export const eliminarFavorito = async (usuarioId, peliculaId) => {
  const usuario = await obtenerUsuarioPorId(usuarioId);
  if (!usuario) {
    throw new Error("Usuario no encontrado");
  }

  if (!usuario.favoritos) {
    usuario.favoritos = [];
  }

  usuario.favoritos = usuario.favoritos.filter(
    (fav) => fav.idPelicula.toString() !== peliculaId.toString()
  );

  const usuarioActualizado = await actualizarUsuarioPorId(usuarioId, usuario);
  return usuarioActualizado.favoritos;
};

export const guardarComentario = async (idUsuario, idPelicula, comentario) => {
    const usuario = await obtenerUsuarioPorId(idUsuario);
    if (!usuario) throw new Error("Usuario no encontrado");

    const fav = usuario.favoritos.find(f => 
        String(f.idPelicula) === String(idPelicula)
    );

    if (!fav) throw new Error("La película no está en favoritos");

    fav.comentario = comentario;

    await usuario.save();

    return fav;
};