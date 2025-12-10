const Menu = require("../models/Menu");

exports.addMenu = async (req, res) => {
  try {
    const { items } = req.body;

    const menu = await Menu.create({
      chef: req.user.id,
      items
    });

    res.json({ message: "Menu Added", menu });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMenus = async (req, res) => {
  const menus = await Menu.find().populate("chef");
  res.json(menus);
};
