const { Router } = require("express"); //Manejador de rutas
const controller = require("../controllers/trabajadores.controllers"); //Controlador (Lógica)

const router = Router(); //Considerar los verbo

router.get("/", controller.listarTrabajadores);
router.post("/", controller.crearTrabajador);
router.post("/validar-dni", controller.validarDNI);

module.exports = router;