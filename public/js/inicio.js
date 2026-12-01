// LISTAR resultados de los candidatos
async function listarResultados() {
  const tabla = document.getElementById("tablaResultados");

  try {
    const respuesta = await fetch("/api/candidatovotos");
    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(resultado.message || "Error al cargar resultados");
    }

    tabla.innerHTML = "";

    resultado.data.forEach((candidato, i) => {
      tabla.innerHTML += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${candidato.Nombre} ${candidato.Apellido}</td>
                    <td>${candidato.TotalPuntos}</td>
                </tr>
            `;
    });

    if (resultado.data.length === 0) {
      tabla.innerHTML = "<tr><td colspan='3'>No hay resultados.</td></tr>";
    }
  } catch (error) {
    tabla.innerHTML = `<tr><td colspan="3">${error.message}</td></tr>`;
  }
}

// Ejecutar el listado cuando se abra la página
listarResultados();
