// Importamos mongoose
const mongoose = require('mongoose');

// Creamos el esquema del libro
const LibroSchema = new mongoose.Schema({

    // Código ISBN del libro
    isbn: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // Título del libro
    titulo: {
        type: String,
        required: true,
        trim: true
    },

    // Autor
    autor: {
        type: String,
        required: true,
        trim: true
    },

    // Editorial
    editorial: {
        type: String,
        required: true,
        trim: true
    },

    // Categoría
    categoria: {
        type: String,
        required: true,
        trim: true
    },

    // Año de publicación
    anioPublicacion: {
        type: Number,
        required: true
    },

    // Cantidad de libros
    cantidad: {
        type: Number,
        required: true
    },

    // Estado del libro
    estado: {
        type: String,
        enum: ['Disponible', 'Prestado'],
        default: 'Disponible'
    },

    // Fecha de creación
    fechaRegistro: {
        type: Date,
        default: Date.now
    }

});

// Exportamos el modelo
module.exports = mongoose.model('Libro', LibroSchema);