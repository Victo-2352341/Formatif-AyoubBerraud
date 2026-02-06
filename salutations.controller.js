import { getAll, getRandom, addSalutation } from "./salutations.model.js";

// GET /api
function welcome(req, res) {
  res.json({ message: "Bienvenue à l'api" });
}

// GET /api/salutations/liste
function liste(req, res) {
  res.json(getAll());
}

// GET /api/salutations/hasard?langue=fr|en|es|de
function hasard(req, res) {
  const code = req.query.langue; // ex: "fr"

  // Si aucun paramètre -> hasard sur toutes les salutations
  if (code == null) {
    return res.json(getRandom());
  }

  // Si paramètre fourni -> hasard filtré
  const salutation = getRandom(code);

  // Si code inexistant OU aucune salutation pour ce code -> 404 + message 
  if (!salutation) {
    return res.status(404).json({
      message: `Erreur, le code de langue ${code} n'existe pas`
    });
  }

  res.json(salutation);
}

// POST /api/salutations
function ajouter(req, res) {
  const { code_langue, langue, message } = req.body;

  // Validation 
  if (!code_langue || !langue || !message) {
    return res.status(400).json({
      message: "Erreur, les paramètres code_langue, langue et message sont obligatoires"
    });
  }

  addSalutation({ code_langue, langue, message });

  res.json({
    message: "Salutation ajoutée",
    salutation: message
  });
}

export { welcome, liste, hasard, ajouter };
