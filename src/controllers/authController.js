import Usuario from "../models/Usuario.js";
import jwt from "jsonwebtoken";

const generarToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    // validar existencia
    const existente = await Usuario.findOne({ email });
    if (existente) return res.status(400).json({ mensaje: "Email ya registrado" });

    const nuevoUsuario = new Usuario({ nombre, email, password });
    await nuevoUsuario.save();

    const token = generarToken({ id: nuevoUsuario._id });

    res.status(201).json({
      usuario: { id: nuevoUsuario._id, nombre: nuevoUsuario.nombre, email: nuevoUsuario.email },
      token
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en registro", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({ email });
    if (!usuario) return res.status(400).json({ mensaje: "Credenciales inválidas" });

    const ok = await usuario.compararPassword(password);
    if (!ok) return res.status(400).json({ mensaje: "Credenciales inválidas" });

    const token = generarToken({ id: usuario._id });

    res.json({
      usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email },
      token
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en login", error: error.message });
  }
};
