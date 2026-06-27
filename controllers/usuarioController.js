// Importamos el modelo Usuario
const Usuario = require('../models/usuario');

// Librería para cifrar contraseñas
const bcrypt = require('bcryptjs');

// Registrar un nuevo usuario
exports.registrarUsuario = async (req, res) => {

    // Extraemos la información enviada desde Postman
    const {
        nombre,
        apellido,
        documento,
        correo,
        usuario,
        password,
        rol
    } = req.body;

    try {

        // Verificar si ya existe el documento
        let existeDocumento = await Usuario.findOne({ documento });

        if (existeDocumento) {

            return res.status(400).json({
                mensaje: 'El documento ya se encuentra registrado.'
            });

        }

        // Verificar si ya existe el correo
        let existeCorreo = await Usuario.findOne({ correo });

        if (existeCorreo) {

            return res.status(400).json({
                mensaje: 'El correo ya se encuentra registrado.'
            });

        }

        // Verificar si ya existe el usuario
        let existeUsuario = await Usuario.findOne({ usuario });

        if (existeUsuario) {

            return res.status(400).json({
                mensaje: 'El nombre de usuario ya existe.'
            });

        }

        // Generamos el hash de la contraseña
        const salt = await bcrypt.genSalt(10);

        const passwordHash = await bcrypt.hash(password, salt);

        // Creamos el objeto usuario
        const nuevoUsuario = new Usuario({

            nombre,
            apellido,
            documento,
            correo,
            usuario,
            password: passwordHash,
            rol

        });

        // Guardamos el usuario en MongoDB
        await nuevoUsuario.save();

        // Respondemos al cliente
        res.status(201).json({

            mensaje: 'Usuario registrado correctamente.',


        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};

//Inicio de sesión
exports.login = async (req, res) => {

    const {

        usuario,
        password

    } = req.body;

    try {

        // Buscar usuario
        const user = await Usuario.findOne({ usuario });

        if (!user) {

            return res.status(401).json({

                mensaje: 'Usuario o contraseña incorrectos.'

            });

        }

        // Comparar contraseña
        const coincide = await bcrypt.compare(

            password,
            user.password

        );

        if (!coincide) {

            return res.status(401).json({

                mensaje: 'Usuario o contraseña incorrectos.'

            });

        }

        res.status(200).json({

            mensaje: 'Inicio de sesión exitoso.',


        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};