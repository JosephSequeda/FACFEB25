"use strict";

let mongoose = require("mongoose");
let Schema = mongoose.Schema;

let EntidadSchema = Schema({
  nombre: String,
  nit: String,
  personaACargo: String,
  numeroDeContacto: String,
  email: String,
});

module.exports = EntidadSchema;
