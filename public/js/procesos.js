let datosProcesos = [];

// LISTAR todos los procesos
async function listarProceso() {
  const selectorProceso = document.getElementById("selectorProceso");

  try {
    const respuesta = await fetch("/api/procesocandidatos");
    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(resultado.message || "Error al cargar procesos");
    }

    datosProcesos = resultado.data;

    // Obtener procesos sin repetirlos
    const procesos = {};

    datosProcesos.forEach((fila) => {
      procesos[fila.IdProceso] = {
        IdProceso: fila.IdProceso,
        NombreProceso: fila.NombreProceso,
      };
    });

    // Crear opciones del selector
    let opciones = `<option value="">Seleccione un proceso</option>`;

    Object.values(procesos).forEach((proceso) => {
      opciones += `
                <option value="${proceso.IdProceso}">
                    ${proceso.NombreProceso}
                </option>
            `;
    });

    // Mostrar el selector
    selectorProceso.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <label class="form-label">Seleccione un proceso</label>

                    <select class="form-select" id="seleccionarProceso">
                        ${opciones}
                    </select>
                </div>
            </div>
        `;

    // Detectar cuando se selecciona un proceso
    document
      .getElementById("seleccionarProceso")
      .addEventListener("change", function () {
        mostrarProceso(this.value);
      });
  } catch (error) {
    selectorProceso.textContent = error.message;
  }
}

// MOSTRAR los datos del proceso seleccionado
function mostrarProceso(idProceso) {
  const datosProceso = document.getElementById("datosProceso");
  const lista = document.getElementById("listaCandidatos");

  // Si no selecciona nada, limpiar los datos
  if (idProceso === "") {
    datosProceso.innerHTML = "";
    lista.innerHTML = "";
    return;
  }

  // Filtrar los datos del proceso
  const filas = datosProcesos.filter((fila) => fila.IdProceso == idProceso);

  if (filas.length === 0) {
    datosProceso.innerHTML = "";
    lista.innerHTML = "No hay candidatos registrados.";
    return;
  }

  const proceso = filas[0];

  // Mostrar información del proceso
  datosProceso.innerHTML = `
        <div class="card mt-3">
            <div class="card-body">
                <h4>${proceso.NombreProceso}</h4>
                <p>${proceso.Objetivo || ""}</p>
                <p><strong>Estado:</strong> ${proceso.Estado}</p>
                <p><strong>Fecha de inicio:</strong> ${new Date(proceso.FechaInicio).toLocaleString("es-PE")}</p>
                <p><strong>Fecha de fin:</strong> ${new Date(proceso.FechaFin).toLocaleString("es-PE")}</p>
            </div>
        </div>
    `;

  // Agrupar candidatos y propuestas
  const candidatos = {};

  filas.forEach((fila) => {
    if (!candidatos[fila.IdCandidato]) {
      candidatos[fila.IdCandidato] = {
        Nombre: fila.Nombre,
        Apellido: fila.Apellido,
        Eslogan: fila.Eslogan,
        propuestas: [],
      };
    }

    if (fila.Propuesta) {
      candidatos[fila.IdCandidato].propuestas.push(fila.Propuesta);
    }
  });

  // Mostrar candidatos
  lista.innerHTML = "";

  Object.values(candidatos).forEach((candidato) => {
    const propuestas = candidato.propuestas
      .map((p) => `<li>${p}</li>`)
      .join("");

    lista.innerHTML += `
            <div class="col-12 col-md-6 mb-3">
                <div class="card">
                    <div class="card-body">
                        <h5>${candidato.Nombre} ${candidato.Apellido}</h5>
                        <p>${candidato.Eslogan || ""}</p>

                        <strong>Propuestas:</strong>
                        <ul>${propuestas}</ul>
                    </div>
                </div>
            </div>
        `;
  });
}

// Ejecutar al abrir la página
listarProceso();
