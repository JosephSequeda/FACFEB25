const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  docType: String,
  identification: Number,
  names: String,
  role: { type: mongoose.Schema.Types.ObjectId, ref: "role" },
  profile: Object,
  email: { type: String, unique: true },
  password: String,
  isActive: { type: Boolean, default: false },
  isUser: Boolean,
  phoneNumber: { type: String },
  dependency: { type: String },
  codeNumber: { type: String },
  positionName: { type: String },
  imagen_perfil_url: String,
});

const User = mongoose.model("User", userSchema);

module.exports = User;
