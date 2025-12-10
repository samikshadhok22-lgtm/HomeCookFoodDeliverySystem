const router = require("express").Router();
const chefController = require("../controllers/chefController");

router.post("/register", chefController.registerChef);
router.post("/login", chefController.loginChef);

module.exports = router;
