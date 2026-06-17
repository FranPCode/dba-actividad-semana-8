import { Router } from "express";
import { EnvioController } from "./envios.controller.js";

const router = Router();
const envioController = new EnvioController();

router.post("/", envioController.guardar);
router.get("/activos", envioController.activos);
router.get("/:id", envioController.encontrar);
router.get("/", envioController.test);
router.patch("/:id/estado", envioController.estado);
router.delete("/", envioController.delete);

export default router;
