// ==========================
//  VARIABLE GLOBAL
// ==========================
let pacienteActual = null;

document.addEventListener('DOMContentLoaded', () => {
  const inputBuscar = document.getElementById('inputBuscar');
  const listaPacientes = document.getElementById('listaPacientes');
  const fichaContenido = document.getElementById('fichaContenido');

  // ==========================
  //   BUSCAR PACIENTE
  // ==========================
  if (inputBuscar) {
    inputBuscar.addEventListener('input', async () => {
      const q = inputBuscar.value.trim();
      if (!q) { 
        listaPacientes.innerHTML = ''; 
        return; 
      }

      const res = await fetch(`/api/pacientes/buscar?q=${encodeURIComponent(q)}`);
      const pacientes = await res.json();

      listaPacientes.innerHTML = '';
      pacientes.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `#${p.id_paciente} - ${p.nombre} ${p.apellido} (${p.email || 'sin correo'})`;
        li.dataset.id = p.id_paciente;
        li.addEventListener('click', () => cargarFicha(p.id_paciente));
        listaPacientes.appendChild(li);
      });
    });
  }

  // ==========================
  //   CARGAR FICHA PACIENTE
  // ==========================
  async function cargarFicha(id) {
    if (!id) return;
    const res = await fetch(`/api/paciente/${id}`);
    const p = await res.json();
    pacienteActual = p;

    fichaContenido.style.display = 'block';

    document.getElementById('fIdPaciente').value = p.id_paciente || '';
    document.getElementById('fNombre').value = p.nombre || '';
    document.getElementById('fApellido').value = p.apellido || '';
    document.getElementById('fEmail').value = p.email || '';
    document.getElementById('fTelefono').value = p.telefono || '';
    document.getElementById('fDireccion').value = p.direccion || '';
    document.getElementById('fNacimiento').value = p.fecha_nacimiento?.split('T')[0] || '';
    document.getElementById('fHistorial').value = p.historial || '';
    document.getElementById('fObservaciones').value = p.observaciones || '';

    // Checkbox de consentimiento
    const consentCheckbox = document.getElementById('fConsentimiento');
    if (consentCheckbox) {
      consentCheckbox.checked = (p.consentimientos == 1);
    }

    // Cargar documentos del paciente
    cargarDocumentos(p.id_paciente);
  }

  // ==========================
  //   GUARDAR PACIENTE
  // ==========================
 const btnGuardar = document.getElementById('btnGuardar');
if (btnGuardar) {
  btnGuardar.addEventListener('click', async () => {

    const data = {
      nombre: document.getElementById('fNombre').value,
      apellido: document.getElementById('fApellido').value,
      email: document.getElementById('fEmail').value,
      telefono: document.getElementById('fTelefono').value,
      direccion: document.getElementById('fDireccion').value,
      fecha_nacimiento: document.getElementById('fNacimiento').value,
      historial: document.getElementById('fHistorial').value,
      observaciones: document.getElementById('fObservaciones').value,
      consentimientos: document.getElementById('fConsentimiento').checked ? 1 : 0
    };

    let url;
    let method;

    // 👉 NUEVO PACIENTE
    if (!pacienteActual) {
      url = `/api/paciente`;
      method = 'POST';
    } 
    // 👉 PACIENTE EXISTENTE
    else {
      url = `/api/paciente/${pacienteActual.id_paciente}`;
      method = 'PUT';
    }

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    // 🔥 IMPORTANTE: guardar el paciente recién creado
    if (!pacienteActual && result.id_paciente) {
      pacienteActual = result;
      document.getElementById('fIdPaciente').value = result.id_paciente;
    }

    alert(result.mensaje || "Guardado correctamente");
  });
}

  // ==========================
  //   CREAR PACIENTE NUEVO
  // ==========================
  const btnNuevo = document.getElementById('btnNuevoPaciente');
  if (btnNuevo) {
    btnNuevo.addEventListener('click', () => {
      pacienteActual = null;

      fichaContenido.style.display = 'block';

      document.getElementById('fIdPaciente').value = '';
      document.getElementById('fNombre').value = '';
      document.getElementById('fApellido').value = '';
      document.getElementById('fEmail').value = '';
      document.getElementById('fTelefono').value = '';
      document.getElementById('fDireccion').value = '';
      document.getElementById('fNacimiento').value = '';
      document.getElementById('fHistorial').value = '';
      document.getElementById('fObservaciones').value = '';

      const consentCheckbox = document.getElementById('fConsentimiento');
      if (consentCheckbox) consentCheckbox.checked = false;

      listaPacientes.innerHTML = '';
      inputBuscar.value = '';
    });
  }
});

// ==========================
//  FUNCIONES DOCUMENTOS (MULTER)
// ==========================
async function subirDocumento() {
  if (!pacienteActual?.id_paciente) return alert("Selecciona un paciente primero");

  const archivo = document.getElementById('inputDocumento').files[0];
  if (!archivo) return alert("Selecciona un archivo primero");

  const formData = new FormData();
  formData.append("documento", archivo);

  const res = await fetch(`/api/paciente/${pacienteActual.id_paciente}/documento`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  alert(data.mensaje);

  cargarDocumentos(pacienteActual.id_paciente);
}

async function cargarDocumentos(id) {
  if (!id) return;

  const res = await fetch(`/api/paciente/${id}/documentos`);
  const docs = await res.json();

  const cont = document.getElementById("listaDocumentos");
  if (!cont) return;
  cont.innerHTML = "";

  docs.forEach(d => {
    cont.innerHTML += `
      <div class="docItem">
        <a href="/uploads/${d.ruta}" target="_blank">${d.nombre_archivo}</a>
        <button class="btGuardar" onclick="eliminarDocumento(${d.id_documento})">Eliminar</button>
      </div>
    `;
  });
}

async function eliminarDocumento(id_doc) {
  if (!pacienteActual?.id_paciente) return;
  if (!confirm("¿Eliminar documento?")) return;

  const res = await fetch(`/api/documento/${id_doc}`, { method: "DELETE" });
  const data = await res.json();

  alert(data.mensaje);

  cargarDocumentos(pacienteActual.id_paciente);
}
