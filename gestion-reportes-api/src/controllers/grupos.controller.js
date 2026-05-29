const GrupoModel = require('../models/Grupo');

const getGrupos = async (req, res) => {
    try {
        const grupos = await GrupoModel.obtenerTodos();
        res.status(200).json({ exito: true, data: grupos });
    } catch (error) {
        res.status(500).json({ exito: false, mensaje: 'Error al obtener edificios' });
    }
};

module.exports = { getGrupos };