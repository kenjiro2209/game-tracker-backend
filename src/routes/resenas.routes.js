import express from "express";
import { protegerRuta } from "../middlewares/authMiddleware.js";

import {
  obtenerResenasPorJuego,
  crearResena,
  actualizarResena,
  eliminarResena
} from "../controllers/resenasController.js";

const router = express.Router();

// Obtener reseñas por juego
router.get("/:juegoId", obtenerResenasPorJuego);

// Crear reseña
router.post("/", protegerRuta, crearResena);

// Actualizar reseña
router.put("/:id", protegerRuta, actualizarResena);

// Eliminar reseña
router.delete("/:id", protegerRuta, eliminarResena);

export default router;
