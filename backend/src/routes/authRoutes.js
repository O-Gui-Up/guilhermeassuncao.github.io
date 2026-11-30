import { Router } from "express";
import {
  realizarLogin,
  realizarLogout
} from "../controllers/AuthController.js";

const router = Router();

// Login da conta autorizada
router.post("/login", realizarLogin);

// Logout da conta autenticada
router.post("/logout", realizarLogout);

export default router;