const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({

    // nombre de usuario
    nombre: {
        type: String,
        required: true,
        trim: true
    },

    //apellido del usuario
    apellido: {
        type: String,
        required: true,
        trim: true
    },

    //documento del usuario
    documento: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // correo del usuario
    correo: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    // nombre de usuario
    usuario: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    // contraseña del usuario
    password: {
        type: String,
        required: true
    },

    //rol del usuario
    rol: {
        type: String,
        required: true,
        enum: ['Administrador', 'Bibliotecario']
    },

    // fecha de registro, de forma automatica
    fechaRegistro: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model('Usuario', UsuarioSchema);