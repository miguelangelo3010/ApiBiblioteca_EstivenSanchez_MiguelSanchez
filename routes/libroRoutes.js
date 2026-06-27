const express = require('express');

const router = express.Router();

const {

    registrarLibro,
    obtenerLibros,
    obtenerLibroPorId,
    actualizarLibro,
    eliminarLibro

} = require('../controllers/libroController');

// Registrar libro
router.post('/', registrarLibro);
// Obtener todos los libros
router.get('/', obtenerLibros);

// Obtener un libro por ID
router.get('/:id', obtenerLibroPorId);
// Actualizar un libro
router.put('/:id', actualizarLibro);

// Eliminar un libro
router.delete('/:id', eliminarLibro);

module.exports = router;