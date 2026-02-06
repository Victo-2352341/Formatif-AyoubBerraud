import express from "express";
import morgan from "morgan";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

import { welcome } from "./src/controllers/salutations.controller.js";
import salutationsRouter from "./src/routes/salutations.route.js";
import { connectAndQuery } from "./src/config/database.js";

const app = express();
const port = 3000;

// Pour récupérer le dossier courant en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// JSON middleware
app.use(express.json());

// Morgan qui écrit dans access.log
const accessLogStream = fs.createWriteStream(path.join(__dirname, "access.log"), {
  flags: "a"
});

// Format 
app.use(
  morgan(":date[clf] => :method :url :status - :response-time ms", {
    stream: accessLogStream
  })
);

// Connexion à la base de données au démarrage
connectAndQuery();

// Routes
app.get("/api", welcome);
app.use("/api/salutations", salutationsRouter);

// Lancer serveur
app.listen(port, () => {
  console.log(`Serveur démarré : http://localhost:${port}`);
});
