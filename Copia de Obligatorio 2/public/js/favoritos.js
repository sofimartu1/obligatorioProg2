// favoritos.js
import { mostrarMensaje } from "./ui.js";
import { getUsuarioId } from "./auth.js";
import { mostrarAmpliacion } from "./ampliacion.js";

const API_BASE = "http://localhost:3000";

export let listaFavoritos = [];

/**
 * Agregar favorito: POST /usuarios/:id/favoritos con { peliculaId }
 * peliculaId = _id de la Pelicula
 */
export function agregarFavorito(peliculaId) {
  const usuarioId = getUsuarioId();
  if (!usuarioId) {
    mostrarMensaje("Tenés que iniciar sesión primero");
    return;
  }

  return fetch(`${API_BASE}/usuarios/${usuarioId}/favoritos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ peliculaId }),
  })
    .then(res => {
      if (!res.ok) {
        return res.json().then(err => {
          throw new Error(err.error || "Error al guardar");
        });
      }
      return res.json();
    })
    .then(favoritosActualizados => {
      listaFavoritos = favoritosActualizados;
      mostrarMensaje("Agregada a favoritos");
      mostrarFavoritos();
    })
    .catch(err => {
      console.error("Error al guardar favorito:", err);
      mostrarMensaje("Error al guardar", "error");
    });
}

/**
 * Eliminar favorito: DELETE /usuarios/:id/favoritos/:favoritoId
 * favoritoId = _id del objeto dentro de usuario.favoritos
 */
export function eliminarFavorito(peliculaId) {
  const usuarioId = getUsuarioId();
  if (!usuarioId) {
    mostrarMensaje("Tenés que iniciar sesión primero");
    return;
  }

  fetch(`http://localhost:3000/usuarios/${usuarioId}/favoritos/${peliculaId}`, {
    method: "DELETE",
  })
    .then((res) => {
      if (!res.ok) throw new Error("Error al eliminar");
      return res.json();
    })
    .then((favoritosActualizados) => {
      mostrarMensaje("Eliminado de favoritos");
      // podés usar favoritosActualizados si querés, pero lo más simple:
      mostrarFavoritos();
    })
    .catch((err) => {
      console.error("Error eliminando favorito:", err);
      mostrarMensaje("Error al eliminar", "error");
    });
}


/**
 * Mostrar favoritos en el grid #rowFavoritos
 */
export function mostrarFavoritos() {
  const contenedor = document.querySelector("#rowFavoritos");
  if (!contenedor) return;

  const usuarioId = getUsuarioId();
  if (!usuarioId) {
    contenedor.innerHTML = "<p>Iniciá sesión para ver tus favoritos.</p>";
    return;
  }

  fetch(`${API_BASE}/usuarios/${usuarioId}/favoritos`, {
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then(res => {
      if (!res.ok) {
        return res.text().then(msg => {
          throw new Error(msg || "Error al obtener favoritos");
        });
      }
      return res.json();
    })
    .then(async favoritos => {
      contenedor.innerHTML = "";

      if (!Array.isArray(favoritos) || favoritos.length === 0) {
        contenedor.innerHTML = "<p>No tenés favoritos todavía.</p>";
        return;
      }

      // Traigo la info de cada película referenciada
      const peliculasConFav = await Promise.all(
        favoritos.map(async fav => {
          try {
            const resPeli = await fetch(`${API_BASE}/peliculas/${fav.idPelicula}`);
            if (!resPeli.ok) return null;
            const peli = await resPeli.json();
            return { fav, peli };
          } catch {
            return null;
          }
        })
      );

      const itemsValidos = peliculasConFav.filter(item => item !== null);

      if (itemsValidos.length === 0) {
        contenedor.innerHTML = "<p>No se pudieron cargar tus favoritos.</p>";
        return;
      }

      itemsValidos.forEach(({ fav, peli }) => {
        const card = document.createElement("div");
        card.classList.add("cardFavorito");
        card.innerHTML = `
    <div class="btnEliminar" data-id="${fav.idPelicula}">
      &times;
    </div>
    <img src="http://localhost:3000/imgs/${peli.poster}" alt="${peli.titulo}">
    <p>${peli.titulo}</p>
  `;

        contenedor.appendChild(card);

        card.addEventListener("click", () => {
          mostrarAmpliacion(peli._id);
        });

        const btnEliminar = card.querySelector(".btnEliminar");
        btnEliminar.addEventListener("click", (e) => {
          e.stopPropagation();
          const peliculaId = btnEliminar.dataset.id;   // 👈 ahora es idPelicula
          eliminarFavorito(peliculaId);
        });
      });

    })
    .catch(err => {
      console.error("Error cargando favoritos:", err);
      mostrarMensaje("Error cargando favoritos", "error");
    });
}