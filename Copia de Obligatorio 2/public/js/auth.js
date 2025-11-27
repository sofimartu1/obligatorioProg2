
const baseURL = "http://localhost:3000";

export let _token = "";
export let idUsuarioLogueado = null;

export function login(email, password, nombre) {
  return fetch(baseURL + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: email,
      password: password,
      nombre: nombre,
    }),
  })
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data && data.id) {
        idUsuarioLogueado = data.id;
        _token = data.id;

        localStorage.setItem("usuarioId", data.id);
        localStorage.setItem("token", _token);

        return { ok: true, id: data.id };
      } else {
        return {
          ok: false,
          msg: data.error || "El login no fue correcto",
        };
      }
    })
    .catch(function () {
      return { ok: false, msg: "Error de conexión" };
    });
}

export function registrar(nombre, email, password) {
  const nombreDesdeMail = email.split("@")[0] || "Usuario";
  const nombreFinal =
    nombre && nombre.trim() ? nombre.trim() : nombreDesdeMail;

  return fetch(baseURL + "/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre: nombreFinal,
      email: email,
      password: password,
    }),
  })
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data && data._id) {
        return {
          ok: true,
          msg: "Usuario creado con éxito",
        };
      } else {
        return {
          ok: false,
          msg: data.error || "El registro no fue correcto",
        };
      }
    })
    .catch(function () {
      return { ok: false, msg: "Error de conexión" };
    });
}

export function getToken() {
  return _token;
}

export function getUsuarioId() {
  if (!idUsuarioLogueado) {
    const guardado = localStorage.getItem("usuarioId");
    if (guardado) {
      idUsuarioLogueado = guardado;
    }
  }
  return idUsuarioLogueado;
}