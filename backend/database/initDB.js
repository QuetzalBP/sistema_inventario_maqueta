const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, 'inventario.db');
const db = new sqlite3.Database(dbPath);

// Inicializar la base de datos
db.serialize(() => {
  // Tabla de usuarios
  db.run(`CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    nombre TEXT NOT NULL,
    rol TEXT NOT NULL DEFAULT 'Usuario',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT 1
  )`);

  // Tabla de productos
  db.run(`CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    numero_inventario TEXT UNIQUE NOT NULL,
    caracteristicas TEXT NOT NULL,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    numero_serie TEXT UNIQUE,
    estado TEXT NOT NULL DEFAULT 'Activo',
    color TEXT,
    observaciones TEXT,
    stock_minimo INTEGER DEFAULT 0,
    stock_actual INTEGER DEFAULT 0,
    ubicacion TEXT,
    fecha_ingreso DATETIME DEFAULT CURRENT_TIMESTAMP,
    usuario_creacion INTEGER,
    FOREIGN KEY (usuario_creacion) REFERENCES usuarios (id)
  )`);

  // Tabla de movimientos
  db.run(`CREATE TABLE IF NOT EXISTS movimientos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL, -- 'ENTRADA', 'SALIDA', 'AJUSTE'
    producto_id INTEGER NOT NULL,
    cantidad INTEGER NOT NULL,
    descripcion TEXT NOT NULL,
    fecha_movimiento DATETIME DEFAULT CURRENT_TIMESTAMP,
    usuario_id INTEGER NOT NULL,
    referencia TEXT,
    FOREIGN KEY (producto_id) REFERENCES productos (id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
  )`);

  // Insertar usuario administrador por defecto
  const adminPassword = bcrypt.hashSync('admin123', 10);
  db.run(`INSERT OR IGNORE INTO usuarios (username, password, nombre, rol) 
          VALUES (?, ?, ?, ?)`, 
          ['admin', adminPassword, 'Administrador Principal', 'Administrador']);

  // Insertar algunos productos de ejemplo
  db.run(`INSERT OR IGNORE INTO productos (
    numero_inventario, caracteristicas, marca, modelo, numero_serie, estado, color, observaciones
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, 
  ['INV-001', 'Computadora Desktop HP', 'HP', 'ProDesk 400 G7', 'SN123456', 'Activo', 'Negro', 'Asignado a dirección']);

  console.log('Base de datos inicializada correctamente');
});

db.close();