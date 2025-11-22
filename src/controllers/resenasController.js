import Resena from "../models/Resena.js";

// Obtener reseñas por juego
export const obtenerResenasPorJuego = async (req, res) => {
  try {
    const { juegoId } = req.params;

    const resenas = await Resena.find({ juego: juegoId })
      .populate("usuario", "nombre");

    res.json(resenas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener reseñas del juego" });
  }
};

// Crear reseña
export const crearResena = async (req, res) => {
  try {
    const nuevaResena = new Resena({ ...req.body, usuario: req.usuario.id });
    await nuevaResena.save();
    res.status(201).json(nuevaResena);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al crear la reseña", error: error.message });
  }
};

// Actualizar reseña
export const actualizarResena = async (req, res) => {
  try {
    const resena = await Resena.findById(req.params.id);
    if (!resena) return res.status(404).json({ mensaje: "Reseña no encontrada" });

    if (resena.usuario.toString() !== req.usuario.id)
      return res.status(403).json({ mensaje: "No tienes permiso para editar esta reseña" });

    const resenaActualizada = await Resena.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(resenaActualizada);
  } catch (error) {
    res.status(400).json({ mensaje: "Error al actualizar la reseña" });
  }
};

// Eliminar reseña
export const eliminarResena = async (req, res) => {
  try {
    const resena = await Resena.findById(req.params.id);
    if (!resena) return res.status(404).json({ mensaje: "Reseña no encontrada" });

    if (resena.usuario.toString() !== req.usuario.id)
      return res.status(403).json({ mensaje: "No tienes permiso para eliminar esta reseña" });

    await Resena.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Reseña eliminada correctamente" });
  } catch (error) {
    res.status(400).json({ mensaje: "Error al eliminar la reseña" });
  }
};
