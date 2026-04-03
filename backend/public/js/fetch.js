document.addEventListener('DOMContentLoaded', () => {
  const formularioTickets = document.getElementById('formularioTickets');
  const estadoTicket = document.getElementById('estadoTicket');

  if (!formularioTickets || !estadoTicket) return;

  formularioTickets.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombreTicket')?.value.trim() || '';
    const correo = document.getElementById('correoTicket')?.value.trim() || '';
    const mensaje = document.getElementById('mensajeTicket')?.value.trim() || '';

    if (!nombre || !correo || !mensaje) {
      estadoTicket.textContent = '⚠️ Todos los campos son obligatorios';
      estadoTicket.style.color = 'red';
      return;
    }

    const datos = { nombre, correo, mensaje };

    try {
      const res = await fetch('http://100.80.8.77:3000/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      const data = await res.json();

      if (res.ok) {
        estadoTicket.textContent = '✅ Ticket enviado correctamente';
        estadoTicket.style.color = 'green';
        formularioTickets.reset();
      } else {
        estadoTicket.textContent = '⚠️ Error: ' + (data.error || 'No se pudo enviar');
        estadoTicket.style.color = 'red';
      }
    } catch (err) {
      estadoTicket.textContent = '❌ Error de conexión con el servidor';
      estadoTicket.style.color = 'red';
      console.error(err);
    }
  });
});


