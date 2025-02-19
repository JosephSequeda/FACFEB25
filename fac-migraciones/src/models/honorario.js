const mongoose = require("mongoose");

// Define el esquema para el subdocumento slm
let slmSchema = new mongoose.Schema(
  {
    year: Number,
    smv: Number,
  },
  { _id: false }
); // Se especifica _id: false si no deseas que se creen ids para cada subdocumento

let honorarioSchema = new mongoose.Schema({
  docType: String,
  honorarioId: Number,
  formacion: String,
  experiencia: String,
  topeMaximo: Number,
  slm: [slmSchema], // Incorpora el esquema de slm en honorarioSchema
});

const Honorario = mongoose.model("Honorario", honorarioSchema);

module.exports = Honorario;
