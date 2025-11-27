import { mostrar, ocultar, mostrarMensaje } from "./ui.js";
import { agregarFavorito, eliminarFavorito } from "./favoritos.js";
import { getUsuarioId } from "./auth.js";

const API_BASE = "http://localhost:3000";

export function mostrarAmpliacion(idPelicula) {
  const modal = document.getElementById("modalAmpliacion");
  if (!modal) return;

  modal.innerHTML = `
    <div class="modal-content">
      <button class="cerrar" title="Cerrar">&times;</button>
      <div class="contenido">
        <p class="cargando">Cargando información...</p>
      </div>
    </div>
  `;

  const contenido = modal.querySelector(".contenido");
  const btnCerrar = modal.querySelector(".cerrar");

  mostrar(modal, "flex");
  btnCerrar.onclick = () => ocultar(modal);

  fetch(`${API_BASE}/peliculas/${idPelicula}`, {
    headers: { "Content-Type": "application/json" },
  })
    .then(res => {
      if (!res.ok) {
        return res.text().then(msg => {
          throw new Error(msg || "Error al obtener la película");
        });
      }
      return res.json();
    })
    .then(data => {
      contenido.innerHTML = `
        <div class="infoPelicula">
          <div class="headerPeli">
            <h2 id="tituloPeliTexto">${data.titulo}</h2>
            <div class="accionesPeli">
              <button id="btnEditarPeli" class="buttonMini">Editar</button>
              <button id="btnEliminarPeli" class="buttonMini buttonDanger oculto">Eliminar</button>
            </div>
          </div>

          <p>
            <strong>Estreno:</strong>
            <span id="fechaPeliTexto">${data.fechaLanzamiento || "Desconocida"}</span>
          </p>
          <p id="descripcionPeliTexto">
            ${data.descripcion || "Sin descripción disponible."}
          </p>

          <div id="videoContainer"></div>

          <button id="btnFavAmpliacion" class="button">+ Favoritos</button>

          <div class="comentarioContainer">
            <textarea id="comentarioPeli" placeholder="Escribí una reseña..." rows="2"></textarea>
            <button id="btnGuardarComentario" class="buttonMini">Guardar</button>
          </div>
        </div>
      `;

      const contenedorVideo = document.getElementById("videoContainer");
      const btnFav = document.getElementById("btnFavAmpliacion");
      const btnGuardar = document.getElementById("btnGuardarComentario");
      const inputComentario = document.getElementById("comentarioPeli");

      if (data.banner) {
        contenedorVideo.innerHTML = `
          <div class="contenedor-video">
            <img src="http://localhost:3000/imgs/${data.banner}" alt="Banner de ${data.titulo}" />
          </div>
        `;
      } else {
        contenedorVideo.innerHTML = `<p>No hay banner disponible</p>`;
      }

      const btnEditarPeli = document.getElementById("btnEditarPeli");
      const btnEliminarPeli = document.getElementById("btnEliminarPeli");
      const tituloPeliTexto = document.getElementById("tituloPeliTexto");
      const fechaPeliTexto = document.getElementById("fechaPeliTexto");
      const descripcionPeliTexto = document.getElementById("descripcionPeliTexto");

      let modoEdicion = false;
      let inputsEdicion = {};

      btnEditarPeli.onclick = () => {
        if (!modoEdicion) {
          modoEdicion = true;
          btnEditarPeli.textContent = "Guardar cambios";
          btnEliminarPeli.classList.remove("oculto");

          const inputTitulo = document.createElement("input");
          inputTitulo.type = "text";
          inputTitulo.value = data.titulo;
          inputTitulo.classList.add("input-editar");
          tituloPeliTexto.replaceWith(inputTitulo);

          const inputFecha = document.createElement("input");
          inputFecha.type = "text";
          inputFecha.value = data.fechaLanzamiento || "";
          inputFecha.classList.add("input-editar");
          fechaPeliTexto.replaceWith(inputFecha);

          const textareaDesc = document.createElement("textarea");
          textareaDesc.rows = 4;
          textareaDesc.value = data.descripcion || "";
          textareaDesc.classList.add("input-editar");
          descripcionPeliTexto.replaceWith(textareaDesc);

          inputsEdicion = {
            titulo: inputTitulo,
            fecha: inputFecha,
            descripcion: textareaDesc,
          };
        } else {
          const nuevoTitulo = inputsEdicion.titulo.value.trim();
          const nuevaFecha = inputsEdicion.fecha.value.trim();
          const nuevaDescripcion = inputsEdicion.descripcion.value.trim();

          if (!nuevoTitulo) {
            mostrarMensaje("El título no puede estar vacío");
            return;
          }

          fetch(`${API_BASE}/peliculas/${data._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              titulo: nuevoTitulo,
              fechaLanzamiento: nuevaFecha,
              descripcion: nuevaDescripcion,
            }),
          })
            .then(res => {
              if (!res.ok) {
                return res.json().then(err => {
                  throw new Error(err.error || "Error al actualizar película");
                });
              }
              return res.json();
            })
            .then(peliActualizada => {
              mostrarMensaje("Película actualizada");

              const nuevoTituloNodo = document.createElement("h2");
              nuevoTituloNodo.id = "tituloPeliTexto";
              nuevoTituloNodo.textContent = peliActualizada.titulo;

              const nuevaFechaNodo = document.createElement("span");
              nuevaFechaNodo.id = "fechaPeliTexto";
              nuevaFechaNodo.textContent =
                peliActualizada.fechaLanzamiento || "Desconocida";

              const nuevaDescNodo = document.createElement("p");
              nuevaDescNodo.id = "descripcionPeliTexto";
              nuevaDescNodo.textContent =
                peliActualizada.descripcion || "Sin descripción disponible.";

              inputsEdicion.titulo.replaceWith(nuevoTituloNodo);
              inputsEdicion.fecha.replaceWith(nuevaFechaNodo);
              inputsEdicion.descripcion.replaceWith(nuevaDescNodo);

              data.titulo = peliActualizada.titulo;
              data.fechaLanzamiento = peliActualizada.fechaLanzamiento;
              data.descripcion = peliActualizada.descripcion;

              modoEdicion = false;
              btnEditarPeli.textContent = "Editar";
              btnEliminarPeli.classList.add("oculto");
            })
            .catch(err => {
              console.error("Error al actualizar película:", err);
              mostrarMensaje("Error al actualizar película");
            });
        }
      };

      btnEliminarPeli.onclick = () => {
        if (document.getElementById("confirmEliminarPeli")) return;

        const infoPeli = contenido.querySelector(".infoPelicula");
        if (!infoPeli) return;

        const caja = document.createElement("div");
        caja.id = "confirmEliminarPeli";
        caja.classList.add("confirm-eliminar-peli");
        caja.innerHTML = `
          <p>¿Seguro que querés eliminar esta película del catálogo?</p>
          <div class="confirm-eliminar-acciones">
            <button type="button" id="btnConfirmarEliminar" class="buttonMini buttonDanger">
              Sí, eliminar
            </button>
            <button type="button" id="btnCancelarEliminar" class="buttonMini">
              Cancelar
            </button>
          </div>
        `;

        infoPeli.appendChild(caja);

        const btnConfirmar = caja.querySelector("#btnConfirmarEliminar");
        const btnCancelar = caja.querySelector("#btnCancelarEliminar");

        btnCancelar.onclick = () => {
          caja.remove();
        };

        btnConfirmar.onclick = () => {
          fetch(`${API_BASE}/peliculas/${data._id}`, {
            method: "DELETE",
          })
            .then(res => {
              if (!res.ok) {
                return res.text().then(msg => {
                  throw new Error(msg || "Error al eliminar película");
                });
              }
            })
            .then(() => {
              mostrarMensaje("Película eliminada");

              const card = document.querySelector(`.cardPeli[data-id="${data._id}"]`);
              if (card && card.parentElement) {
                card.parentElement.removeChild(card);
              }

              ocultar(modal);
              caja.remove();
            })
            .catch(err => {
              console.error("Error al eliminar película:", err);
              mostrarMensaje("Error al eliminar película");
              caja.remove();
            });
        };
      };

      const usuarioId = getUsuarioId();

      if (!usuarioId) {
        btnFav.onclick = () =>
          mostrarMensaje("Tenés que iniciar sesión para usar favoritos");
        btnGuardar.onclick = () =>
          mostrarMensaje("Tenés que iniciar sesión para comentar");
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
        .then(favoritos => {
          let favoritoExistente = favoritos.find(
            item => String(item.idPelicula) === String(data._id)
          );

          if (favoritoExistente) {
            btnFav.textContent = "Eliminar";
            btnFav.classList.add("activo");

            if (favoritoExistente.comentario) {
              inputComentario.value = favoritoExistente.comentario;
            }
          }

          btnFav.onclick = () => {
            if (btnFav.classList.contains("activo")) {
              eliminarFavorito(data._id);
              btnFav.textContent = "+ Favoritos";
              btnFav.classList.remove("activo");
              inputComentario.value = "";
              favoritoExistente = null;
            } else {
              agregarFavorito(data._id).then(() => {
              });
              btnFav.textContent = "Eliminar";
              btnFav.classList.add("activo");
            }
          };

          // Guardar comentario
          btnGuardar.onclick = () => {
            if (!favoritoExistente) {
              mostrarMensaje("Agregá la película a favoritos antes");
              return;
            }

            const nuevoComentario = inputComentario.value.trim();
            if (!nuevoComentario) {
              mostrarMensaje("Escribí un comentario antes de guardar");
              return;
            }

            fetch(
              `${API_BASE}/usuarios/${usuarioId}/favoritos/${data._id}/comentario`,
              {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  comentario: nuevoComentario,
                }),
              }
            )
              .then(res => {
                if (!res.ok) {
                  return res.json().then(err => {
                    throw new Error(
                      err.error || "Error al guardar comentario"
                    );
                  });
                }
                return res.json();
              })
              .then(favoritoActualizado => {
                favoritoExistente.comentario = favoritoActualizado.comentario;
                mostrarMensaje("Comentario guardado");
              })
              .catch(err => {
                console.error("Error al actualizar comentario:", err);
                mostrarMensaje("Error al guardar comentario");
              });
          };
        })
        .catch(err => {
          console.error("Error al obtener favoritos:", err);
          mostrarMensaje("Error al cargar favoritos", "error");
        });
    })
    .catch(err => {
      console.error(err);
      contenido.innerHTML = `<p style="color:white;">${err.message}</p>`;
    });
}