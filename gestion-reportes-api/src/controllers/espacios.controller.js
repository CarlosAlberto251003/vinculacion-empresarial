const EspacioModel = require('../models/Espacio');

const getEspacios = async (req, res) => {
    try {
        const { grupoId } = req.query; 
        const espacios = await EspacioModel.obtenerTodos(grupoId);
        
        res.status(200).json({ exito: true, data: espacios });
    } catch (error) {
        res.status(500).json({ exito: false, mensaje: 'Error al obtener espacios' });
    }
};

module.exports = { getEspacios };