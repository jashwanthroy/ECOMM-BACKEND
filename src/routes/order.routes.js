const express = require("express");

const router = express.Router();

const orderController = require("../controllers/order.controller");
const auth  = require("../middlewares/auth.middleware");
const isAdmin = require("../middlewares/isadmin.middleware")

router.post("/", auth, orderController.placeOrder);
router.get("/my-orders",auth,orderController.getMyOrders)
router.get("/:orderId",auth,orderController.getOrderById)
router.get("/",auth,isAdmin,orderController.getAllOrders)
router.patch("/:orderId",auth,isAdmin,orderController.updateOrderStatus)
module.exports = router;