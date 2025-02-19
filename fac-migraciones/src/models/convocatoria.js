const  mongoose = require('mongoose');

const convocatoriaSchema = new mongoose.Schema({
    docType: String,
    identification: Number,
    name: String,
    Descripcion : String,
    isActive: { type: Boolean, default: false },
});


const Convocatoria = mongoose.model('Convocatoria', convocatoriaSchema);

module.exports =  Convocatoria;