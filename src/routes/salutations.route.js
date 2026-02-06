import { Router } from "express";
import { liste, hasard, ajouter, liste_pour_langue } from "../controllers/salutations.controller.js";

const router = Router();

router.get("/liste", liste);
router.get("/hasard", hasard);
router.get("/liste_pour_langue/:code_langue", liste_pour_langue);
router.post("/", ajouter);

export default router;
