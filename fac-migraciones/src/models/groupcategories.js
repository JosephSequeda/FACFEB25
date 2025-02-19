const mongoose = require("mongoose");

const groupCategorySchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: "Convocatoria" },
});

const GroupCategory = mongoose.model("GroupCategory", groupCategorySchema);

module.exports = GroupCategory;
