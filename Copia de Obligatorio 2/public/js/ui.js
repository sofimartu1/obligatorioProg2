export function mostrar(elemento, tipo = "block") {
  elemento.style.display = tipo;
}
export function ocultar(elemento) {
    elemento.style.display = "none";
}

export function mostrarMensaje(texto, duracion = 2000) {
  const msg = document.querySelector("#mensajeFlotante");
  msg.textContent = texto;
  msg.style.opacity = 1;

  setTimeout(function() {
    msg.style.opacity = 0;
  }, duracion);
}