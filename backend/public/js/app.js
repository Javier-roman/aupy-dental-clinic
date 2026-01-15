// Registro
const formRegistro = document.getElementById('formRegistro');
if (formRegistro) {
  formRegistro.addEventListener('submit', async e => {
    e.preventDefault();
    const username = formRegistro.username.value;
    const email = formRegistro.email.value;
    const password = formRegistro.password.value;

    const res = await fetch('/api/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();
    alert(data.mensaje || data.error);
  });
}

// Login
const formLogin = document.getElementById('formLogin');
if (formLogin) {
  formLogin.addEventListener('submit', async e => {
    e.preventDefault();
    const username = formLogin.username.value;
    const password = formLogin.password.value;

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    alert(data.mensaje || data.error);

    
  });
}

