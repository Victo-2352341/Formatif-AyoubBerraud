const salutations = [
  { code_langue: "fr", langue: "Français", message: "Bonjour le monde" },
  { code_langue: "fr", langue: "Français", message: "Bon matin" },
  { code_langue: "fr", langue: "Français", message: "Salut" },
  { code_langue: "fr", langue: "Français", message: "Bonne nuit je vais travailler" },

  { code_langue: "en", langue: "Anglais", message: "Hello world" },
  { code_langue: "en", langue: "Anglais", message: "Good morning" },
  { code_langue: "en", langue: "Anglais", message: "Hi" },
  { code_langue: "en", langue: "Anglais", message: "Good night, i'm going to work" },

  { code_langue: "es", langue: "Espagnol", message: "Hola Mundo" },
  { code_langue: "es", langue: "Espagnol", message: "Buenos días" },
  { code_langue: "es", langue: "Espagnol", message: "Hola" },
  { code_langue: "es", langue: "Espagnol", message: "Buenas noches me voy a trabajar" },

  { code_langue: "de", langue: "Allemand", message: "Hallo Welt" },
  { code_langue: "de", langue: "Allemand", message: "guten Morgen" },
  { code_langue: "de", langue: "Allemand", message: "Hallo" },
  { code_langue: "de", langue: "Allemand", message: "Gute Nacht, ich gehe zur Arbei" }
];

// Retourne toutes les salutations
function getAll() {
  return salutations;
}

// Retourne une salutation au hasard 
function getRandom(codeLangue = null) {
  let liste = salutations;

  if (codeLangue !== null) {
    liste = salutations.filter((s) => s.code_langue === codeLangue);
  }

  if (liste.length === 0) return null;

  const index = Math.floor(Math.random() * liste.length);
  return liste[index];
}

// Ajoute une salutation
function addSalutation(newSalutation) {
  salutations.push(newSalutation);
  return newSalutation;
}

// Retourne les salutations pour un code de langue donné
function getByLanguage(codeLangue) {
  return salutations.filter((s) => s.code_langue === codeLangue);
}

export { getAll, getRandom, addSalutation, getByLanguage };
