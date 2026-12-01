
// VARIABLES GLOBALES
let dniActual = "";
let trabajadorValidado = null;


// ESCAPAR HTML: evita interpretar los datos como código HTML.
function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = texto ?? "";
    return elemento.innerHTML;
}


// BUSCAR TRABAJADOR POR DNI
async function validarTrabajador() {

    const dni = document.getElementById("dni").value.trim();
    const mensaje = document.getElementById("mensaje");
    const boton = document.getElementById("btnContinuar");

    // Validar que el DNI tenga 8 números.
    if (!/^[0-9]{8}$/.test(dni)) {
        mensaje.textContent = "Ingrese un DNI válido.";
        mensaje.className = "alert alert-danger";
        return;
    }

    try {
        boton.disabled = true;

        // Enviar DNI al controlador y recibir los datos del trabajador.
        const respuesta = await fetch("/api/sufragio/buscarPersonalPorDNI", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ dni })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.ok) {
            throw new Error(resultado.message || "Trabajador no encontrado.");
        }

        dniActual = dni;
        trabajadorValidado = resultado.data;

        // Mostrar los datos del trabajador.
        document.getElementById("datosTrabajador").innerHTML = `
            <strong>Trabajador:</strong>
            ${escaparHTML(trabajadorValidado.Nombre)}
            ${escaparHTML(trabajadorValidado.Apellido)}
        `;

        document.getElementById("dni").disabled = true;

        // Cargar los procesos de sufragio.
        await actualizarSufragio();

        mensaje.textContent = "Trabajador validado correctamente.";
        mensaje.className = "alert alert-success";

    } catch (error) {
        mensaje.textContent = error.message;
        mensaje.className = "alert alert-danger";

    } finally {
        boton.disabled = false;
    }
}


// LISTAR PROCESOS DE SUFRAGIO
async function actualizarSufragio() {

    const listaProcesos = document.getElementById("listaProcesos");

    try {

        // Consultar los procesos del trabajador.
        const respuesta = await fetch("/api/sufragio/listarProcesosSufragio", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idPersonal: trabajadorValidado.IdPersonal
            })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.ok) {
            throw new Error(resultado.message || "Error al listar procesos.");
        }

        mostrarProcesos(resultado.data);

    } catch (error) {
        listaProcesos.innerHTML = `
            <div class="alert alert-danger">
                ${escaparHTML(error.message)}
            </div>
        `;
    }
}


