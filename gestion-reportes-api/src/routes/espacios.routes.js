const { Router } = require('express');
const { getEspacios } = require('../controllers/espacios.controller');

const router = Router();

router.get('/', getEspacios);

module.exports = router;