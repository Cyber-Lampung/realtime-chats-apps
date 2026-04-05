import { Router } from "express";
import {
  loginController,
  registerController,
  validasiAccount,
} from "../controllers/auth.controller";
import { validasiCookie } from "../middlewares/validasiCookie";

const router = Router();

router.post("/check", validasiAccount);
router.post("/auth/register", registerController);
router.post("/auth/login", loginController);

export default router;
