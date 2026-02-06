import { Router } from "express";
import { liste, hasard, ajouter } from "./salutations.controller.js";

const router = Router();

router.get("/liste", liste);
router.get("/hasard", hasard);
router.post("/", ajouter);

export default router;