// MOSTRAR PROCESOS Y CANDIDATOS
function mostrarProcesos(datos) {

    const listaProcesos = document.getElementById("listaProcesos");

    if (!datos || datos.length === 0) {
        listaProcesos.innerHTML = `
            <div class="alert alert-warning">
                No existen procesos registrados.
            </div>
        `;
        return;
    }

    // Agrupar los candidatos y propuestas por proceso.
    const procesos = {};

    datos.forEach(fila => {

        if (!procesos[fila.IdProceso]) {
            procesos[fila.IdProceso] = {
                ...fila,
                candidatos: []
            };
        }

        if (fila.IdCandidato) {

            let candidato = procesos[fila.IdProceso].candidatos.find(
                c => String(c.IdCandidato) === String(fila.IdCandidato)
            );

            if (!candidato) {
                candidato = {
                    IdCandidato: fila.IdCandidato,
                    Nombre: fila.Nombre,
                    Apellido: fila.Apellido,
                    Eslogan: fila.Eslogan,
                    propuestas: []
                };

                procesos[fila.IdProceso].candidatos.push(candidato);
            }

            // Agregar propuestas sin repetirlas.
            if (
                fila.IdPropuesta &&
                !candidato.propuestas.some(
                    p => String(p.IdPropuesta) === String(fila.IdPropuesta)
                )
            ) {
                candidato.propuestas.push({
                    IdPropuesta: fila.IdPropuesta,
                    Contexto: fila.Contexto
                });
            }
        }
    });

    let html = `<div class="row g-4">`;

    Object.values(procesos).forEach(proceso => {

        const yaVoto = Number(proceso.YaVoto) === 1;
        const disponible = Number(proceso.Disponible) === 1 && !yaVoto;

        let estado = yaVoto
            ? "VOTO REGISTRADO"
            : disponible
                ? "DISPONIBLE"
                : proceso.Estado !== "ACTIVO"
                    ? "INACTIVO"
                    : "FUERA DE FECHA";

        let color = yaVoto
            ? "bg-success"
            : disponible
                ? "bg-primary"
                : proceso.Estado !== "ACTIVO"
                    ? "bg-secondary"
                    : "bg-warning text-dark";

        html += `
            <div class="col-12 col-md-6 col-xl-4">
                <div class="card h-100 shadow-sm">

                    <div class="card-header d-flex justify-content-between">
                        <strong>${escaparHTML(proceso.NombreProceso)}</strong>
                        <span class="badge ${color}">${estado}</span>
                    </div>

                    <div class="card-body">

                        <p><strong>Objetivo:</strong>
                            ${escaparHTML(proceso.Objetivo)}
                        </p>

                        <p><strong>Inicio:</strong>
                            ${escaparHTML(proceso.FechaInicio)}
                        </p>

                        <p><strong>Fin:</strong>
                            ${escaparHTML(proceso.FechaFin)}
                        </p>

                        <hr>
                        <h6>Candidatos</h6>
        `;

        proceso.candidatos.forEach(candidato => {

            html += `
                <div class="border rounded p-3 mb-3">

                    <div class="form-check">
                        <input
                            class="form-check-input"
                            type="radio"
                            name="candidato_${proceso.IdProceso}"
                            value="${candidato.IdCandidato}"
                            ${!disponible ? "disabled" : ""}
                        >

                        <label class="form-check-label">
                            <strong>
                                ${escaparHTML(candidato.Nombre)}
                                ${escaparHTML(candidato.Apellido)}
                            </strong>
                        </label>
                    </div>

                    <p class="text-muted mt-2">
                        ${escaparHTML(candidato.Eslogan)}
                    </p>
            `;

            if (candidato.propuestas.length > 0) {
                html += `
                    <details>
                        <summary>Ver propuestas</summary>
                        <ul class="mt-2">
                `;

                candidato.propuestas.forEach(propuesta => {
                    html += `<li>${escaparHTML(propuesta.Contexto)}</li>`;
                });

                html += `</ul></details>`;
            }

            html += `</div>`;
        });

        if (disponible) {
            html += `
                <button
                    class="btn btn-primary w-100"
                    onclick="registrarVoto(${proceso.IdProceso}, this)"
                >
                    Registrar voto
                </button>
            `;
        } else if (yaVoto) {
            html += `
                <div class="alert alert-success">
                    Ya registraste tu voto.
                </div>
            `;
        } else {
            html += `
                <div class="alert alert-secondary">
                    Este proceso no está disponible.
                </div>
            `;
        }

        html += `
                    </div>
                </div>
            </div>
        `;
    });

    html += `</div>`;

    listaProcesos.innerHTML = html;
}


// REGISTRAR VOTO
async function registrarVoto(idProceso, boton) {

    const mensaje = document.getElementById("mensaje");

    // Obtener el candidato seleccionado en este proceso.
    const seleccionado = document.querySelector(
        `input[name="candidato_${idProceso}"]:checked`
    );

    if (!seleccionado) {
        mensaje.textContent = "Seleccione un candidato.";
        mensaje.className = "alert alert-danger";
        return;
    }

    const idCandidato = seleccionado.value;

    // Confirmar antes de registrar el voto.
    if (!confirm("¿Está seguro de registrar su voto?")) {
        return;
    }

    try {
        boton.disabled = true;

        // Enviar los datos del voto al controlador.
        const respuesta = await fetch("/api/sufragio/registrarVoto", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                dni: dniActual,
                idProceso,
                idCandidato
            })
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.ok) {
            throw new Error(resultado.message || "Error al registrar el voto.");
        }

        mensaje.textContent = resultado.message || "Voto registrado correctamente.";
        mensaje.className = "alert alert-success";

        // Actualizar los procesos después de votar.
        await actualizarSufragio();

        // Permitir ingresar el DNI de otro trabajador.
        setTigit meout(() => {
            cambiarTrabajador();
        }, 2000);

    } catch (error) {
        mensaje.textContent = error.message;
        mensaje.className = "alert alert-danger";
        boton.disabled = false;
    }
}


// CAMBIAR DE TRABAJADOR
function cambiarTrabajador() {

    dniActual = "";
    trabajadorValidado = null;

    document.getElementById("dni").value = "";
    document.getElementById("dni").disabled = false;

    document.getElementById("datosTrabajador").innerHTML = "";
    document.getElementById("listaProcesos").innerHTML = "";

    const mensaje = document.getElementById("mensaje");
    mensaje.textContent = "";
    mensaje.className = "";

    document.getElementById("dni").focus();
}
