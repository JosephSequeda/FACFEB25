const mongoose = require("mongoose");

const invSubprogramSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvSubprogram = mongoose.model("InvSubprogram", invSubprogramSchema);

module.exports = InvSubprogram;
