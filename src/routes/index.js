//Todas las rutas se organizan gracias a index.js (indice)
const { Router } = require("express");

//Esto se realiza por cada routes

const VotosCandidato = require("./candidatovotos.routes");
const ProcesoCandidato = require("./procesocandidatos.routes");
const Trabajadores = require("./trabajadores.routes");
const Sufragio = require("./sufragio.routes");

//Esto es solo uno para todas las rutas
const router = Router()

//Esto es por cada routes
router.use("/candidatovotos", VotosCandidato);
router.use("/procesocandidatos", ProcesoCandidato);
router.use("/trabajadores", Trabajadores);
router.use("/sufragio", Sufragio);

//Se exportan todas las rutas
module.exports = router;