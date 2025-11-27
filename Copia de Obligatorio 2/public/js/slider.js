// slider.js
import { agregarFavorito } from "./favoritos.js";
import { mostrarAmpliacion } from "./ampliacion.js";

const API_BASE = "http://localhost:3000";

let indice = 0;
let peliculas = [];
let intervalo;

export function cargarPeliculas(hero) {
  fetch(`${API_BASE}/peliculas`)
    .then(res => res.json())
    .then(data => {
      // Tomo 5 pelis para el slider
      peliculas = data.slice(0, 5);
      if (!peliculas.length) return;
      crearDots(hero);
      mostrarImg(hero);
      iniciarSlider(hero);
      hero.addEventListener("mouseenter", () => clearInterval(intervalo));
      hero.addEventListener("mouseleave", () => iniciarSlider(hero));
    })
    .catch(err => console.error("Error al cargar películas:", err));
}

function crearDots(hero) {
  const dotsContainer = hero.querySelector("#dots");
  dotsContainer.innerHTML = "";

  peliculas.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    dot.addEventListener("click", () => {
      indice = i;
      mostrarImg(hero);
      clearInterval(intervalo);
      iniciarSlider(hero);
    });
    dotsContainer.appendChild(dot);
  });
}

function mostrarImg(hero) {
  if (peliculas.length === 0) return;

  hero.style.opacity = 0;
  setTimeout(() => {
    const pelicula = peliculas[indice];

    hero.style.backgroundImage = `url(/data/imgs/${pelicula.banner})`;
    const divHero = hero.querySelector(".divHero .content");

    divHero.innerHTML = `
      <h2>${pelicula.titulo}</h2>
      <p class="fechaPelicula"><strong>${pelicula.fechaLanzamiento || "Fecha desconocida"}</strong></p>
      <p class="overviewPelicula">${pelicula.descripcion}</p>
      <button class="button" id="btnVerMas">Ver más</button>
      <button class="button" id="btnFavorito">+ Favoritos</button>
    `;

    const btnVerMas = divHero.querySelector("#btnVerMas");
    const btnFavorito = divHero.querySelector("#btnFavorito");

    btnVerMas.addEventListener("click", () => mostrarAmpliacion(pelicula._id));

    btnFavorito.addEventListener("click", function () {
      agregarFavorito(pelicula._id);
    });

    actualizarDots(hero);
    hero.style.opacity = 1;
  }, 100);
}

function actualizarDots(hero) {
  const dots = hero.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === indice);
  });
}

function iniciarSlider(hero) {
  clearInterval(intervalo);
  intervalo = setInterval(() => {
    indice = (indice + 1) % peliculas.length;
    mostrarImg(hero);
  }, 5000);
}