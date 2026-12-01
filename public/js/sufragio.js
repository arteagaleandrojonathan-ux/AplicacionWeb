let candidatoSeleccionado = null;
let trabajadorValidado = null;

// 1. VALIDAR TRABAJADOR MEDIANTE DNI
async function validarTrabajador() {
  const dni = document.getElementById("dni").value.trim();
  const mensajeDNI = document.getElementById("mensajeDNI");
  const lista = document.getElementById("listaCandidatos");
  const mensaje = document.getElementById("mensaje");

  lista.innerHTML = "";
  mensaje.textContent = "";
  mensajeDNI.textContent = "";

  document.getElementById("btnConfirmar").classList.add("d-none");

  candidatoSeleccionado = null;
  trabajadorValidado = null;

  if (!/^\d{8}$/.test(dni)) {
    mensajeDNI.textContent = "Ingrese un DNI válido de 8 dígitos.";
    mensajeDNI.className = "text-danger mt-2";
    return;
  }

  try {
    const respuesta = await fetch("/api/trabajadores/validar-dni", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ dni }),
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(resultado.message);
    }

    // Guardar los datos del trabajador validado
    trabajadorValidado = resultado.trabajador;

    mensajeDNI.textContent = `Bienvenido ${trabajadorValidado.Nombre} ${trabajadorValidado.Apellido}`;

    mensajeDNI.className = "text-success mt-2";

    // Si el DNI existe, buscar candidatos
    buscarCandidatos();
  } catch (error) {
    mensajeDNI.textContent = error.message;
    mensajeDNI.className = "text-danger mt-2";
  }
}

// 2. BUSCAR CANDIDATOS DEL PROCESO
async function buscarCandidatos() {
  const lista = document.getElementById("listaCandidatos");
  const mensaje = document.getElementById("mensaje");

  try {
    const respuesta = await fetch("/api/procesocandidatos");
    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.ok) {
      throw new Error(resultado.message || "Error al consultar candidatos");
    }

    // Evitar repetir candidatos por sus propuestas
    const candidatos = {};

    resultado.data.forEach((fila) => {
      candidatos[fila.IdCandidato] = fila;
    });

    lista.innerHTML = "";

    // Mostrar candidatos
    Object.values(candidatos).forEach((candidato) => {
      lista.innerHTML += `
        <div class="form-check border p-3 mb-2">
          <input class="form-check-input" type="radio"
            name="candidato" value="${candidato.IdCandidato}">

          <label class="form-check-label">
            ${candidato.Nombre} ${candidato.Apellido}
          </label>
        </div>
      `;
    });

    document.getElementById("btnConfirmar").classList.remove("d-none");

    mensaje.textContent = "Seleccione un candidato.";
  } catch (error) {
    mensaje.textContent = error.message;
  }
}

// 3. CONFIRMAR SELECCIÓN DEL CANDIDATO
function confirmarVoto() {
  const seleccionado = document.querySelector(
    'input[name="candidato"]:checked',
  );

  const mensaje = document.getElementById("mensaje");

  if (!trabajadorValidado) {
    mensaje.textContent = "Primero debe validar su DNI.";
    return;
  }

  if (!seleccionado) {
    mensaje.textContent = "Primero debe elegir un candidato.";
    return;
  }

  candidatoSeleccionado = seleccionado.value;

  mensaje.textContent =
    "Candidato seleccionado. Falta conectar el registro definitivo del voto.";
}
