const mongoose = require("mongoose");

const invEndorserSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvEndorser = mongoose.model("InvEndorser", invEndorserSchema);

module.exports = InvEndorser;
