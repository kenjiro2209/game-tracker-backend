import jwt from "jsonwebtoken";

export const protegerRuta = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ mensaje: "No autorizado - token faltante" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: payload.id }; // solo guardamos lo mínimo necesario
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: "Token inválido" });
  }
};
