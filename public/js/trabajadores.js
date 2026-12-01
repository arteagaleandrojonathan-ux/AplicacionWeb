const formulario = document.getElementById("formTrabajador");
const tabla = document.getElementById("tablaTrabajadores");
const mensaje = document.getElementById("mensaje");

// LISTAR trabajadores desde la base de datos
async function listarTrabajadores() {
  try {
    const respuesta = await fetch("/api/trabajadores");
    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(resultado.message || "Error al listar trabajadores");
    }

    tabla.innerHTML = "";

    resultado.data.forEach((trabajador) => {
      tabla.innerHTML += `
                <tr>
                    <td>${trabajador.IdPersonal}</td>
                    <td>${trabajador.Nombre}</td>
                    <td>${trabajador.Apellido}</td>
                    <td>${trabajador.DNI}</td>
                    <td>${trabajador.Genero}</td>
                    <td>${String(trabajador.FechaNacimiento).substring(0, 10)}</td>
                    <td>${trabajador.TipoContrato}</td>
                </tr>
            `;
    });

    if (resultado.data.length === 0) {
      tabla.innerHTML =
        "<tr><td colspan='7'>No hay trabajadores registrados.</td></tr>";
    }
  } catch (error) {
    tabla.innerHTML = `<tr><td colspan="7">${error.message}</td></tr>`;
  }
}

// REGISTRAR un nuevo trabajador
formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  const datos = Object.fromEntries(new FormData(formulario));

  try {
    const respuesta = await fetch("/api/trabajadores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(
        resultado.errores
          ? resultado.errores.join(", ")
          : resultado.message || "Error al registrar",
      );
    }

    mensaje.textContent = "Trabajador registrado correctamente.";
    mensaje.className = "text-success";

    formulario.reset();

    // Actualizar la tabla después del registro
    listarTrabajadores();
  } catch (error) {
    mensaje.textContent = error.message;
    mensaje.className = "text-danger";
  }
});

// Ejecutar el listado al abrir la página
listarTrabajadores();
