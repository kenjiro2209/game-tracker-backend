import express from "express";
import { registro, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/registro", registro); // POST /api/auth/registro
router.post("/login", login);       // POST /api/auth/login

export default router;
