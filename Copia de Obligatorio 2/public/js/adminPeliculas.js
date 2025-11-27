import { mostrar, ocultar, mostrarMensaje } from "./ui.js";
import { iniciarGeneros } from "./catalogo.js";
import { cargarPeliculas } from "./slider.js";

export function abrirModalNuevaPelicula() {
  const modal = document.getElementById("modalAmpliacion");
  if (!modal) return;

  const API_BASE = "http://localhost:3000";
  modal.innerHTML = `
    <div class="modal-content">
      <button class="cerrar" title="Cerrar">&times;</button>
      <div class="contenido">
        <h2>Nueva película</h2>

        <form id="formNuevaPeli" class="formPeli">
          <label>
            Título
            <input type="text" id="inpTituloPeli" required>
          </label>

          <label>
            Año / Fecha de lanzamiento
            <input type="text" id="inpFechaPeli" placeholder="e.g. 1982">
          </label>

          <label>
            Género
            <select id="inpGeneroPeli">
              <option value="1">Drama</option>
              <option value="2">Crimen</option>
              <option value="3">Psicológico</option>
            </select>
          </label>

          <label>
            Archivo poster (nombre de archivo)
            <input type="text" id="inpPosterPeli" placeholder="king-of-comedy.jpg">
          </label>

          <label>
            Archivo banner (nombre de archivo)
            <input type="text" id="inpBannerPeli" placeholder="king-of-comedy-banner.jpg">
          </label>

          <label>
            Descripción
            <textarea id="inpDescPeli" rows="4"></textarea>
          </label>

          <div class="accionesForm">
            <button type="submit" class="button">Guardar</button>
            <button type="button" id="btnCancelarNuevaPeli" class="buttonMini">Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const btnCerrar = modal.querySelector(".cerrar");
  const form = document.getElementById("formNuevaPeli");
  const btnCancelar = document.getElementById("btnCancelarNuevaPeli");

  mostrar(modal, "flex");

  btnCerrar.onclick = () => ocultar(modal);
  btnCancelar.onclick = () => ocultar(modal);

  form.onsubmit = (e) => {
    e.preventDefault();

    const titulo = document.getElementById("inpTituloPeli").value.trim();
    const fecha = document.getElementById("inpFechaPeli").value.trim();
    const genero = Number(document.getElementById("inpGeneroPeli").value);
    const poster = document.getElementById("inpPosterPeli").value.trim();
    const banner = document.getElementById("inpBannerPeli").value.trim();
    const descripcion = document.getElementById("inpDescPeli").value.trim();

    if (!titulo) {
      mostrarMensaje("El título es obligatorio");
      return;
    }
    if (!poster) {
      mostrarMensaje("El poster es obligatorio (nombre de archivo)");
      return;
    }

    const nuevaPeli = {
      idGenero: genero,
      titulo,
      fechaLanzamiento: fecha,
      poster,
      banner: banner || poster,
      descripcion,
    };

    fetch(`${API_BASE}/peliculas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevaPeli),
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((err) => {
            throw new Error(err.error || "Error al crear película");
          });
        }
        return res.json();
      })
      .then((peliculaCreada) => {
        mostrarMensaje("Película agregada");

        ocultar(modal);

        const hero = document.querySelector("#hero");
        if (hero) {
          cargarPeliculas(hero);
        }
        iniciarGeneros();
      })
      .catch((err) => {
        console.error("Error creando película:", err);
        mostrarMensaje("Error al crear película");
      });
  };
}