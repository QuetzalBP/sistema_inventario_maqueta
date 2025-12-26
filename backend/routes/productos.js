const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Obtener todos los productos
router.get('/', authenticateToken, (req, res) => {
  const { search, estado, page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  let query = `
    SELECT p.*, 
           (SELECT COUNT(*) FROM movimientos m WHERE m.producto_id = p.id AND m.tipo = 'ENTRADA') as total_entradas,
           (SELECT COUNT(*) FROM movimientos m WHERE m.producto_id = p.id AND m.tipo = 'SALIDA') as total_salidas
    FROM productos p 
    WHERE 1=1
  `;
  let params = [];

  if (search) {
    query += ` AND (
      p.numero_inventario LIKE ? OR 
      p.caracteristicas LIKE ? OR 
      p.marca LIKE ? OR 
      p.modelo LIKE ? OR 
      p.numero_serie LIKE ?
    )`;
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm, searchTerm, searchTerm);
  }

  if (estado) {
    query += ` AND p.estado = ?`;
    params.push(estado);
  }

  query += ` ORDER BY p.id DESC LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  req.db.all(query, params, (err, productos) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener productos' });
    }

    // Obtener el total para paginación
    req.db.get(
      'SELECT COUNT(*) as total FROM productos',
      (err, countResult) => {
        if (err) {
          return res.status(500).json({ error: 'Error al contar productos' });
        }

        res.json({
          productos,
          pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total: countResult.total,
            pages: Math.ceil(countResult.total / limit)
          }
        });
      }
    );
  });
});

// Obtener un producto por ID
router.get('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  req.db.get(
    `SELECT p.*, 
            u.nombre as usuario_creacion_nombre
     FROM productos p
     LEFT JOIN usuarios u ON p.usuario_creacion = u.id
     WHERE p.id = ?`,
    [id],
    (err, producto) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener producto' });
      }

      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      res.json(producto);
    }
  );
});

// Crear nuevo producto
router.post('/', authenticateToken, (req, res) => {
  const {
    numero_inventario,
    caracteristicas,
    marca,
    modelo,
    numero_serie,
    estado,
    color,
    observaciones,
    stock_minimo,
    stock_actual,
    ubicacion
  } = req.body;

  if (!numero_inventario || !caracteristicas || !marca || !modelo) {
    return res.status(400).json({ error: 'Campos requeridos faltantes' });
  }

  req.db.run(
    `INSERT INTO productos (
      numero_inventario, caracteristicas, marca, modelo, numero_serie, 
      estado, color, observaciones, stock_minimo, stock_actual, 
      ubicacion, usuario_creacion
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      numero_inventario, caracteristicas, marca, modelo, numero_serie,
      estado || 'Activo', color, observaciones, stock_minimo || 0, stock_actual || 0,
      ubicacion, req.user.id
    ],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'El número de inventario o serie ya existe' });
        }
        return res.status(500).json({ error: 'Error al crear producto' });
      }

      // Registrar movimiento de entrada inicial
      if (stock_actual > 0) {
        req.db.run(
          `INSERT INTO movimientos (tipo, producto_id, cantidad, descripcion, usuario_id, referencia)
           VALUES (?, ?, ?, ?, ?, ?)`,
          ['ENTRADA', this.lastID, stock_actual, 'Entrada inicial del producto', req.user.id, 'CREACION']
        );
      }

      res.status(201).json({
        message: 'Producto creado exitosamente',
        productoId: this.lastID
      });
    }
  );
});

// Actualizar producto
router.put('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const {
    caracteristicas,
    marca,
    modelo,
    estado,
    color,
    observaciones,
    stock_minimo,
    ubicacion
  } = req.body;

  req.db.run(
    `UPDATE productos 
     SET caracteristicas = ?, marca = ?, modelo = ?, estado = ?, 
         color = ?, observaciones = ?, stock_minimo = ?, ubicacion = ?
     WHERE id = ?`,
    [caracteristicas, marca, modelo, estado, color, observaciones, stock_minimo, ubicacion, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar producto' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      res.json({ message: 'Producto actualizado exitosamente' });
    }
  );
});

// Eliminar producto (soft delete)
router.delete('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  req.db.run(
    'UPDATE productos SET estado = "Baja" WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al eliminar producto' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      res.json({ message: 'Producto eliminado exitosamente' });
    }
  );
});

module.exports = router;