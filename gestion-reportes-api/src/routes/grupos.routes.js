const { Router } = require('express');
const { getGrupos } = require('../controllers/grupos.controller');

const router = Router();
router.get('/', getGrupos);

module.exports = router;