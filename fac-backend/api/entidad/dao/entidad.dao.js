"use strict";

const EntidadSchema = require("../model/entidad.model");
const mongoose = require("mongoose");

EntidadSchema.static("getFirst", async () => {
  try {
    return await EntidadDao.findOne().exec();
  } catch (err) {
    throw err;
  }
});

EntidadSchema.static("updateFirst", async (data) => {
  try {
    // Busca el primer registro y lo actualiza con los datos proporcionados
    return await EntidadDao.findOneAndUpdate({}, data, { new: true }).exec();
  } catch (err) {
    throw err;
  }
});

let EntidadDao = mongoose.model("Entidad", EntidadSchema);
module.exports = EntidadDao;
