const Order = require("../models/Order");

exports.placeOrder = async (req, res) => {
  try {
    const { chef, items, totalAmount } = req.body;

    const order = await Order.create({
      user: req.user.id,
      chef,
      items,
      totalAmount
    });

    res.json({ message: "Order Placed", order });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("chef");
  res.json(orders);
};
