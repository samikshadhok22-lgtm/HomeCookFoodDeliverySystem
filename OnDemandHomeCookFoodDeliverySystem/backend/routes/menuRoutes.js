const router = require("express").Router();
const menuController = require("../controllers/menuController");
const auth = require("../middleware/auth");

router.post("/add", auth, menuController.addMenu);
router.get("/all", menuController.getMenus);

module.exports = router;
