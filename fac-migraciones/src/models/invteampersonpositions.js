const mongoose = require("mongoose");

const invTeamPersonPositionSchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const InvTeamPersonPosition = mongoose.model(
  "InvTeamPersonPosition",
  invTeamPersonPositionSchema
);

module.exports = InvTeamPersonPosition;
