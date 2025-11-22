import Juego from "../models/Juego.js";

// Obtener todos (igual que antes)
export const obtenerJuegos = async (req, res) => {
  try {
    const juegos = await Juego.find().populate("usuario", "nombre email");
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener los juegos" });
  }
};

// Crear (protege ruta con middleware)
export const crearJuego = async (req, res) => {
  try {
    const nuevoJuego = new Juego({ ...req.body, usuario: req.usuario.id });
    await nuevoJuego.save();
    res.status(201).json(nuevoJuego);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear el juego", error });
  }
};

// Actualizar (solo creador)
export const actualizarJuego = async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) return res.status(404).json({ mensaje: "Juego no encontrado" });

    if (juego.usuario.toString() !== req.usuario.id)
      return res.status(403).json({ mensaje: "No tienes permiso para editar este juego" });

    const juegoActualizado = await Juego.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(juegoActualizado);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar el juego" });
  }
};

// Eliminar (solo creador)
export const eliminarJuego = async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id);
    if (!juego) return res.status(404).json({ mensaje: "Juego no encontrado" });

    if (juego.usuario.toString() !== req.usuario.id)
      return res.status(403).json({ mensaje: "No tienes permiso para eliminar este juego" });

    await Juego.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Juego eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar el juego" });
  }
};
