const ReporteModel = require('../models/Reporte');

const getReportes = async (req, res) => {
    try {
        const reportes = await ReporteModel.obtenerTodos();
        res.status(200).json({
            exito: true,
            total: reportes.length,
            data: reportes
        });
    } catch (error) {
        console.error('Error al obtener reportes:', error);
        res.status(500).json({ exito: false, mensaje: 'Error interno del servidor' });
    }
};

const crearReporte = async (req, res) => {
    try {
        const nuevoId = await ReporteModel.crearNuevo(req.body);
        
        res.status(201).json({
            exito: true,
            mensaje: 'Reporte creado exitosamente',
            reporteId: nuevoId
        });
    } catch (error) {
        console.error('Error al crear el reporte:', error);
        res.status(500).json({ exito: false, mensaje: 'Error al guardar en la base de datos' });
    }
};

const getReporteById = async (req, res) => {
    try {
        const { id } = req.params;
        const reporte = await ReporteModel.obtenerPorId(id);
        
        if (!reporte) {
            return res.status(404).json({ exito: false, mensaje: 'Reporte no encontrado' });
        }
        
        res.status(200).json({ exito: true, data: reporte });
    } catch (error) {
        console.error('Error al obtener el reporte:', error);
        res.status(500).json({ exito: false, mensaje: 'Error interno del servidor' });
    }
};

const cambiarEstado = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body; 

        const actualizado = await ReporteModel.actualizarEstado(id, estado);

        if (!actualizado) {
            return res.status(404).json({ exito: false, mensaje: 'Reporte no encontrado' });
        }

        res.status(200).json({ exito: true, mensaje: 'Estado actualizado correctamente' });
    } catch (error) {
        console.error('Error al actualizar estado:', error);
        res.status(500).json({ exito: false, mensaje: 'Error al actualizar la base de datos' });
    }
};

module.exports = { getReportes, crearReporte, getReporteById, cambiarEstado };