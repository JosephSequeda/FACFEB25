const mongoose = require("mongoose");

const entidadSchema = new mongoose.Schema({
  nombre: String,
  nit: String,
  personaACargo: String,
  numeroDeContacto: String,
  email: String,
});

const Entidad = mongoose.model("Entidad", entidadSchema);

module.exports = Entidad;
