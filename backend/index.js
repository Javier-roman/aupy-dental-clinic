const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const session = require('express-session');
const mysql = require('mysql2/promise');
const cors = require('cors');
const nodemailer = require('nodemailer');
const Fuse = require('fuse.js');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = 3000;

// ================== CORS ==================
const corsOptions = { origin: true, credentials: true };
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// ================== Middleware ==================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Evitar cache en navegador (recomendable para SPA)
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  next();
});

// ================== Sesión ==================
app.use(session({
  name: 'toothire.sid',
  secret: process.env.SESSION_SECRET || 'CAMBIA_ESTE_SECRETO',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 // 1 hora
  }
}));

// ================== Conexión MySQL ==================
let db;
async function connectToDatabase() {
  const config = {
    host: process.env.MYSQL_HOST || 'mysql-aupy',
    port: process.env.MYSQL_PORT || 3306,
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '123',
    database: process.env.MYSQL_DATABASE || 'aupy',
  };

  let retries = 30;
  while (retries) {
    try {
      db = await mysql.createConnection(config);
      console.log('✅ Conectado a MySQL');
      return;
    } catch (err) {
      console.log(`❌ Error conectando a MySQL, reintentando... (${retries} intentos restantes)`);
      retries--;
      await new Promise(res => setTimeout(res, 5000));
    }
  }
  throw new Error('No se pudo conectar a MySQL después de varios intentos');
}

// ================== RUTAS / API ==================

// --- Sesión ---
app.get('/api/sesion', (req, res) => {
  if (req.session.user) return res.json({ user: req.session.user });
  return res.status(401).json({ error: 'No autenticado' });
});

