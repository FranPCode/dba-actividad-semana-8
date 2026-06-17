import { Router } from "express";
import { EnvioController } from "./envios.controller.js";

const router = Router();
const envioController = new EnvioController();

router.post("/", envioController.guardar);
router.get("/activos", envioController.activos);
router.get("/:id", envioController.encontrar);
router.patch("/:id/estado", envioController.estado);

export default router;
