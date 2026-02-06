import { getAll, getRandom, addSalutation, getByLanguage } from "../models/salutations.model.js";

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

// GET /api/salutations/liste_pour_langue/:code_langue
function liste_pour_langue(req, res) {
  const code = req.params.code_langue;

  // Validation du code de langue (seuls fr, en, es, de sont valides)
  const codesValides = ["fr", "en", "es", "de"];
  if (!codesValides.includes(code)) {
    return res.status(400).json({
      message: `Erreur, le code de langue ${code} n'est pas valide. Codes valides: fr, en, es, de`
    });
  }

  // Récupérer les salutations pour ce code de langue
  const salutations = getByLanguage(code);

  // Si aucune salutation trouvée -> 404
  if (salutations.length === 0) {
    return res.status(404).json({
      message: `Aucune salutation trouvée pour le code de langue ${code}`
    });
  }

  res.json(salutations);
}

export { welcome, liste, hasard, ajouter, liste_pour_langue };
