import mongoose from "mongoose";

const juegoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  plataforma: { type: String, required: true },
  genero: { type: String, required: true },
  fechaLanzamiento: { type: Date, required: true },
  puntuacion: { type: Number, required: true },
  
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },

  imagen: { type: String } // ← campo nuevo, no necesita required: false
});

export default mongoose.model("Juego", juegoSchema);
