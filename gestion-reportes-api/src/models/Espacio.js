const { pool } = require('../config/db');

const obtenerTodos = async (grupoId = null) => {
    let query = 'SELECT id, nombre, piso FROM Espacio WHERE activo = TRUE';
    const params = [];
    
    if (grupoId) {
        query += ' AND grupoId = ?';
        params.push(grupoId);
    }
    
    query += ' ORDER BY nombre ASC';
    const [rows] = await pool.query(query, params);
    return rows;
};

module.exports = { obtenerTodos };