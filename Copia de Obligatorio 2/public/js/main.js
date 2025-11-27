// main.js
import { iniciarGeneros } from "./catalogo.js";
import { login, registrar } from "./auth.js";
import { mostrar, ocultar } from "./ui.js";
import { mostrarFavoritos } from "./favoritos.js";
import { cargarPeliculas } from "./slider.js";
import { mostrarAmpliacion } from "./ampliacion.js";
import { abrirModalNuevaPelicula } from "./adminPeliculas.js";

const API_BASE = "http://localhost:3000";

const hero = document.querySelector("#hero");

const loginPopUp = document.querySelector("#loginPopUp");
const divLogin = document.querySelector("#divLogin");
const inpEmail = document.querySelector("#inpEmail");
const inpPassword = document.querySelector("#inpPassword");
const btnLogin = document.querySelector("#btnLogin");
const error = document.querySelector("#error");

const divRegistrar = document.querySelector("#divRegistrar");
const inpEmailRegistrar = document.querySelector("#inpEmailRegistrar");
const inpPasswordRegistrar = document.querySelector("#inpPasswordRegistrar");
const inpNombreRegistrar = document.querySelector("#inpNombreRegistrar"); // 👈 NUEVO
const btnRegistrar = document.querySelector("#btnRegistrar");
const rError = document.querySelector("#rError");
const registrarse = document.querySelector("#registrar");
const loguearse = document.querySelector("#loguear");
const btnLogout = document.querySelector("#btnLogout");

const searchInput = document.querySelector("#searchInput");
const searchResults = document.querySelector("#searchResults");
const searchRow = searchResults.querySelector(".rowPeli");

registrarse.addEventListener("click", function () {
  ocultar(divLogin);
  mostrar(divRegistrar);
});

loguearse.addEventListener("click", function () {
  ocultar(divRegistrar);
  mostrar(divLogin);
});

function mostrarLogin() {
  mostrar(loginPopUp, "flex");
  mostrar(divLogin);
  ocultar(divRegistrar);
}

const divApp = document.querySelector("#divApp");

cargarPeliculas(hero);
iniciarGeneros();

/* LOGIN */
btnLogin.addEventListener("click", function () {
  let email = inpEmail.value;
  let pass = inpPassword.value;

  error.style.color = "#fff";
  error.textContent = "Ingresando...";

  login(email, pass).then(function (respuesta) {
    if (respuesta.ok) {
      const nombreGuardado =
        localStorage.getItem("nombreUsuario") || "Usuario";

      mostrarSaludoPantalla(nombreGuardado);

      error.textContent = "Login OK.";
      ocultar(loginPopUp);
      mostrar(divApp);
      mostrarFavoritos();
    } else {
      error.style.color = "#ff4b4b";
      error.textContent = "Error: " + respuesta.msg;
    }
  });
});


/* REGISTRO */
btnRegistrar.addEventListener("click", function () {
  let nombre = inpNombreRegistrar.value.trim();
  let email = inpEmailRegistrar.value.trim();
  let pass = inpPasswordRegistrar.value;

  if (!nombre) {
    rError.style.color = "#ff4b4b";
    rError.textContent = "Ingresá tu nombre";
    return;
  }

  rError.style.color = "#fff";
  rError.textContent = "Creando cuenta...";

  registrar(nombre, email, pass).then(function (respuesta) {
    if (respuesta.ok) {
      localStorage.setItem("nombreUsuario", nombre);

      rError.textContent = "Registro exitoso. Iniciá sesión.";
      ocultar(divRegistrar);
      mostrar(divLogin);
    } else {
      rError.style.color = "#ff4b4b";
      rError.textContent = "Error: " + respuesta.msg;
    }
  });
});


setTimeout(function () {
  mostrarLogin();
}, 2000);

/* LOGOUT */
btnLogout.addEventListener("click", function () {
  localStorage.removeItem("usuarioId");

  ocultar(divApp);
  mostrarLogin();

  console.log("Sesión cerrada");
});

/* SEARCHBAR: usa tu endpoint /peliculas/buscar/:titulo */
function buscarPeliculas(query) {
  fetch(`${API_BASE}/peliculas/buscar/${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(peliculas => {
      searchRow.innerHTML = "";

      if (!peliculas.length) {
        searchRow.innerHTML =
          "<p style='color:white;'>No se encontraron resultados</p>";
      } else {
        peliculas.forEach(peli => {
          const card = document.createElement("div");
          card.classList.add("cardPeli");
          card.innerHTML = `
            <img src="/data/imgs/${peli.poster}" alt="${peli.titulo}">
            <p>${peli.titulo}</p>
          `;
          card.dataset.id = peli._id;
          card.addEventListener("click", function () {
            mostrarAmpliacion(peli._id);
          });
          searchRow.appendChild(card);
        });
      }

      searchResults.style.display = "block";
    })
    .catch(err => console.error("Error en búsqueda:", err));
}

searchInput.addEventListener("keyup", () => {
  const query = searchInput.value;

  if (query !== "") {
    buscarPeliculas(query);
  } else {
    searchResults.style.display = "none";
    searchRow.innerHTML = "";
  }
});

const btnNuevaPeli = document.getElementById("btnNuevaPeli");
if (btnNuevaPeli) {
  btnNuevaPeli.addEventListener("click", abrirModalNuevaPelicula);
}

function mostrarSaludoPantalla(nombre) {
  const overlay = document.getElementById("saludoOverlay");
  const texto = document.getElementById("saludoTexto");
  if (!overlay || !texto) return;

  texto.textContent = `¡Hola, ${nombre}!`;

  // Lo mostramos en flex
  mostrar(overlay, "flex");

  // Forzamos un pequeño delay para que el transition de opacity se aplique
  overlay.style.opacity = 0;
  requestAnimationFrame(() => {
    overlay.style.opacity = 1;
  });

  // Lo dejamos visible un rato (2 segundos)
  setTimeout(() => {
    overlay.style.opacity = 0;

    // Cuando termina la animación de fade out, lo ocultamos
    setTimeout(() => {
      ocultar(overlay);
    }, 800); // mismo tiempo que el transition del CSS
  }, 1500);
}
