
const { pool } = require("../config/database");


// READ: BUSCAR TRABAJADOR POR DNI
const buscarPersonalPorDNI = async (req, res) => {
  try {
    const { dni } = req.body;

    if (!dni || !/^\d{8}$/.test(dni)) {
      return res.status(400).json({
        ok: false,
        message: "Ingrese un DNI válido de 8 dígitos."
      });
    }

    const [personal] = await pool.execute(
      `SELECT IdPersonal, Nombre, Apellido
       FROM personales
       WHERE DNI = ?`,
      [dni]
    );

    if (personal.length === 0) {
      return res.status(404).json({
        ok: false,
        message: "El DNI no está registrado."
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Trabajador encontrado correctamente.",
      data: personal[0]
    });

  } catch (error) {
    console.error("ERROR AL BUSCAR PERSONAL:", error);

    return res.status(500).json({
      ok: false,
      message: "Error al buscar al trabajador."
    });
  }
};


// READ: LISTAR PROCESOS, CANDIDATOS Y PROPUESTAS
const listarProcesosSufragio = async (req, res) => {
  try {
    const { idPersonal } = req.body;

    if (!idPersonal || !Number.isInteger(Number(idPersonal))) {
      return res.status(400).json({
        ok: false,
        message: "Identificador del trabajador inválido."
      });
    }

    const [procesos] = await pool.execute(
      `SELECT
          p.IdProceso,
          p.NombreProceso,
          p.Objetivo,
          p.FechaInicio,
          p.FechaFin,
          p.Estado,

          CASE
            WHEN p.Estado = 'ACTIVO'
            AND CURDATE() BETWEEN p.FechaInicio AND p.FechaFin
            THEN 1
            ELSE 0
          END AS Disponible,

          c.IdCandidato,
          c.Nombre,
          c.Apellido,
          c.Eslogan,

          pr.Contexto AS Propuesta,

          CASE
            WHEN v.IdVoto IS NOT NULL THEN 1
            ELSE 0
          END AS YaVoto

       FROM procesos p

       LEFT JOIN detalle_proceso dp
          ON p.IdProceso = dp.IdProceso

       LEFT JOIN candidatos c
          ON dp.IdCandidato = c.IdCandidato

       LEFT JOIN propuestas pr
          ON dp.IdDetalleProceso = pr.IdDetalleProceso

       LEFT JOIN votos v
          ON v.IdProceso = p.IdProceso
          AND v.IdPersonal = ?

       ORDER BY p.IdProceso, c.IdCandidato`,
      [idPersonal]
    );

    return res.status(200).json({
      ok: true,
      data: procesos
    });

  } catch (error) {
    console.error("ERROR AL LISTAR PROCESOS:", error);

    return res.status(500).json({
      ok: false,
      message: "Error al listar los procesos electorales."
    });
  }
};


// CREATE: REGISTRAR VOTO
const registrarVoto = async (req, res) => {
  const conexion = await pool.getConnection();

  try {
    const { dni, idProceso, idCandidato } = req.body;

    if (!dni || !/^\d{8}$/.test(dni)) {
      return res.status(400).json({
        ok: false,
        message: "Ingrese un DNI válido."
      });
    }

    const proceso = Number(idProceso);
    const candidato = Number(idCandidato);

    if (
      !Number.isInteger(proceso) ||
      proceso <= 0 ||
      !Number.isInteger(candidato) ||
      candidato <= 0
    ) {
      return res.status(400).json({
        ok: false,
        message: "Seleccione un proceso y candidato válidos."
      });
    }

    await conexion.beginTransaction();

    // Buscar trabajador
    const [personal] = await conexion.execute(
      `SELECT IdPersonal
       FROM personales
       WHERE DNI = ?`,
      [dni]
    );

    if (personal.length === 0) {
      await conexion.rollback();

      return res.status(404).json({
        ok: false,
        message: "El trabajador no está registrado."
      });
    }

    const idPersonal = personal[0].IdPersonal;

    // Verificar proceso y candidato
    const [procesos] = await conexion.execute(
      `SELECT p.IdProceso
       FROM procesos p
       INNER JOIN detalle_proceso dp
          ON p.IdProceso = dp.IdProceso
       WHERE p.IdProceso = ?
         AND dp.IdCandidato = ?
         AND p.Estado = 'ACTIVO'
         AND CURDATE() BETWEEN p.FechaInicio AND p.FechaFin
       FOR UPDATE`,
      [proceso, candidato]
    );

    if (procesos.length === 0) {
      await conexion.rollback();

      return res.status(400).json({
        ok: false,
        message: "El proceso no está disponible o el candidato no pertenece a él."
      });
    }

    // Comprobar voto anterior
    const [votos] = await conexion.execute(
      `SELECT IdVoto
       FROM votos
       WHERE IdPersonal = ?
       AND IdProceso = ?`,
      [idPersonal, proceso]
    );

    if (votos.length > 0) {
      await conexion.rollback();

      return res.status(409).json({
        ok: false,
        message: "Ya registraste tu voto en este proceso."
      });
    }

    // Insertar voto
    await conexion.execute(
      `INSERT INTO votos
       (IdPersonal, IdProceso, IdCandidato, Puntos)
       VALUES (?, ?, ?, 1)`,
      [idPersonal, proceso, candidato]
    );

    await conexion.commit();

    return res.status(201).json({
      ok: true,
      message: "¡Tu voto fue registrado correctamente!"
    });

  } catch (error) {
    await conexion.rollback();

    console.error("ERROR AL REGISTRAR VOTO:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        ok: false,
        message: "Ya registraste tu voto en este proceso."
      });
    }

    return res.status(500).json({
      ok: false,
      message: "No se pudo registrar el voto."
    });

  } finally {
    conexion.release();
  }
};


module.exports = {
  buscarPersonalPorDNI,
  listarProcesosSufragio,
  registrarVoto
};
