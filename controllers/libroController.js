// Se importa el modelo
const Libro = require('../models/libro');

// Registrar un nuevo libro
exports.registrarLibro = async (req, res) => {

    try {

        const {

            isbn,
            titulo,
            autor,
            editorial,
            categoria,
            anioPublicacion,
            cantidad,
            estado

        } = req.body;

        // Verificar si el ISBN ya existe
        const existeLibro = await Libro.findOne({ isbn });

        if (existeLibro) {

            return res.status(400).json({

                mensaje: 'El ISBN ya está registrado.'

            });

        }

        // Crear el libro
        const nuevoLibro = new Libro({

            isbn,
            titulo,
            autor,
            editorial,
            categoria,
            anioPublicacion,
            cantidad,
            estado

        });

        // Guardar en MongoDB
        await nuevoLibro.save();

        res.status(201).json({

            mensaje: 'Libro registrado correctamente.'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};


// Obtener todos los libros registrados

exports.obtenerLibros = async (req, res) => {

    try {

        // Consultar todos los libros de la colección
        const libros = await Libro.find();

        // Responder con la lista de libros
        res.status(200).json({

            cantidad: libros.length,
            libros

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};


 // Obtener un libro por su ID
 
exports.obtenerLibroPorId = async (req, res) => {

    try {

        // Obtener el ID enviado en la URL
        const { id } = req.params;

        // Buscar el libro
        const libro = await Libro.findById(id);

        // Verificar si existe
        if (!libro) {

            return res.status(404).json({

                mensaje: 'Libro no encontrado.'

            });

        }

        // Responder con el libro encontrado
        res.status(200).json(libro);

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};

// Actualizar un libro
exports.actualizarLibro = async (req, res) => {

    try {

        // Obtener el ID enviado por la URL
        const { id } = req.params;

        // Buscar y actualizar el libro
        const libroActualizado = await Libro.findByIdAndUpdate(

            id,

            req.body,

            {
                new: true,          // Devuelve el documento actualizado
                runValidators: true // Aplica las validaciones del modelo
            }

        );

        // Verificar si el libro existe
        if (!libroActualizado) {

            return res.status(404).json({

                mensaje: 'Libro no encontrado.'

            });

        }

        res.status(200).json({

            mensaje: 'Libro actualizado correctamente.',

            libro: libroActualizado

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};

// Eliminar un libro
exports.eliminarLibro = async (req, res) => {

    try {

        // Obtener el ID enviado por la URL
        const { id } = req.params;

        // Buscar y eliminar
        const libroEliminado = await Libro.findByIdAndDelete(id);

        // Verificar existencia
        if (!libroEliminado) {

            return res.status(404).json({

                mensaje: 'Libro no encontrado.'

            });

        }

        res.status(200).json({

            mensaje: 'Libro eliminado correctamente.'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: 'Error interno del servidor.'

        });

    }

};