const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Obtener todos los movimientos
router.get('/', authenticateToken, (req, res) => {
  const { tipo, fecha_desde, fecha_hasta, page = 1, limit = 10 } = req.query;
  const offset = (page - 1) * limit;

  let query = `
    SELECT m.*, p.numero_inventario, p.caracteristicas, u.nombre as usuario_nombre
    FROM movimientos m
    JOIN productos p ON m.producto_id = p.id
    JOIN usuarios u ON m.usuario_id = u.id
    WHERE 1=1
  `;
  let params = [];

  if (tipo) {
    query += ` AND m.tipo = ?`;
    params.push(tipo);
  }

  if (fecha_desde) {
    query += ` AND DATE(m.fecha_movimiento) >= ?`;
    params.push(fecha_desde);
  }

  if (fecha_hasta) {
    query += ` AND DATE(m.fecha_movimiento) <= ?`;
    params.push(fecha_hasta);
  }

  query += ` ORDER BY m.fecha_movimiento DESC LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  req.db.all(query, params, (err, movimientos) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener movimientos' });
    }

    req.db.get(
      'SELECT COUNT(*) as total FROM movimientos',
      (err, countResult) => {
        if (err) {
          return res.status(500).json({ error: 'Error al contar movimientos' });
        }

        res.json({
          movimientos,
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

// Registrar nuevo movimiento
router.post('/', authenticateToken, (req, res) => {
  const { tipo, producto_id, cantidad, descripcion, referencia } = req.body;

  if (!tipo || !producto_id || !cantidad || !descripcion) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  if (!['ENTRADA', 'SALIDA', 'AJUSTE'].includes(tipo)) {
    return res.status(400).json({ error: 'Tipo de movimiento inválido' });
  }

  // Verificar que el producto existe
  req.db.get(
    'SELECT * FROM productos WHERE id = ?',
    [producto_id],
    (err, producto) => {
      if (err) {
        return res.status(500).json({ error: 'Error al verificar producto' });
      }

      if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }

      // Para salidas, verificar stock suficiente
      if (tipo === 'SALIDA') {
        req.db.get(
          `SELECT 
            (SELECT COALESCE(SUM(cantidad), 0) FROM movimientos WHERE producto_id = ? AND tipo = 'ENTRADA') -
            (SELECT COALESCE(SUM(cantidad), 0) FROM movimientos WHERE producto_id = ? AND tipo = 'SALIDA') as stock_actual`,
          [producto_id, producto_id],
          (err, stock) => {
            if (err) {
              return res.status(500).json({ error: 'Error al verificar stock' });
            }

            if (stock.stock_actual < cantidad) {
              return res.status(400).json({ error: 'Stock insuficiente' });
            }

            registrarMovimiento();
          }
        );
      } else {
        registrarMovimiento();
      }
    }
  );

  function registrarMovimiento() {
    req.db.run(
      `INSERT INTO movimientos (tipo, producto_id, cantidad, descripcion, usuario_id, referencia)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [tipo, producto_id, cantidad, descripcion, req.user.id, referencia],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error al registrar movimiento' });
        }

        res.status(201).json({
          message: 'Movimiento registrado exitosamente',
          movimientoId: this.lastID
        });
      }
    );
  }
});

// Obtener estadísticas de movimientos
router.get('/estadisticas', authenticateToken, (req, res) => {
  const { fecha_desde, fecha_hasta } = req.query;

  let query = `
    SELECT 
      tipo,
      COUNT(*) as total_movimientos,
      SUM(cantidad) as total_cantidad
    FROM movimientos
    WHERE 1=1
  `;
  let params = [];

  if (fecha_desde) {
    query += ` AND DATE(fecha_movimiento) >= ?`;
    params.push(fecha_desde);
  }

  if (fecha_hasta) {
    query += ` AND DATE(fecha_movimiento) <= ?`;
    params.push(fecha_hasta);
  }

  query += ` GROUP BY tipo`;

  req.db.all(query, params, (err, estadisticas) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener estadísticas' });
    }

    res.json(estadisticas);
  });
});

module.exports = router;