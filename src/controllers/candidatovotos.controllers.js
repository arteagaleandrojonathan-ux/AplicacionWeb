//
const { pool } = require("../config/database");
const atributosllamados = "IdCandidato, Nombre, Apellido, Puntos";
// req (require - solicitar >>>), res (result - <<< resultado)

//RESTRICCIONES

//listar
const listarCandidatosConVotos = async (req, res) => {
  try {
    const [listarfila] = await pool.query(
      "SELECT c.IdCandidato, c.Nombre, c.Apellido, SUM(v.Puntos) AS TotalPuntos FROM candidatos c INNER JOIN votos v ON c.IdCandidato = v.IdCandidato GROUP BY c.IdCandidato, c.Nombre, c.Apellido ORDER BY TotalPuntos DESC",
    );
    res.status(200).json({
      ok: true,
      total: listarfila.length,
      data: listarfila,
    });
  } catch (e) {
    console.error("ERROR AL LISTAR CANDIDATOS:", e);

    res.status(500).json({
      ok: false,
      message: e.message,
    });
  }
};

module.exports = {
  listarCandidatosConVotos,
};
