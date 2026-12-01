const { Router } = require("express"); //Manejador de rutas
const controller = require("../controllers/procesocandidatos.controllers"); //Controlador (Lógica)

const router = Router(); //Considerar los verbo

router.get("/", controller.listarProcesoVotos);

module.exports = router;