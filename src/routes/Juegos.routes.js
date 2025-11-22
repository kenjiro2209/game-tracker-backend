import express from "express";
import { obtenerJuegos, crearJuego, actualizarJuego, eliminarJuego } from "../controllers/juegosController.js";
import { protegerRuta } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", obtenerJuegos);
router.post("/", protegerRuta, crearJuego);
router.put("/:id", protegerRuta, actualizarJuego);
router.delete("/:id", protegerRuta, eliminarJuego);

export default router;
