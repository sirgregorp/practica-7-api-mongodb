const mongoose = require('mongoose')

// Schema del producto: asi se van a guardar los productos en la coleccion "productos"
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },
    descripcion: {
        type: String,
        required: [true, 'La descripcion es obligatoria']
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    // Reto opcional: fecha en que se creo el producto
    creadoEn: {
        type: Date,
        default: Date.now
    }
})

// Mongoose crea la coleccion en plural: "productos"
module.exports = mongoose.model('Producto', productoSchema)
