import mongoose from "mongoose";

const resenaSchema = new mongoose.Schema({
  juego: { type: mongoose.Schema.Types.ObjectId, ref: "Juego", required: true },
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true }, // <-- nuevo campo
  autor: { type: String, required: true }, // puedes mantener un nombre para mostrar
  comentario: { type: String, required: true },
  puntuacion: { type: Number, min: 1, max: 10, required: true },
  fecha: { type: Date, default: Date.now }
});

export default mongoose.model("Resena", resenaSchema);
