
const { Router } = require("express");

const controller = require("../controllers/sufragio.controllers");

const router = Router();

// READ: Buscar trabajador por DNI
router.post("/buscarPersonalPorDNI", controller.buscarPersonalPorDNI);

// READ: Listar procesos, candidatos y propuestas
router.post("/listarProcesosSufragio", controller.listarProcesosSufragio);

// CREATE: Registrar voto
router.post("/registrarVoto", controller.registrarVoto);

module.exports = router;
