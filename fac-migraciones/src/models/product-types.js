const mongoose = require("mongoose");

const productTypeSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const ProductType = mongoose.model("ProductType", productTypeSchema);

module.exports = ProductType;
