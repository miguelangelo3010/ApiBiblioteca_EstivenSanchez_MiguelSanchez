// Importamos Express
const express = require('express');

const router = express.Router();

// Importamos el controlador
const {

    registrarUsuario,
    login

} = require('../controllers/usuarioController');

// Ruta para registrar usuarios
router.post('/registro', registrarUsuario);

// Ruta para iniciar sesión
router.post('/login', login);

// Exportamos las rutas
module.exports = router;