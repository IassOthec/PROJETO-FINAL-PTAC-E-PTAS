import { Router } from "express";
import petsRoutes from "./pets.routes.js";

/** Todas as rotas públicas vivem sob /api/v1 (Aula 13). */
const router = Router();

router.use("/pets", petsRoutes);

export default router;
