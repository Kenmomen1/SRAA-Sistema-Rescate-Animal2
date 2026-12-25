const Rescate = require('../models/Rescate');

// GET /rescates - Listar todos los casos
exports.obtenerRescates = async (req, res) => {
  try {
    const rescates = await Rescate.find().sort({ createdAt: -1 });
    res.status(200).json(rescates);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los rescates', error: error.message });
  }
};

// GET /rescates/:id - Obtener un caso por ID
exports.obtenerRescatePorId = async (req, res) => {
  try {
    const rescate = await Rescate.findById(req.params.id);
    if (!rescate) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    res.status(200).json(rescate);
  } catch (error) {
    res.status(400).json({ mensaje: 'ID inválido o error en la consulta', error: error.message });
  }
};

// POST /rescates - Crear un nuevo caso
exports.crearRescate = async (req, res) => {
  try {
    const nuevoRescate = new Rescate(req.body);
    const rescateGuardado = await nuevoRescate.save();
    res.status(201).json(rescateGuardado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar el rescate', error: error.message });
  }
};

// PUT /rescates/:id - Actualizar un caso existente
exports.actualizarRescate = async (req, res) => {
  try {
    const rescateActualizado = await Rescate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!rescateActualizado) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    res.status(200).json(rescateActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el rescate', error: error.message });
  }
};

// DELETE /rescates/:id - Eliminar un caso
exports.eliminarRescate = async (req, res) => {
  try {
    const rescateEliminado = await Rescate.findByIdAndDelete(req.params.id);
    if (!rescateEliminado) {
      return res.status(404).json({ mensaje: 'Rescate no encontrado' });
    }
    res.status(200).json({ mensaje: 'Rescate eliminado correctamente', id: req.params.id });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al eliminar el rescate', error: error.message });
  }
};