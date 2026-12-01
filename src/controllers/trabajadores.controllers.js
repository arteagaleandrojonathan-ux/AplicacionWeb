//
const { pool } = require("../config/database");

// req (require - solicitar >>>), res (result - <<< resultado)

//RESTRICCIONES
const validarCampos = ({Nombre,Apellido,DNI,Genero, FechaNacimiento}) => {
  const errores = [];
  if (!Nombre || !Nombre.trim()) errores.push("El nombre es obligatorio");
  if (!Apellido || !Apellido.trim()) errores.push("El apellido es obligatorio");
  if (!DNI || !/^\d{8}$/.test(DNI)) errores.push("El DNI debe tener 8 dígitos");
  if (!Genero || !["M", "F"].includes(Genero)) errores.push("Seleccione un género válido");
  return errores;
};

//listar
const listarTrabajadores = async (req, res) => {
  try {
    const [listarfila] = await pool.query(
      `SELECT *
      FROM personales ORDER BY IdPersonal;
      `,
    );
    res.status(200).json({
      ok: true,
      total: listarfila.length,
      data: listarfila,
    });
  } catch (e) {
    console.error("ERROR AL LISTAR EMPLEADOS:", e);

    res.status(500).json({
      ok: false,
      message: e.message,
    });
  }
};

//AGREGAR NUEVO TRABAJADOR 
const crearTrabajador = async (req, res) => {
  try {
    const errores = validarCampos(req.body);

    if (errores.length > 0) {
      return res.status(400).json({
        ok: false,
        message: "Verifique los datos solicitados",
        errores,
      });
    }

    const {Nombre,Apellido,DNI,Genero,FechaNacimiento,TipoContrato,Direccion,} = req.body;

    const consulta = `
      INSERT INTO personales
      (Nombre, Apellido, DNI, Genero, FechaNacimiento, TipoContrato, Direccion)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [registro] = await pool.execute(consulta, [
      Nombre.trim(),
      Apellido.trim(),
      DNI.trim(),
      Genero,
      FechaNacimiento,
      TipoContrato.trim(),
      Direccion ? Direccion.trim() : null
    ]);

    res.status(201).json({
      ok: true,
      message: "Trabajador registrado correctamente",
      id: registro.insertId,
    });
  } catch (e) {
    console.error("ERROR REAL AL REGISTRAR:", e);

    return res.status(500).json({
      ok: false,
      message: "Error interno en el servidor",
      detalle: e.message,
      codigo: e.code,
    });
  }
};

// VALIDAR SI EL DNI EXISTE
const validarDNI = async (req, res) => {
    try {
        const { dni } = req.body;

        if (!dni || !/^\d{8}$/.test(dni)) {
            return res.status(400).json({
                ok: false,
                message: "Ingrese un DNI válido de 8 dígitos"
            });
        }

        const [resultado] = await pool.query(
            "SELECT IdPersonal, Nombre, Apellido FROM personales WHERE DNI = ?",
            [dni]
        );

        if (resultado.length === 0) {
            return res.status(404).json({
                ok: false,
                message: "El DNI ingresado no está registrado"
            });
        }

        return res.json({
            ok: true,
            message: "DNI encontrado",
            trabajador: resultado[0]
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            message: "Error al validar el DNI"
        });
    }
};


module.exports = {
  listarTrabajadores,
  crearTrabajador,
  validarDNI,
};
