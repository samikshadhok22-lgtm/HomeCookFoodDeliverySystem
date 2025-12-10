const mongoose = require("mongoose");

const chefSchema = mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    speciality: String,
    address: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chef", chefSchema);
