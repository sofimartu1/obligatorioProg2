import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import {
  registrarUsuarioController,
  listarUsuariosController,
  obtenerUsuarioController,
  eliminarUsuarioController,
  actualizarUsuarioController,
  loginUsuarioController,
  obtenerFavoritosController,
  agregarFavoritoController,
  eliminarFavoritoController,
  guardarComentarioController
} from './controllers/usuarioController.js';

import {
  registrarPeliculaController,
  listarPeliculasController,
  obtenerPeliculaController,
  actualizarPeliculaController,
  eliminarPeliculaController,
  buscarPeliculaController,
} from './controllers/peliculaController.js';

dotenv.config();

const app = express();

// 👇 importante para Render y para local
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// 🔌 Conexión a MongoDB Atlas
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("La conexión a MongoDB Atlas fue exitosa");
  })
  .catch((err) => {
    console.error("Error al conectar con MongoDB Atlas:", err);
  });

// Rutas usuario
app.post('/login', loginUsuarioController);
app.post('/usuarios', registrarUsuarioController);
app.get('/usuarios', listarUsuariosController);
app.get('/usuarios/:id', obtenerUsuarioController);
app.delete('/usuarios/:id', eliminarUsuarioController);
app.put('/usuarios/:id', actualizarUsuarioController);

// Rutas películas
app.post('/peliculas', registrarPeliculaController);
app.get('/peliculas', listarPeliculasController);
app.get('/peliculas/:id', obtenerPeliculaController);
app.put('/peliculas/:id', actualizarPeliculaController);
app.delete('/peliculas/:id', eliminarPeliculaController);

app.get("/peliculas/buscar/:titulo", buscarPeliculaController);

// Archivos estáticos (imágenes y front)
app.use("/imgs", express.static("data/imgs"));
app.use(express.static("public"));

// Favoritos
app.get('/usuarios/:id/favoritos', obtenerFavoritosController);
app.post('/usuarios/:id/favoritos', agregarFavoritoController);
app.delete('/usuarios/:id/favoritos/:peliculaId', eliminarFavoritoController);
app.put("/usuarios/:id/favoritos/:peliculaId/comentario", guardarComentarioController);

// Logger simple
app.use((req, res, next) => {
  console.log(`Método ${req.method} en la URL ${req.url}`);
  next();
});

// Levantar servidor
app.listen(PORT, () => {
  console.log("Servidor escuchando en el puerto " + PORT);
});
