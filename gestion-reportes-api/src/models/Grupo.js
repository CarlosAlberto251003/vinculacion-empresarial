const { pool } = require('../config/db');

const obtenerTodos = async () => {
    const query = 'SELECT id, nombre FROM Grupo WHERE activo = TRUE ORDER BY nombre ASC';
    const [rows] = await pool.query(query);
    return rows;
};

module.exports = { obtenerTodos };