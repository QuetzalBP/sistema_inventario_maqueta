const express = require('express');
const ExcelJS = require('exceljs');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Generar reporte de inventario en Excel
router.get('/inventario/excel', authenticateToken, (req, res) => {
  const { estado } = req.query;

  let query = `
    SELECT p.*, 
           (SELECT COALESCE(SUM(cantidad), 0) FROM movimientos m WHERE m.producto_id = p.id AND m.tipo = 'ENTRADA') as total_entradas,
           (SELECT COALESCE(SUM(cantidad), 0) FROM movimientos m WHERE m.producto_id = p.id AND m.tipo = 'SALIDA') as total_salidas
    FROM productos p
    WHERE 1=1
  `;
  let params = [];

  if (estado) {
    query += ` AND p.estado = ?`;
    params.push(estado);
  }

  query += ` ORDER BY p.numero_inventario`;

  req.db.all(query, params, async (err, productos) => {
    if (err) {
      return res.status(500).json({ error: 'Error al generar reporte' });
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Inventario');

    // Configurar columnas
    worksheet.columns = [
      { header: 'No. Inventario', key: 'numero_inventario', width: 15 },
      { header: 'Características', key: 'caracteristicas', width: 30 },
      { header: 'Marca', key: 'marca', width: 15 },
      { header: 'Modelo', key: 'modelo', width: 15 },
      { header: 'No. Serie', key: 'numero_serie', width: 15 },
      { header: 'Estado', key: 'estado', width: 12 },
      { header: 'Color', key: 'color', width: 10 },
      { header: 'Stock Actual', key: 'stock_actual', width: 12 },
      { header: 'Ubicación', key: 'ubicacion', width: 15 },
      { header: 'Observaciones', key: 'observaciones', width: 25 }
    ];

    // Agregar datos
    productos.forEach(producto => {
      worksheet.addRow({
        numero_inventario: producto.numero_inventario,
        caracteristicas: producto.caracteristicas,
        marca: producto.marca,
        modelo: producto.modelo,
        numero_serie: producto.numero_serie,
        estado: producto.estado,
        color: producto.color,
        stock_actual: producto.total_entradas - producto.total_salidas,
        ubicacion: producto.ubicacion,
        observaciones: producto.observaciones
      });
    });

    // Estilizar encabezados
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF8B0000' }
    };
    worksheet.getRow(1).font = { color: { argb: 'FFFFFFFF' }, bold: true };

    // Configurar respuesta
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=reporte_inventario.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  });
});

// Generar reporte de movimientos en Excel
router.get('/movimientos/excel', authenticateToken, (req, res) => {
  const { tipo, fecha_desde, fecha_hasta } = req.query;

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

  query += ` ORDER BY m.fecha_movimiento DESC`;

  req.db.all(query, params, async (err, movimientos) => {
    if (err) {
      return res.status(500).json({ error: 'Error al generar reporte' });
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Movimientos');

    worksheet.columns = [
      { header: 'Fecha', key: 'fecha', width: 15 },
      { header: 'Tipo', key: 'tipo', width: 10 },
      { header: 'No. Inventario', key: 'numero_inventario', width: 15 },
      { header: 'Producto', key: 'caracteristicas', width: 25 },
      { header: 'Cantidad', key: 'cantidad', width: 10 },
      { header: 'Descripción', key: 'descripcion', width: 30 },
      { header: 'Usuario', key: 'usuario_nombre', width: 20 },
      { header: 'Referencia', key: 'referencia', width: 15 }
    ];

    movimientos.forEach(movimiento => {
      worksheet.addRow({
        fecha: new Date(movimiento.fecha_movimiento).toLocaleDateString('es-MX'),
        tipo: movimiento.tipo,
        numero_inventario: movimiento.numero_inventario,
        caracteristicas: movimiento.caracteristicas,
        cantidad: movimiento.cantidad,
        descripcion: movimiento.descripcion,
        usuario_nombre: movimiento.usuario_nombre,
        referencia: movimiento.referencia
      });
    });

    // Estilizar encabezados
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF8B0000' }
    };
    worksheet.getRow(1).font = { color: { argb: 'FFFFFFFF' }, bold: true };

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=reporte_movimientos.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  });
});

// Obtener dashboard stats
router.get('/dashboard', authenticateToken, (req, res) => {
  const queries = {
    totalProductos: 'SELECT COUNT(*) as total FROM productos WHERE estado != "Baja"',
    totalMovimientos: 'SELECT COUNT(*) as total FROM movimientos',
    entradasMes: `SELECT COUNT(*) as total FROM movimientos 
                  WHERE tipo = "ENTRADA" AND strftime("%Y-%m", fecha_movimiento) = strftime("%Y-%m", "now")`,
    salidasMes: `SELECT COUNT(*) as total FROM movimientos 
                 WHERE tipo = "SALIDA" AND strftime("%Y-%m", fecha_movimiento) = strftime("%Y-%m", "now")`,
    productosBajoStock: `SELECT COUNT(*) as total FROM productos 
                         WHERE stock_actual <= stock_minimo AND estado = "Activo"`,
    movimientosRecientes: `SELECT m.*, p.numero_inventario, u.nombre as usuario_nombre
                          FROM movimientos m
                          JOIN productos p ON m.producto_id = p.id
                          JOIN usuarios u ON m.usuario_id = u.id
                          ORDER BY m.fecha_movimiento DESC LIMIT 5`
  };

  const results = {};

  // Ejecutar todas las consultas
  const promises = Object.keys(queries).map(key => {
    return new Promise((resolve, reject) => {
      req.db.all(queries[key], (err, rows) => {
        if (err) reject(err);
        else {
          results[key] = rows;
          resolve();
        }
      });
    });
  });

  Promise.all(promises)
    .then(() => {
      res.json({
        totalProductos: results.totalProductos[0].total,
        totalMovimientos: results.totalMovimientos[0].total,
        entradasMes: results.entradasMes[0].total,
        salidasMes: results.salidasMes[0].total,
        productosBajoStock: results.productosBajoStock[0].total,
        movimientosRecientes: results.movimientosRecientes
      });
    })
    .catch(err => {
      res.status(500).json({ error: 'Error al obtener estadísticas del dashboard' });
    });
});

module.exports = router;