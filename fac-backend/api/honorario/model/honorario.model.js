"use strict";

let mongoose = require("mongoose");
let Schema = mongoose.Schema;

let slmSchema = new Schema(
  {
    year: Number,
    smv: Number,
  },
  { _id: false }
);

let HonorarioSchema = Schema({
  docType: String,
  honorarioId: Number,
  formacion: String,
  experiencia: String,
  topeMaximo: Number,
  slm: [slmSchema],
});

module.exports = HonorarioSchema;
