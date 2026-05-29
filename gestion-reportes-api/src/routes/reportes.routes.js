const { Router } = require('express');
const { getReportes, crearReporte, getReporteById, cambiarEstado } = require('../controllers/reportes.controller'); 

const router = Router();

router.get('/', getReportes);
router.post('/', crearReporte);
router.get('/:id', getReporteById);
router.put('/:id/estado', cambiarEstado);

module.exports = router;