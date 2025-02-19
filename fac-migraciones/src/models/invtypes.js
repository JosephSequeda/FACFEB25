const mongoose = require("mongoose");

const invTypeSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvType = mongoose.model("InvType", invTypeSchema);

module.exports = InvType;
