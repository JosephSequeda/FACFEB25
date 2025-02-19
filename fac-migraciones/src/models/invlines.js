const mongoose = require("mongoose");

const invLineSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvLine = mongoose.model("InvLine", invLineSchema);

module.exports = InvLine;
