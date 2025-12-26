const express = require('express');
const { generateToken, hashPassword, comparePassword } = require('../middleware/auth');
const router = express.Router();

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña son requeridos' });
  }

  req.db.get(
    'SELECT * FROM usuarios WHERE username = ? AND activo = 1',
    [username],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Error en la base de datos' });
      }

      if (!user || !comparePassword(password, user.password)) {
        return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
      }

      const token = generateToken(user);
      res.json({
        message: 'Login exitoso',
        token,
        user: {
          id: user.id,
          username: user.username,
          nombre: user.nombre,
          rol: user.rol
        }
      });
    }
  );
});

// Registrar nuevo usuario (requiere autenticación)
router.post('/register', (req, res) => {
  const { username, password, nombre, rol } = req.body;

  if (!username || !password || !nombre) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  const hashedPassword = hashPassword(password);

  req.db.run(
    `INSERT INTO usuarios (username, password, nombre, rol) 
     VALUES (?, ?, ?, ?)`,
    [username, hashedPassword, nombre, rol || 'Usuario'],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'El nombre de usuario ya existe' });
        }
        return res.status(500).json({ error: 'Error al crear usuario' });
      }

      res.status(201).json({
        message: 'Usuario creado exitosamente',
        userId: this.lastID
      });
    }
  );
});

// Obtener lista de usuarios
router.get('/usuarios', (req, res) => {
  req.db.all(
    'SELECT id, username, nombre, rol, fecha_creacion FROM usuarios WHERE activo = 1',
    (err, users) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener usuarios' });
      }
      res.json(users);
    }
  );
});

module.exports = router;