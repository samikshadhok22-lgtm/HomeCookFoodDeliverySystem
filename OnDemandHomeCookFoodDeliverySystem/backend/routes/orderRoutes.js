const router = require("express").Router();
const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");

router.post("/place", auth, orderController.placeOrder);
router.get("/my-orders", auth, orderController.getUserOrders);

module.exports = router;
