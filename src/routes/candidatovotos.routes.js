const { Router } = require("express"); //Manejador de rutas
const controller = require("../controllers/candidatovotos.controllers"); //Controlador (Lógica)

const router = Router(); //Considerar los verbo

router.get("/", controller.listarCandidatosConVotos);

module.exports = router;