const express = require('express');
const router = express.Router();
const {
  obtenerRescates,
  obtenerRescatePorId,
  crearRescate,
  actualizarRescate,
  eliminarRescate
} = require('../controllers/rescateController');

router.get('/', obtenerRescates);
router.get('/:id', obtenerRescatePorId);
router.post('/', crearRescate);
router.put('/:id', actualizarRescate);
router.delete('/:id', eliminarRescate);

module.exports = router;