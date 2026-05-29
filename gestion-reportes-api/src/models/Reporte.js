const { pool } = require('../config/db');

const obtenerTodos = async () => {
    const query = `
        SELECT 
            r.id, 
            r.fechaCreacion, 
            r.nombreSolicitante, 
            r.estado,
            e.nombre AS nombreEspacio,
            te.nombre AS tipoUbicacion
        FROM Reporte r
        JOIN Espacio e ON r.espacioId = e.id
        JOIN TipoEspacio te ON e.tipoEspacioId = te.id
        ORDER BY r.fechaCreacion DESC;
    `;
    const [rows] = await pool.query(query);
    return rows;
};

const crearNuevo = async (datos) => {
    const { fechaInspeccion, nombreSolicitante, espacioId, descripcion, observaciones, evaluacion } = datos;
    
    const query = `
        INSERT INTO Reporte 
        (fechaInspeccion, nombreSolicitante, espacioId, descripcion, observaciones, evaluacion, estado) 
        VALUES (?, ?, ?, ?, ?, ?, 'PENDIENTE')
    `;
    
    const [resultado] = await pool.query(query, [
        fechaInspeccion,
        nombreSolicitante,
        espacioId,
        descripcion || null,
        observaciones || null,
        evaluacion ? JSON.stringify(evaluacion) : null
    ]);
    
    return resultado.insertId; 
};

const obtenerPorId = async (id) => {
    const query = `
        SELECT 
            r.*, 
            e.nombre AS nombreEspacio, 
            te.nombre AS tipoUbicacion,
            g.nombre AS nombreEdificio
        FROM Reporte r
        JOIN Espacio e ON r.espacioId = e.id
        JOIN TipoEspacio te ON e.tipoEspacioId = te.id
        JOIN Grupo g ON e.grupoId = g.id
        WHERE r.id = ?;
    `;
    const [rows] = await pool.query(query, [id]);
    return rows[0]; 
};

const actualizarEstado = async (id, nuevoEstado) => {
    const query = 'UPDATE Reporte SET estado = ? WHERE id = ?';
    const [resultado] = await pool.query(query, [nuevoEstado, id]);
    return resultado.affectedRows > 0; // Retorna true si se actualizó algo
};

module.exports = { obtenerTodos, crearNuevo, obtenerPorId, actualizarEstado };