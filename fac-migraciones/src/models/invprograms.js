const mongoose = require("mongoose");

const invProgramSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvProgram = mongoose.model("InvProgram", invProgramSchema);

module.exports = InvProgram;
