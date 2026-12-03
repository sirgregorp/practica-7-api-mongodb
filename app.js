// Cargo las variables del archivo .env (MONGODB_URI y PORT)
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()

app.use(express.json())

// ============================================================
// PRÁCTICA 7: el arreglo de productos ya no existe,
// ahora todos los datos se guardan en MongoDB
// ============================================================


// Funcion para revisar que vengan los 3 campos (la uso en POST y PUT)
function faltanCampos(nombre, descripcion, precio) {
    return !nombre || !descripcion || precio === undefined || precio === null || precio === ''
}


// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        // Reto opcional: ordeno del mas reciente al mas antiguo
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})


// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Si el id no tiene el formato de MongoDB cae aqui
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que vengan los 3 campos
    if (faltanCampos(nombre, descripcion, precio)) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        // Ya no uso push, ahora MongoDB guarda el producto y le pone el _id
        const nuevoProducto = await Producto.create({ nombre, descripcion, precio })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Errores del schema, por ejemplo precio negativo o que no es un numero
        res.status(400).json({ mensaje: 'Datos no validos', error: error.message })
    }
})


// PUT - Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    if (faltanCampos(nombre, descripcion, precio)) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        // new: true devuelve el producto ya actualizado
        // runValidators: true para que revise las reglas del schema (precio no negativo)
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        // Puede ser un id con formato malo o un dato que no pasa la validacion
        if (error.name === 'CastError' && error.path === '_id') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        res.status(400).json({ mensaje: 'Datos no validos', error: error.message })
    }
})


// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        // Ya no uso splice, findByIdAndDelete devuelve el producto que se borro
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


// Sigo usando el puerto 3001 porque el 3000 lo tengo ocupado con otro proyecto
const puerto = process.env.PORT || 3001

// Primero me conecto a MongoDB y despues levanto el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB correctamente')

        app.listen(puerto, () => {
            console.log('Servidor corriendo en http://localhost:' + puerto)
        })
    })
    .catch((error) => {
        console.log('Error al conectar a MongoDB:', error.message)
    })
