const { pool } = require("../config/database");



//listar
const listarProcesoVotos = async (req, res) => {
  try {
    const [listarfila] = await pool.query(
    `SELECT
      p.IdProceso,
      p.NombreProceso,
      p.FechaInicio,
      p.FechaFin,
      p.Objetivo,
      p.Estado,

      c.IdCandidato,
      c.Nombre,
      c.Apellido,
      c.Eslogan,

      pr.IdPropuesta,
      pr.Contexto AS Propuesta

      FROM procesos p

      INNER JOIN detalle_proceso dp
      ON p.IdProceso = dp.IdProceso

      INNER JOIN candidatos c
      ON dp.IdCandidato = c.IdCandidato

      LEFT JOIN propuestas pr
      ON dp.IdDetalleProceso = pr.IdDetalleProceso

      ORDER BY c.IdCandidato;`,
    );
    res.status(200).json({
      ok: true,
      total: listarfila.length,
      data: listarfila,
    });
  } catch (e) {
    console.error("ERROR AL LISTAR PROCESO DE CANDIDATOS:", e);

    res.status(500).json({
      ok: false,
      message: e.message,
    });
  }
};

module.exports = {
  listarProcesoVotos,
};
