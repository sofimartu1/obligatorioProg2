// catalogo.js
import { mostrarAmpliacion } from "./ampliacion.js";

const API_BASE = "http://localhost:3000";

/**
 * Mapeo de idGenero a nombre visual. Ajustalo si tus idGenero son otros.
 */
const MAPA_GENEROS = {
  1: "Drama",
  2: "Crimen",
  3: "Trailer",
};

export function iniciarGeneros() {
  const sectGeneros = document.querySelector("#sectGeneros");
  if (!sectGeneros) return;

  // 👇 Esto limpia lo que ya había
  sectGeneros.innerHTML = "";

  fetch(`${API_BASE}/peliculas`)
    .then(res => res.json())
    .then(peliculas => {
      Object.entries(MAPA_GENEROS).forEach(([idGeneroStr, nombreGenero]) => {
        const idGenero = Number(idGeneroStr);
        const pelisGenero = peliculas.filter(p => p.idGenero === idGenero);

        if (!pelisGenero.length) return;

        const section = document.createElement("section");
        section.classList.add("sectPelis");
        section.innerHTML = `
          <h2>${nombreGenero}</h2>
          <div class="rowPeli"></div>
        `;
        sectGeneros.appendChild(section);
        const row = section.querySelector(".rowPeli");

        pelisGenero.forEach(peli => {
          const card = document.createElement("div");
          card.classList.add("cardPeli");
          card.dataset.id = peli._id;

          card.innerHTML = `
            <img src="/data/imgs/${peli.poster}" alt="${peli.titulo}">
            <p>${peli.titulo}</p>
          `;

          row.appendChild(card);

          card.addEventListener("click", function () {
            mostrarAmpliacion(peli._id);
          });
        });
      });
    })
    .catch(err => {
      console.error("Error cargando géneros:", err);
    });
}
