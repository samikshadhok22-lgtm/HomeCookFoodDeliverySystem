const Chef = require("../models/Chef");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerChef = async (req, res) => {
  try {
    const { name, email, password, speciality } = req.body;

    const exists = await Chef.findOne({ email });
    if (exists) return res.status(400).json({ message: "Chef already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const chef = await Chef.create({
      name,
      email,
      password: hashed,
      speciality
    });

    res.json(chef);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.loginChef = async (req, res) => {
  try {
    const { email, password } = req.body;

    const chef = await Chef.findOne({ email });
    if (!chef) return res.status(400).json({ message: "Invalid Email" });

    const match = await bcrypt.compare(password, chef.password);
    if (!match) return res.status(400).json({ message: "Wrong Password" });

    const token = jwt.sign({ id: chef._id }, process.env.JWT_SECRET);

    res.json({ message: "Login Successful", token, chef });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
