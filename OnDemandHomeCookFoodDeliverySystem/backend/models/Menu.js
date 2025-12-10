const mongoose = require("mongoose");

const menuSchema = mongoose.Schema(
  {
    chef: { type: mongoose.Schema.Types.ObjectId, ref: "Chef" },
    items: [
      {
        name: String,
        price: Number,
        description: String
      }
    ],
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);
