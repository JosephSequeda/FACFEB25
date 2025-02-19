const mongoose = require("mongoose");

const invcenterSchema = new mongoose.Schema({
  jefe: {
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Asegúrate de que esta referencia coincida con el nombre de tu modelo de usuario
      required: true,
    },
    profile: {
      names: String,
      surname: String,
    },
  },
  name: {
    type: String,
    required: true,
  },
  __v: Number,
});

const InvCenter = mongoose.model("InvCenter", invcenterSchema);

module.exports = InvCenter;
