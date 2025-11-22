import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import conectarDB from "./config/db.js";
import juegosRoutes from "./routes/Juegos.routes.js";
import resenasRoutes from "./routes/resenas.routes.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Necesario para rutas absolutas (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Conectar DB
conectarDB();

// Servir imágenes correctamente
app.use("/uploads", express.static(path.join(__dirname, "../public")));

console.log("📁 SERVING IMAGES FROM:", path.join(__dirname, "../public"));

// Rutas API
app.use("/api/juegos", juegosRoutes);
app.use("/api/resenas", resenasRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API funcionando correctamente.");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
