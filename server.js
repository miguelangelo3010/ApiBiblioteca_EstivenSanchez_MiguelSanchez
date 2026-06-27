require('dotenv').config();

const express = require('express');
const conectarDB = require('./config/db');

const app = express();

conectarDB();

app.use(express.json());

// Módulo de usuarios
app.use('/api/usuarios', require('./routes/usuarioRoutes'));
//  módulo de libros
app.use('/api/libros', require('./routes/libroRoutes'));

app.get('/', (req, res) => {

    res.json({
        mensaje: 'Bienvenido a la API Biblioteca'
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log(` Servidor ejecutándose en el puerto ${PORT}`);

});