// --- Registro ---
app.post('/api/registro', async (req, res) => {
  const { nombre, apellido, email, password, telefono } = req.body;
  if (!nombre || !apellido || !email || !password)
    return res.status(400).json({ error: 'Faltan datos obligatorios' });

  try {
    const [existe] = await db.execute('SELECT * FROM higienista WHERE email = ?', [email]);
    if (existe.length) return res.status(400).json({ error: 'El correo ya está registrado' });

    const hash = await bcrypt.hash(password, 10);
    const [resultado] = await db.execute(
      `INSERT INTO higienista (nombre, apellido, telefono, email, password)
       VALUES (?, ?, ?, ?, ?)`,
      [nombre, apellido, telefono || null, email, hash]
    );

    req.session.user = {
      id: resultado.insertId,
      nombre,
      apellido,
      email,
      rol: 'Higienista'
    };

    res.json({ mensaje: 'Registro exitoso. Redirigiendo...', redirect: '/html/index.html' });
  } catch (err) {
    console.error('Error en registro:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// --- Login ---
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Faltan datos' });

  try {
    const [usuario] = await db.execute('SELECT * FROM usuario WHERE email = ?', [email]);
    if (usuario.length) {
      const adminUser = usuario[0];
      const ok = await bcrypt.compare(password, adminUser.password);
      if (!ok) return res.status(400).json({ error: 'Correo o contraseña incorrectos' });

      req.session.user = {
        id: adminUser.id,
        nombre: adminUser.nombre,
        email: adminUser.email,
        rol: adminUser.rol
      };
      return res.json({ mensaje: 'Inicio de sesión exitoso', redirect: '/html/index.html' });
    }

    const [higienistas] = await db.execute('SELECT * FROM higienista WHERE email = ?', [email]);
    if (!higienistas.length) return res.status(400).json({ error: 'Correo o contraseña incorrectos' });

    const higienista = higienistas[0];
    const ok = await bcrypt.compare(password, higienista.password);
    if (!ok) return res.status(400).json({ error: 'Correo o contraseña incorrectos' });

    req.session.user = {
      id: higienista.id_higienista,
      nombre: higienista.nombre,
      apellido: higienista.apellido,
      email: higienista.email,
      rol: 'Higienista'
    };

    res.json({ mensaje: 'Inicio de sesión exitoso', redirect: '/html/index.html' });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// --- Logout ---
app.post('/api/logout', (req, res) => {
  if (!req.session) return res.json({ mensaje: 'No había sesión activa' });
  req.session.destroy(err => {
    if (err) {
      console.error('Error al cerrar sesión:', err);
      return res.status(500).json({ error: 'Error al cerrar sesión' });
    }
    res.clearCookie('toothire.sid', { httpOnly: true, secure: false, sameSite: 'lax' });
    res.json({ mensaje: 'Sesión cerrada correctamente' });
  });
});

// --- Higienistas (solo admin) ---
app.get('/api/higienistas', async (req, res) => {
  try {
    if (!req.session.user || req.session.user.rol !== 'Administrador') {
      return res.status(403).json({ error: 'No autorizado' });
    }
    const [rows] = await db.execute('SELECT * FROM higienista');
    res.json({ higienistas: rows });
  } catch (err) {
    console.error('Error obteniendo higienistas:', err);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

// --- Contacto ---
app.post('/api/contacto', async (req, res) => {
  const { nombre, correo, mensaje } = req.body;
  if (!nombre || !correo || !mensaje) return res.status(400).json({ error: 'Faltan datos' });

  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.SMTP_USER || 'TU_EMAIL_AQUI',
      pass: process.env.SMTP_PASS || 'TU_APP_PASSWORD_AQUI'
    }
  });

  try {
    await transporter.sendMail({
      from: correo,
      to: process.env.SMTP_USER || 'TU_EMAIL_AQUI',
      subject: `Nuevo mensaje de ${nombre}`,
      text: `De: ${nombre}\nCorreo: ${correo}\n\nMensaje:\n${mensaje}`
    });
    res.json({ exito: true });
  } catch (err) {
    console.error('Error enviando correo:', err);
    res.status(500).json({ error: 'Error al enviar el correo' });
  }
});

// --- Pacientes ---
app.get('/api/pacientes/buscar', async (req, res) => {
  const q = req.query.q?.trim();
  if (!q) return res.json([]);
  try {
    const [pacientes] = await db.execute(`
      SELECT id_paciente, nombre, apellido, email, telefono, direccion,
             fecha_nacimiento, historial, observaciones, consentimientos
      FROM paciente
    `);

    pacientes.forEach(p => {
      if (p.consentimientos) {
        try { p.consentimientos = JSON.parse(p.consentimientos); }
        catch { p.consentimientos = [p.consentimientos]; }
      } else { p.consentimientos = []; }
    });

    if (/^\d+$/.test(q)) {
      const resultadoID = pacientes.filter(p => p.id_paciente == q);
      if (resultadoID.length > 0) return res.json(resultadoID);
    }

    const fuse = new Fuse(pacientes, {
      keys: ['nombre', 'apellido', 'email', 'telefono', 'direccion', 'id_paciente'],
      threshold: 0.3
    });

    res.json(fuse.search(q).map(r => r.item));
  } catch (err) {
    console.error("Error en búsqueda:", err);
    res.status(500).json({ error: "Error del servidor" });
  }
});

// --- Paciente individual y CRUD ---
app.get('/api/paciente/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.execute(`
      SELECT id_paciente, nombre, apellido, email, telefono, direccion,
             fecha_nacimiento, historial, observaciones, consentimientos
      FROM paciente
      WHERE id_paciente = ?
    `, [id]);
    if (!rows.length) return res.status(404).json({ error: "Paciente no encontrado" });

    if (rows[0].consentimientos) {
      try { rows[0].consentimientos = JSON.parse(rows[0].consentimientos); }
      catch { rows[0].consentimientos = [rows[0].consentimientos]; }
    } else { rows[0].consentimientos = []; }

    res.json(rows[0]);
  } catch (err) {
    console.error("Error obteniendo paciente:", err);
    res.status(500).json({ error: "Error del servidor" });
  }
});

app.post('/api/paciente', async (req, res) => {
  const { nombre, apellido, email, telefono, direccion,
          fecha_nacimiento, historial, observaciones, consentimientos } = req.body;
  try {
    const [result] = await db.execute(`
      INSERT INTO paciente (nombre, apellido, email, telefono, direccion,
        fecha_nacimiento, historial, observaciones, consentimientos)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [nombre, apellido, email, telefono, direccion, fecha_nacimiento,
        historial, observaciones, JSON.stringify(consentimientos || [])]
    );
    res.json({ mensaje: "Paciente creado correctamente", id_paciente: result.insertId });
  } catch (err) {
    console.error("Error creando paciente:", err);
    res.status(500).json({ error: "Error del servidor" });
  }
});

app.put('/api/paciente/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, apellido, email, telefono, direccion,
          fecha_nacimiento, historial, observaciones, consentimientos } = req.body;
  try {
    await db.execute(`
      UPDATE paciente SET nombre=?, apellido=?, email=?, telefono=?, direccion=?,
        fecha_nacimiento=?, historial=?, observaciones=?, consentimientos=?
      WHERE id_paciente=?
    `, [nombre, apellido, email, telefono, direccion, fecha_nacimiento,
        historial, observaciones, JSON.stringify(consentimientos || []), id]
    );
    res.json({ mensaje: "Paciente actualizado correctamente" });
  } catch (err) {
    console.error("Error actualizando paciente:", err);
    res.status(500).json({ error: "Error del servidor" });
  }
});

