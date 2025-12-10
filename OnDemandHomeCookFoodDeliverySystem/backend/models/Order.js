const mongoose = require("mongoose");

const orderSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    chef: { type: mongoose.Schema.Types.ObjectId, ref: "Chef" },
    items: [
      {
        name: String,
        price: Number,
        quantity: Number
      }
    ],
    totalAmount: Number,
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Accepted", "Preparing", "Out for Delivery", "Completed"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
