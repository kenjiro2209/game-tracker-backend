import mongoose from "mongoose";
import bcrypt from "bcrypt";

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  creadoEn: { type: Date, default: Date.now }
});

// Hook para hashear la contraseña antes de guardar
usuarioSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Método para comparar password en login
usuarioSchema.methods.compararPassword = async function(passwordPlain) {
  return bcrypt.compare(passwordPlain, this.password);
};

export default mongoose.model("Usuario", usuarioSchema);