// --- Documentos de paciente ---
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

app.use('/uploads', express.static(uploadDir));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.post('/api/paciente/:id/documento', upload.single('documento'), async (req, res) => {
  const id_paciente = req.params.id;
  if (!req.file) return res.status(400).json({ mensaje: "No se recibió ningún archivo" });

  try {
    const { originalname, filename, mimetype } = req.file;
    await db.query(`
      INSERT INTO documentos (id_paciente, nombre_archivo, ruta, tipo, fecha_subida)
      VALUES (?, ?, ?, ?, NOW())
    `, [id_paciente, originalname, filename, mimetype]);
    res.json({ mensaje: "Archivo subido correctamente", archivo: filename });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al guardar el archivo" });
  }
});

app.get('/api/paciente/:id/documentos', async (req, res) => {
  const id_paciente = req.params.id;
  const [docs] = await db.query(`
    SELECT id_documento, nombre_archivo, ruta, tipo, fecha_subida
    FROM documentos WHERE id_paciente=?
  `, [id_paciente]);
  res.json(docs);
});

app.delete('/api/documento/:id', async (req, res) => {
  const id = req.params.id;
  const [[doc]] = await db.query("SELECT ruta FROM documentos WHERE id_documento = ?", [id]);
  if (!doc) return res.status(404).json({ mensaje: "Documento no encontrado" });

  fs.unlinkSync(path.join(uploadDir, doc.ruta));
  await db.query("DELETE FROM documentos WHERE id_documento = ?", [id]);
  res.json({ mensaje: "Documento eliminado correctamente" });
});

// ================== Frontend ==================
const frontendPath = path.join(__dirname, 'public');
app.use(express.static(frontendPath));

// 404 para rutas /api no definidas
app.all(/^\/api\/.*/, (req, res) => res.status(404).json({ error: 'API no encontrada' }));

// SPA catch-all (todas las rutas que NO empiecen con /api)
app.all(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(frontendPath, 'html/index.html'));
});

// ================== INICIAR SERVIDOR ==================
(async () => {
  try {
    await connectToDatabase();
   app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor corriendo y aceptando conexiones externas en puerto ${PORT}`);
});
  } catch (err) {
    console.error('❌ Error iniciando la aplicación:', err);
    process.exit(1);
  }
})();
