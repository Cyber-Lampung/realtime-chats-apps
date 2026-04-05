import { Router } from "express";
import {
  addKontakController,
  kontakListController,
} from "../controllers/chat.controller";

const router = Router();

router.get("/kontak", kontakListController);
router.post("/add-kontak", addKontakController);

export default router;
