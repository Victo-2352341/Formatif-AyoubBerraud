import express from "express";
import morgan from "morgan";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import salutationsRouter from "./salutations.route.js";
import { welcome } from "./salutations.controller.js";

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

// Routes
app.get("/api", welcome);
app.use("/api/salutations", salutationsRouter);

// Lancer serveur
app.listen(port, () => {
  console.log(`Serveur démarré : http://localhost:${port}`);
});
